import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { soundStore, SOUND_TOGGLE_EVENT } from './soundStore'
import { SCENE_ORDER, SECTIONS, DEFAULT_SCENE, FALLBACK_SCENE, CHANGING_PAGES, OTHER_PAGES_SCENE } from './scenes'
import './BackgroundMusic.css'

/*
  Background music that changes as the visitor scrolls (header to footer, on every page).

  MUSIC BY SECTION
  - The songs are the MP3 / M4A / OGG / WAV files in src/assets/audio/tracks/, in file-name
    order. There are two songs now. The Home page uses both: scrolling from one section to the
    next cross-fades the music from one song to the other. Every other page plays only the first
    song of the Home page (see scenes.js).
  - A song that is left remembers its place, and carries on from there when it comes back.
    A song that reaches its end starts again with a cross-fade.
  - Add or swap songs by changing the files in that folder. No code change is needed.

  STARTING THE SOUND
  - The music is "on" at the start of every visit. Browsers do not let a page start sound by
    itself: it can only start after the visitor clicks, taps or presses a key (scrolling or the
    mouse wheel alone does not count). So it starts on the first click / tap / key, and the
    "Sound" button at the bottom left switches it on or off at any time. The button shows the
    name of each new song for a few seconds.
  - If a visitor switches the sound off, it stays off for the rest of that visit only.
  - It keeps playing while the visitor moves between pages, because this component lives in
    App and is never unmounted.
*/

const TRACK_FILES = import.meta.glob('../../assets/audio/tracks/*.{mp3,m4a,ogg,wav}', {
    eager: true,
    query: '?url',
    import: 'default',
})
const TRACK_PATHS = Object.keys(TRACK_FILES).sort()
const TRACKS = TRACK_PATHS.map((path) => TRACK_FILES[path])
// "01-slow-light.mp3" -> "Slow Light"
const TITLES = TRACK_PATHS.map((path) => path.split('/').pop().replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()))

const MAX_VOLUME = 0.75        // how loud the music is (0 = silent, 1 = full)
const CROSSFADE_S = 3          // seconds that two songs overlap
const FIRST_FADE_MS = 2200     // fade-in of the very first song
const OFF_FADE_MS = 700
const TITLE_SHOWN_MS = 3800    // how long the song name stays on the button
const BUTTON_IDLE_MS = 2400    // phones: the button fades away after this long without a touch or a scroll
const PROMPT_IDLE_MS = 9000    // phones: the "Turn sound on" prompt stays longer before it fades
const SETTLE_MS = 450          // a new section must stay under the middle of the screen this long
const SESSION_KEY = 'uds-sound-visit'    // 'off' for the rest of this visit

const wantsSoundNow = () => {
    try { return sessionStorage.getItem(SESSION_KEY) !== 'off' } catch { return true }
}
const rememberChoice = (on) => {
    try { sessionStorage.setItem(SESSION_KEY, on ? 'on' : 'off') } catch { /* private mode: ignore */ }
}

// The song (index in TRACKS) that belongs to a mood
const trackForScene = (scene) => (TRACKS.length ? Math.max(0, SCENE_ORDER.indexOf(scene)) % TRACKS.length : 0)

// The mood of the part of the page that is under the middle of the screen
function sceneAtMiddle(pathname) {
    // Pages that do not change songs while scrolling play one song from top to bottom
    if (!CHANGING_PAGES.includes(pathname)) return OTHER_PAGES_SCENE
    for (const [selector, scene, line = 0.5] of SECTIONS) {
        const y = window.innerHeight * line
        for (const el of document.querySelectorAll(selector)) {
            const r = el.getBoundingClientRect()
            if (r.height > 0 && r.top <= y && r.bottom > y) return scene
        }
    }
    return DEFAULT_SCENE[pathname] ?? FALLBACK_SCENE
}

