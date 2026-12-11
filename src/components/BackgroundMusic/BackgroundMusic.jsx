import { useCallback, useEffect, useRef, useState } from 'react'
import './BackgroundMusic.css'

/*
  Background music for the whole site (header to footer, on every page).

  PLAYLIST
  - Every MP3 (or M4A / OGG / WAV) in src/assets/audio/tracks/ is part of the playlist,
    played in file-name order (01-..., 02-..., ...). Add your own songs by dropping them in
    that folder; delete a file to take the song out. No code change is needed.
  - One song flows into the next with a cross-fade, and after the last song it starts again.
  - A visitor's first visit starts on the first song, every later visit starts on the next one.

  STARTING THE SOUND
  - The music is "on" at the start of every visit. Browsers do not let a page start sound by
    itself: it can only start after the visitor clicks, taps or presses a key (scrolling or the
    mouse wheel alone does not count). So it starts on the first click / tap / key, and the
    "Sound" button at the bottom left switches it on or off at any time.
  - If a visitor switches the sound off, it stays off for the rest of that visit only.
  - It keeps playing while the visitor scrolls and moves between pages, because this
    component lives in App and is never unmounted.
*/

const TRACK_FILES = import.meta.glob('../../assets/audio/tracks/*.{mp3,m4a,ogg,wav}', {
    eager: true,
    query: '?url',
    import: 'default',
})
const TRACKS = Object.keys(TRACK_FILES).sort().map((path) => TRACK_FILES[path])

const MAX_VOLUME = 0.75        // how loud the music is (0 = silent, 1 = full)
const CROSSFADE_S = 4          // seconds that two songs overlap
const FIRST_FADE_MS = 2200     // fade-in of the very first song
const OFF_FADE_MS = 700
const SESSION_KEY = 'uds-sound-visit'    // 'off' for the rest of this visit
const NEXT_SONG_KEY = 'uds-sound-next'   // which song the next visit starts on

const wantsSoundNow = () => {
    try { return sessionStorage.getItem(SESSION_KEY) !== 'off' } catch { return true }
}
const rememberChoice = (on) => {
    try { sessionStorage.setItem(SESSION_KEY, on ? 'on' : 'off') } catch { /* private mode: ignore */ }
}
// The song this visit starts on; the following visit starts on the one after it
const pickFirstSong = () => {
    if (!TRACKS.length) return 0
    try {
        const start = (parseInt(localStorage.getItem(NEXT_SONG_KEY), 10) || 0) % TRACKS.length
        localStorage.setItem(NEXT_SONG_KEY, String((start + 1) % TRACKS.length))
        return start
    } catch {
        return 0
    }
}

export default function BackgroundMusic() {
    // Two audio players take turns, so one song can fade out while the next fades in
    const deck = useRef({ els: [null, null], active: -1, index: -1, handingOver: false, pausedByTab: false })
    const wantsSound = useRef(wantsSoundNow())
    const firstSong = useRef(null)
    const [playing, setPlaying] = useState(false)
    const [hint, setHint] = useState(false)       // sound is wanted but the browser has not allowed it yet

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

    const getPlayers = useCallback(() => {
        const d = deck.current
        if (!d.els[0]) {
            d.els = [new Audio(), new Audio()]
            d.els.forEach((el) => {
                el.preload = 'auto'
                el.addEventListener('timeupdate', () => {
                    // Start the next song a few seconds before this one ends, so they overlap
                    if (d.els[d.active] !== el || d.handingOver || TRACKS.length < 2) return
                    if (el.duration && el.currentTime > el.duration - CROSSFADE_S) {
                        d.handingOver = true
                        startSong((d.index + 1) % TRACKS.length)
                    }
                })
                el.addEventListener('ended', () => {
                    if (d.els[d.active] === el && wantsSound.current && !d.handingOver) startSong((d.index + 1) % TRACKS.length)
                })
                el.addEventListener('error', () => {
                    if (d.els[d.active] === el) {
                        if (TRACKS.length > 1) startSong((d.index + 1) % TRACKS.length)
                        else setPlaying(false)
                    }
                })
            })
        }
        return d.els
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    // Start a song on the idle player and cross-fade from the one that is playing now
    const startSong = useCallback(async (index, firstFadeMs) => {
        if (!TRACKS.length) return false
        const d = deck.current
        const els = getPlayers()
        const next = d.active === 0 ? 1 : 0
        const incoming = els[next]
        const outgoing = d.active >= 0 ? els[d.active] : null
        incoming.src = TRACKS[index]
        incoming.loop = TRACKS.length === 1       // a single song simply repeats
        incoming.volume = 0
        try {
            await incoming.play()
        } catch {
            d.handingOver = false
            return false                          // the browser has not allowed sound yet
        }
        d.index = index
        d.active = next
        d.handingOver = false
        fade(incoming, MAX_VOLUME, firstFadeMs ?? CROSSFADE_S * 1000)
        if (outgoing) fade(outgoing, 0, CROSSFADE_S * 1000, () => outgoing.pause())
        setPlaying(true)
        setHint(false)
        return true
    }, [fade, getPlayers])

    // Switch the sound on: carry on with the paused song, or start the playlist
    const play = useCallback(async () => {
        const d = deck.current
        const els = getPlayers()
        const cur = d.active >= 0 ? els[d.active] : null
        if (cur && cur.paused && cur.src) {
            try {
                cur.volume = 0
                await cur.play()
                fade(cur, MAX_VOLUME, FIRST_FADE_MS)
                setPlaying(true)
                setHint(false)
                return true
            } catch {
                return false
            }
        }
        if (firstSong.current === null) firstSong.current = pickFirstSong()
        return startSong(d.index >= 0 ? d.index : firstSong.current, FIRST_FADE_MS)
    }, [fade, getPlayers, startSong])

    const pause = useCallback(() => {
        const d = deck.current
        setPlaying(false)
        d.els.forEach((el) => { if (el) fade(el, 0, OFF_FADE_MS, () => el.pause()) })
    }, [fade])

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
            if (e && e.target && e.target.closest && e.target.closest('.bgm')) return   // the button handles its own clicks
            const now = Date.now()
            if (now - lastTry < 600) return
            lastTry = now
            if (await play()) {
                started = true
                stopListening()
            }
        }

        events.forEach((name) => window.addEventListener(name, attempt, { passive: true }))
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
        const d = deck.current
        d.els.forEach((el) => {
            if (!el) return
            cancelAnimationFrame(el._fade)
            el.pause()
            el.removeAttribute('src')
            el.load()
        })
        deck.current = { els: [null, null], active: -1, index: -1, handingOver: false, pausedByTab: false }
    }, [])

    const toggle = () => {
        if (playing) {
            wantsSound.current = false
            rememberChoice(false)
            setHint(false)
            pause()
        } else {
            wantsSound.current = true
            rememberChoice(true)
            play()
        }
    }

    if (!TRACKS.length) return null   // no songs in the folder: no button either

    return (
        <button
            type="button"
            className={`bgm${playing ? ' bgm--on' : ''}${hint && !playing ? ' bgm--hint' : ''}`}
            onClick={toggle}
            aria-pressed={playing}
            aria-label={playing ? 'Turn the background music off' : 'Turn the background music on'}
        >
            <span className="bgm__bars" aria-hidden="true">
                <i /><i /><i /><i />
            </span>
            <span className="bgm__label">{playing ? 'Sound on' : 'Sound off'}</span>
        </button>
    )
}