export default function BackgroundMusic() {
    const { pathname } = useLocation()
    // Two audio players take turns, so one song can fade out while the next fades in
    const deck = useRef({ els: [null, null], active: -1, index: -1, handingOver: false, pausedByTab: false })
    const places = useRef({})                          // where each song was when it was left
    const scene = useRef('intro')                      // the mood the visitor is in now
    const wantsSound = useRef(wantsSoundNow())
    const playingRef = useRef(false)
    const titleTimer = useRef(0)
    const btnRef = useRef(null)
    const justWoke = useRef(false)                     // phones: the touch that only woke the hidden button
    const [playing, setPlaying] = useState(false)
    const [hint, setHint] = useState(false)            // sound is wanted but the browser has not allowed it yet
    const [shownTitle, setShownTitle] = useState('')   // the song name on the button, for a few seconds

    const fade = useCallback((el, target, ms, onDone) => {
        if (!el) return
        cancelAnimationFrame(el._fade)
        const from = el.volume
        const t0 = performance.now()
        const step = (now) => {
            const k = Math.min(1, (now - t0) / ms)
            el.volume = from + (target - from) * k
            if (k < 1) el._fade = requestAnimationFrame(step)
            else if (onDone) onDone()
        }
        el._fade = requestAnimationFrame(step)
    }, [])

    // Start a song on the idle player and cross-fade from the one that is playing now
    const startSong = useCallback(async (index, { fadeMs = CROSSFADE_S * 1000, fromStart = false } = {}) => {
        if (!TRACKS.length) return false
        const d = deck.current
        if (!d.els[0]) d.els = [new Audio(), new Audio()]
        const next = d.active === 0 ? 1 : 0
        const incoming = d.els[next]
        const outgoing = d.active >= 0 ? d.els[d.active] : null
        incoming.preload = 'auto'
        incoming.src = TRACKS[index]
        incoming.volume = 0
        try {
            await incoming.play()
        } catch {
            d.handingOver = false
            return false                          // the browser has not allowed sound yet
        }
        if (outgoing && d.index >= 0) places.current[d.index] = outgoing.currentTime
        const resumeAt = fromStart ? 0 : places.current[index] || 0
        if (resumeAt > 1) { try { incoming.currentTime = resumeAt } catch { /* not seekable yet */ } }
        d.index = index
        d.active = next
        d.handingOver = false
        fade(incoming, MAX_VOLUME, fadeMs)
        if (outgoing) fade(outgoing, 0, fadeMs, () => outgoing.pause())
        playingRef.current = true
        setPlaying(true)
        setHint(false)
        // Show the name of the song for a few seconds
        setShownTitle(TITLES[index] || '')
        clearTimeout(titleTimer.current)
        titleTimer.current = setTimeout(() => setShownTitle(''), TITLE_SHOWN_MS)
        return true
    }, [fade])

    // Listen for the end of a song (it starts again with a cross-fade) and for errors
    const wireSongEvents = useCallback(() => {
        const d = deck.current
        d.els.forEach((el) => {
            if (!el || el._wired) return
            el._wired = true
            el.addEventListener('timeupdate', () => {
                if (d.els[d.active] !== el || d.handingOver) return
                if (el.duration && el.currentTime > el.duration - CROSSFADE_S) {
                    d.handingOver = true
                    startSong(d.index, { fromStart: true })
                }
            })
            el.addEventListener('ended', () => {
                if (d.els[d.active] === el && wantsSound.current && !d.handingOver) startSong(d.index, { fromStart: true })
            })
            el.addEventListener('error', () => {
                if (d.els[d.active] === el) { playingRef.current = false; setPlaying(false) }
            })
        })
    }, [startSong])

    // Switch the sound on: carry on with the paused song, or start the song of the current mood
    const play = useCallback(async () => {
        const d = deck.current
        if (!d.els[0]) d.els = [new Audio(), new Audio()]
        wireSongEvents()
        const cur = d.active >= 0 ? d.els[d.active] : null
        const wanted = trackForScene(scene.current)
        if (cur && cur.paused && cur.src && d.index === wanted) {
            try {
                cur.volume = 0
                await cur.play()
                fade(cur, MAX_VOLUME, FIRST_FADE_MS)
                playingRef.current = true
                setPlaying(true)
                setHint(false)
                return true
            } catch {
                return false
            }
        }
        const ok = await startSong(wanted, { fadeMs: FIRST_FADE_MS })
        if (ok) wireSongEvents()
        return ok
    }, [fade, startSong, wireSongEvents])

    const pause = useCallback(() => {
        const d = deck.current
        playingRef.current = false
        setPlaying(false)
        d.els.forEach((el) => { if (el) fade(el, 0, OFF_FADE_MS, () => el.pause()) })
    }, [fade])

    // Follow the scroll: when a section with another mood is under the middle of the screen, switch songs
    useEffect(() => {
        if (!TRACKS.length) return undefined
        let frame = 0
        let settle = 0
        let candidate = null

        const check = () => {
            frame = 0
            const now = sceneAtMiddle(pathname)
            if (now === scene.current) { candidate = null; clearTimeout(settle); return }
            if (now === candidate) return
            candidate = now
            clearTimeout(settle)
            settle = setTimeout(() => {
                scene.current = candidate
                candidate = null
                const d = deck.current
                if (playingRef.current && trackForScene(scene.current) !== d.index) startSong(trackForScene(scene.current))
            }, SETTLE_MS)
        }
        // Look at the sections at most about 8 times a second: reading their positions on every
        // scroll frame is wasted work, and the page (and the hero video) should stay smooth
        const onScroll = () => { if (!frame) frame = setTimeout(check, 120) }

        window.addEventListener('scroll', onScroll, { passive: true })
        window.addEventListener('resize', onScroll)
        const first = setTimeout(check, 700)       // after a new page has appeared
        return () => {
            window.removeEventListener('scroll', onScroll)
            window.removeEventListener('resize', onScroll)
            clearTimeout(first)
            clearTimeout(settle)
            clearTimeout(frame)
        }
    }, [pathname, startSong])

    // Start on the first thing the visitor does. Scroll and wheel are tried too, in case the
    // browser already trusts the site, but only a click, tap or key press is guaranteed to work.
    useEffect(() => {
        if (!TRACKS.length || !wantsSound.current) return undefined
        let started = false
        let lastTry = 0
        const events = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown', 'wheel', 'scroll']

        const stopListening = () => events.forEach((name) => window.removeEventListener(name, attempt))

        async function attempt(e) {
            if (started) return
            // Already on (started with the button), or switched off by the visitor: stop watching
            if (playingRef.current || !wantsSound.current) { started = true; stopListening(); return }
            // The button handles its own clicks. composedPath() is used because the words inside
            // the button may already have been swapped by the time this runs.
            if (e && e.composedPath().some((el) => el.classList && el.classList.contains('bgm'))) return
            const now = Date.now()
            if (now - lastTry < 600) return
            lastTry = now
            scene.current = sceneAtMiddle(window.location.pathname)
            if (await play()) {
                started = true
                stopListening()
            }
        }

        events.forEach((name) => window.addEventListener(name, attempt, { passive: true }))
        scene.current = sceneAtMiddle(window.location.pathname)
        play().then((ok) => {
            if (ok) { started = true; stopListening() } else setHint(true)
        })
        return stopListening
    }, [play])

    // Pause while the tab is in the background, carry on when the visitor comes back
    useEffect(() => {
        const onVisibility = () => {
            const d = deck.current
            const cur = d.active >= 0 ? d.els[d.active] : null
            if (!cur) return
            if (document.hidden) {
                if (!cur.paused) { d.pausedByTab = true; d.els.forEach((el) => el && el.pause()) }
            } else if (d.pausedByTab && wantsSound.current) {
                d.pausedByTab = false
                cur.play().catch(() => {})
                fade(cur, MAX_VOLUME, 800)
            }
        }
        document.addEventListener('visibilitychange', onVisibility)
        return () => document.removeEventListener('visibilitychange', onVisibility)
    }, [fade])

    // Clean up when the component goes away
    useEffect(() => () => {
        clearTimeout(titleTimer.current)
        deck.current.els.forEach((el) => {
            if (!el) return
            cancelAnimationFrame(el._fade)
            el.pause()
            el.removeAttribute('src')
            el.load()
        })
        deck.current = { els: [null, null], active: -1, index: -1, handingOver: false, pausedByTab: false }
    }, [])

    // Phones: the round button would sit on top of the text while reading, so it fades away
    // after a short pause and comes back on a touch or a scroll (the CSS only hides it on small screens)
    useEffect(() => {
        const btn = btnRef.current
        if (!btn) return undefined
        let timer = 0
        const wake = (e) => {
            // A touch that only brings the hidden button back must not also press it
            // (only when it really is hidden: on a desktop it stays visible and a click must work)
            if (btn.dataset.idle && e && (e.type === 'touchstart' || e.type === 'pointerdown') && getComputedStyle(btn).pointerEvents === 'none') {
                justWoke.current = true
                setTimeout(() => { justWoke.current = false }, 600)
            }
            delete btn.dataset.idle
            clearTimeout(timer)
            timer = setTimeout(() => { btn.dataset.idle = '1' }, playingRef.current || !wantsSound.current ? BUTTON_IDLE_MS : PROMPT_IDLE_MS)
        }
        wake()
        const events = ['touchstart', 'pointerdown', 'scroll']
        events.forEach((e) => window.addEventListener(e, wake, { passive: true }))
        return () => {
            clearTimeout(timer)
            events.forEach((e) => window.removeEventListener(e, wake))
        }
    }, [])

    const toggle = () => {
        if (justWoke.current) return
        if (playing) {
            wantsSound.current = false
            rememberChoice(false)
            setHint(false)
            pause()
        } else {
            wantsSound.current = true
            rememberChoice(true)
            scene.current = sceneAtMiddle(window.location.pathname)
            play()
        }
    }

    // Let the rest of the page (the hero button) see the state and press the button
    const toggleRef = useRef(toggle)
    toggleRef.current = toggle
    useEffect(() => { soundStore.set({ playing, hint }) }, [playing, hint])
    useEffect(() => {
        const onToggle = () => toggleRef.current()
        window.addEventListener(SOUND_TOGGLE_EVENT, onToggle)
        return () => window.removeEventListener(SOUND_TOGGLE_EVENT, onToggle)
    }, [])

    if (!TRACKS.length) return null   // no songs in the folder: no button either

    return (
        <button
            type="button"
            ref={btnRef}
            className={`bgm${playing ? ' bgm--on' : ''}${hint && !playing ? ' bgm--hint' : ''}`}
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? 'Turn the background music off' : 'Turn the background music on'}
        >
            <span className="bgm__bars" aria-hidden="true">
                <i /><i /><i /><i />
            </span>
            <span className="bgm__label" key={playing ? shownTitle || 'on' : hint ? 'prompt' : 'off'}>
                {playing ? (shownTitle ? `Now playing · ${shownTitle}` : 'Sound on') : hint ? 'Turn sound on' : 'Sound off'}
            </span>
        </button>
    )
}
