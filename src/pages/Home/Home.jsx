import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Link } from 'react-router-dom'
import PageTransition from '../../components/PageTransition/PageTransition'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Footer from '../../components/Footer/Footer'
import { BLOG_POSTS } from '../Blogs/Blogs'
import {
    BLOG_IMGS,
    PORTFOLIO_IMGS,
} from '../../data/images'
import heroVideo from '../../assets/uds-coonoor.mp4'
import heroVideoPhone from '../../assets/uds-coonoor-720.mp4'
import heroPoster from '../../assets/uds-coonoor-poster.jpg'

// The hero video is 1080p on computers and a lighter 720p copy on phones and small tablets.
// Both are plain, fast-start MP4s (H.264, standard colours, a steady 30 fps) so every browser,
// Safari included, plays them smoothly. The slow-motion look is part of the video itself, so
// the code must not change the playback speed.
const HERO_SOURCE = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches ? heroVideoPhone : heroVideo
import bespokeLobbyImg from '../../assets/images/bespoke-lobby.jpg'
import studioImg from '../../assets/images/about-uds.jpg'
import sahilElegantImg from '../../assets/images/VIEWS/5541-11-AR-Cam- DAY FRNT.jpg'
import junomontenaImg from '../../assets/images/junomontena.jpg'
import srSquareImg from '../../assets/images/sr-square.jpg'
import blowhotGalleryImg from '../../assets/images/Blowhot Gallery shoot 7.JPG'
import kachnaHotelImg from '../../assets/images/kachna-hotel.jpg'
import gauravGardenImg from '../../assets/images/gaurav-garden.jpg'
import mainProjectImg from '../../assets/images/268A9616-HDR.jpg'
import projectViewImg2 from '../../assets/images/VIEWS/INTERIOR VIEW/FORMAL LIVING ROOM.JPG'
import aboutStoryImg from '../../assets/images/VIEWS/5541-11-AR-3D-S1 YOGA.jpg'
import './Home.css'
import useTouchImageMotion from '../../hooks/useTouchImageMotion'
import { soundStore, toggleSound } from '../../components/BackgroundMusic/soundStore'

gsap.registerPlugin(ScrollTrigger)

/* ─── data ─── */
const FEATURED = [
    { img: bespokeLobbyImg, title: 'THE LEGEND', subtitle: 'LOBBY', type: 'INTERIOR', num: '01', pos: 'center center' },
    { img: sahilElegantImg, title: 'SAHIL ELEGANT', subtitle: 'TOWER', type: 'ARCHITECTURE', num: '02', pos: 'center center' },
    { img: junomontenaImg, title: 'JUNOMONTENA', subtitle: 'COURTYARD', type: 'LANDSCAPE', num: '03', pos: 'center center' },
    { img: blowhotGalleryImg, title: 'BLOWHOT', subtitle: 'GALLERY', type: 'COMMERCIAL', num: '04', pos: 'center 48%' },
    { img: srSquareImg, title: 'SR SQUARE', subtitle: 'FACADE', type: 'COMMERCIAL', num: '05', pos: 'center center' },
    { img: kachnaHotelImg, title: 'KACHNA HOTEL', subtitle: 'ENTRANCE', type: 'HOSPITALITY', num: '06', pos: 'center 42%' },
    { img: gauravGardenImg, title: 'GAURAV GARDEN', subtitle: 'BANQUET', type: 'HOSPITALITY', num: '07', pos: 'center center' },
]

// const SERVICES = [
//     'RESIDENTIAL', 'MIXED USE', 'HOSPITALITY', 'COMMERCIAL', 'PUBLIC SPACES', 'INTERIOR DESIGN',
// ]

const STATS = [
    { val: 8, line1: 'YEARS', line2: 'EXPERIENCE' },
    { val: 50, line1: 'PROJECTS', line2: 'COMPLETED & ONGOING' },
    { val: 10, unit: 'M', line1: 'TOTAL SQ. AREA', line2: 'ARCHITECTURE' },
    { val: 15, unit: 'M', line1: 'TOTAL SQ. AREA', line2: 'INTERIOR' },
]

/* ══════════════════════════════════════
   CITY MARQUEE
══════════════════════════════════════ */
function CityMarquee({ items, reverse = false }) {
    const trackRef = useRef(null)
    useEffect(() => {
        const el = trackRef.current
        if (!el) return
        const dupe = el.cloneNode(true)
        el.parentNode.appendChild(dupe)
        const w = el.scrollWidth
        let x = reverse ? -w : 0
        let raf
        const tick = () => {
            x += reverse ? 0.6 : -0.6
            if (!reverse && x <= -w) x = 0
            if (reverse && x >= 0) x = -w
            el.style.transform = `translateX(${x}px)`
            dupe.style.transform = `translateX(${x + w}px)`
            raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => { cancelAnimationFrame(raf); dupe.parentNode?.removeChild(dupe) }
    }, [reverse])

    return (
        <div className="city-belt" aria-hidden="true">
            <div className="city-belt__track" ref={trackRef}>
                {items.map((c, i) => (
                    <span key={i} className="city-belt__item">{c}<em>·</em></span>
                ))}
            </div>
        </div>
    )
}

/* ══════════════════════════════════════
   TYPED WORD — held, erased, then the next one is typed
══════════════════════════════════════ */
const TITLE_WORDS = ['BESPOKE', 'TIMELESS', 'PERSONAL', 'LASTING']

function TypedWords({ words }) {
    // starts with the first word already written
    const [{ index, length, erasing }, setTyped] = useState({ index: 0, length: words[0].length, erasing: false })
    const word = words[index]
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    useEffect(() => {
        if (still) return
        const complete = !erasing && length === word.length
        const timer = setTimeout(() => {
            setTyped((typed) => {
                if (complete) return { ...typed, erasing: true }
                if (typed.erasing && typed.length === 0) {
                    return { index: (typed.index + 1) % words.length, length: 0, erasing: false }
                }
                return { ...typed, length: typed.length + (typed.erasing ? -1 : 1) }
            })
        }, complete ? 1500 : erasing ? 30 : 60)
        return () => clearTimeout(timer)
    }, [still, index, length, erasing, word, words])

    if (still) return words[0]

    return (
        <>
            {word.slice(0, length)}
            <span className="typed-caret" />
        </>
    )
}

/* ══════════════════════════════════════
   HERO BUTTON: turn the music on (or off), with a music icon
══════════════════════════════════════ */
function SoundCta() {
    const { playing } = useSyncExternalStore(soundStore.subscribe, soundStore.get)
    const buttonRef = useRef(null)

    // While this button is on the screen, the floating sound button waits (see BackgroundMusic.css)
    useEffect(() => {
        const button = buttonRef.current
        if (!button || !('IntersectionObserver' in window)) return undefined
        // The page opens on the hero, so hide the floating button straight away (no dark glass
        // pill over the video while the observer below starts); the observer corrects it at once
        document.body.dataset.heroSound = '1'
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) document.body.dataset.heroSound = '1'
            else delete document.body.dataset.heroSound
        }, { threshold: 0.6 })
        observer.observe(button)
        return () => {
            observer.disconnect()
            delete document.body.dataset.heroSound
        }
    }, [])

    return (
        <button
            type="button"
            ref={buttonRef}
            className={`yode-hero__cta yode-hero__cta--sound${playing ? ' is-playing' : ''}`}
            onClick={toggleSound}
            aria-pressed={playing}
        >
            <svg className="yode-hero__note" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
            </svg>
            <span>{playing ? 'SOUND ON' : 'TURN SOUND ON'}</span>
        </button>
    )
}

/* ══════════════════════════════════════
   HERO
══════════════════════════════════════ */
function Hero({ introReady = true }) {
    const heroRef = useRef(null)
    const parallaxRef = useRef(null)
    const imgRef = useRef(null)          // the box that holds the video (zoom animation)
    const videoRef = useRef(null)
    const titleRef = useRef(null)
    const overlayRef = useRef(null)
    const metaRef = useRef(null)
    const progressRef = useRef(null)
    const wasReadyRef = useRef(introReady)

    useEffect(() => {
        const video = videoRef.current
        if (!video) return undefined

        let started = false
        const timers = []

        // Autoplay is only allowed for a muted video, so make sure it is muted, then start it
        const play = () => {
            video.muted = true
            video.defaultMuted = true
            const promise = video.play()
            if (promise && typeof promise.catch === 'function') promise.catch(() => {})
        }

        // The music comes first: the video waits until the music is playing (plus a short head
        // start for the music). A browser only lets music start after a click or tap, or on a site
        // it already trusts; if the music has not started after 3 seconds the video starts anyway,
        // so nobody stares at the still picture. The poster is shown while the video waits.
        // The video also waits until the browser can play it through without stopping to load more.
        // It plays once and then stays on its last picture (no loop).
        const MUSIC_HEAD_START_MS = 900
        const MUSIC_WAIT_MS = 3000
        let loaded = video.readyState >= 4
        let musicHadHeadStart = false
        let gaveUpWaiting = false
        let musicTimer = 0

        const start = () => {
            if (started) return
            started = true
            play()
        }
        const maybeStart = () => {
            if (started) return
            if (gaveUpWaiting || (loaded && musicHadHeadStart)) start()
        }
        const watchMusic = () => {
            if (!soundStore.get().playing || musicTimer) return
            musicTimer = setTimeout(() => { musicHadHeadStart = true; maybeStart() }, MUSIC_HEAD_START_MS)
        }
        const onLoaded = () => { loaded = true; maybeStart() }

        video.addEventListener('canplaythrough', onLoaded)
        const unwatchMusic = soundStore.subscribe(watchMusic)
        watchMusic()
        timers.push(setTimeout(() => { gaveUpWaiting = true; maybeStart() }, MUSIC_WAIT_MS))

        // An iPhone in Low Power Mode refuses to autoplay: the first touch starts the video
        const onTouch = () => { if (started && video.paused && !video.ended) play() }
        window.addEventListener('pointerup', onTouch, { passive: true, once: true })

        return () => {
            timers.forEach(clearTimeout)
            clearTimeout(musicTimer)
            unwatchMusic()
            video.removeEventListener('canplaythrough', onLoaded)
            window.removeEventListener('pointerup', onTouch)
        }
    }, [])

    useLayoutEffect(() => {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            if (!reduceMotion) {
                /* Gentle slow zoom settle directly on full-bleed video */
                gsap.fromTo(
                    imgRef.current,
                    { scale: 1.06 },
                    {
                        scale: 1,
                        duration: 3.0,
                        ease: 'power2.out',
                    }
                )
            }

            /* parallax wrapper on scroll */
            gsap.to(parallaxRef.current, {
                yPercent: 18,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                },
            })

            /* fade overlay only near the bottom edge of hero */
            gsap.to(overlayRef.current, {
                opacity: 0,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: '70% top',
                    end: 'bottom top',
                    scrub: true,
                },
            })

            /* the letters spread apart from the middle while the hero scrolls away
               (xPercent, so it does not fight with the slide-in above) */
            if (!reduceMotion && titleRef.current) {
                const letters = [...titleRef.current.querySelectorAll('.yc')]
                const middle = (letters.length - 1) / 2
                letters.forEach((letter, i) => {
                    gsap.to(letter, {
                        xPercent: (i - middle) * 20,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: heroRef.current,
                            start: 'top top',
                            end: 'bottom top',
                            scrub: 0.6,
                        },
                    })
                })
            }

            /* progress bar animation */
            gsap.to(progressRef.current, {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 0.5,
                },
            })

            /* Keep heading & CTA hidden during the 7s video intro */
            if (!wasReadyRef.current) {
                if (titleRef.current) {
                    gsap.set(titleRef.current, { opacity: 0 })
                    gsap.set(titleRef.current.querySelectorAll('.yc'), { opacity: 0, x: -36 })
                }
                if (metaRef.current) {
                    gsap.set(metaRef.current, { opacity: 0, y: 24 })
                }
            }
        }, heroRef)

        return () => ctx.revert()
    }, [])

    useEffect(() => {
        if (!introReady) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const ctx = gsap.context(() => {
            if (titleRef.current) {
                gsap.set(titleRef.current, { opacity: 1 })
                const chars = titleRef.current.querySelectorAll('.yc')
                // The heading comes in from left to right: each letter slides in a little from the
                // left while it fades up. No blur, so the letters stay crisp over the video.
                gsap.fromTo(
                    chars,
                    reduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -36 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: reduceMotion ? 0 : 1.0,
                        stagger: reduceMotion ? 0 : 0.055,
                        ease: 'power3.out',
                        delay: reduceMotion ? 0 : 0.15,
                    }
                )
            }

            if (metaRef.current) {
                gsap.fromTo(
                    metaRef.current,
                    { opacity: reduceMotion ? 1 : 0, y: reduceMotion ? 0 : 24 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: reduceMotion ? 0 : 0.9,
                        delay: reduceMotion ? 0 : 0.45,
                        ease: 'power3.out',
                    }
                )
            }
        }, heroRef)

        ScrollTrigger.refresh()
        return () => ctx.revert()
    }, [introReady])

    return (
        <section className={`yode-hero${!introReady ? ' yode-hero--intro' : ''}`} ref={heroRef}>
            {/* Animated Progress Indicator */}
            <div className="yode-hero__progress">
                <div className="yode-hero__progress-bar" ref={progressRef} />
            </div>

            <div className="yode-hero__img-wrap">
                <div className="yode-hero__parallax" ref={parallaxRef}>
                    <div className="yode-hero__loop" ref={imgRef}>
                        <video
                            key={HERO_SOURCE}
                            ref={videoRef}
                            className="yode-hero__video"
                            src={HERO_SOURCE}
                            poster={heroPoster}
                            muted
                            playsInline
                            preload="auto"
                        />
                    </div>
                </div>
                <div className="yode-hero__vignette" />
                <div className="yode-hero__vignette" />
            </div>

            <div className="yode-hero__content" ref={overlayRef} aria-hidden={!introReady}>
                {/* <div className="yode-hero__studio-tag">
                    <span>Architecture</span>
                    <span>&amp;</span>
                    <span>Design Studio</span>
                </div> */}

                {/* <div className="yode-hero__counter">
                    <span className="yode-hero__counter-num">01</span>
                    <span className="yode-hero__counter-sep"> / 04</span>
                </div> */}

                <div className="yode-hero__title" ref={titleRef}>
                    {'UDS ARCHITECTS LLP'.split('').map((ch, i) => (
                        <span key={i} className={`yc${ch === ' ' ? ' yc-space' : ''}`}>
                            {ch === ' ' ? '\u00A0' : ch}
                        </span>
                    ))}
                </div>

                <div className="yode-hero__foot" ref={metaRef}>
                    <div className="yode-hero__meta">
                        {/* <span className="yode-hero__type">RESIDENTIAL</span> */}
                        {/* <span className="yode-hero__loc">Estepona, 2024</span> */}
                    </div>
                    <SoundCta />
                    <div className="yode-hero__scroll" aria-hidden="true">
                        <div className="yode-hero__scroll-bar" />
                        <span>SCROLL</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   STICKY REVEAL
══════════════════════════════════════ */
function StickyReveal() {
    const sectionRef = useRef(null)
    const stickyRef = useRef(null)
    const img1Ref = useRef(null)
    const img2Ref = useRef(null)
    const countRefs = useRef([])

    useEffect(() => {
        const mm = gsap.matchMedia()

        mm.add('(min-width: 1025px)', () => {
            const ctx = gsap.context(() => {
                ScrollTrigger.create({
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom bottom',
                    pin: stickyRef.current,
                    pinSpacing: false,
                })
            }, sectionRef)

            return () => ctx.revert()
        })

        mm.add('(prefers-reduced-motion: no-preference)', () => {
            // The two studio pictures drift against the scroll (phones, iPads and desktop)
            ;[img1Ref, img2Ref].forEach(ref => {
                if (!ref.current) return
                gsap.fromTo(ref.current,
                    { yPercent: -8 },
                    {
                        yPercent: 8, ease: 'none',
                        scrollTrigger: {
                            trigger: ref.current.parentElement,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    }
                )
            })

            STATS.forEach(({ val }, index) => {
                const number = countRefs.current[index]
                gsap.fromTo(number, { textContent: 1 }, {
                    textContent: val,
                    snap: { textContent: 1 },
                    duration: 1.7,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: number,
                        start: 'top 90%',
                        once: true,
                    },
                })
            })
        })

        return () => mm.revert()
    }, [])

    return (
        <section className="sticky-reveal" ref={sectionRef}>
            <div className="sticky-reveal__sticky" ref={stickyRef}>
                <div className="sticky-reveal__title">
                    <span className="sr-only">We design bespoke spaces</span>
                    <span aria-hidden="true">
                        <span className="sr-word">WE</span>
                        <span className="sr-word">DESIGN</span>
                        <span className="sr-word sr-word--typed">
                            <TypedWords words={TITLE_WORDS} />
                        </span>
                        <span className="sr-word">SPACES</span>
                    </span>
                </div>
            </div>

            <div className="sticky-reveal__images">
                <div className="sticky-reveal__img-block sticky-reveal__img-block--1">
                    <div className="sticky-reveal__img-frame">
                        <img
                            ref={img1Ref}
                            src={studioImg}
                            alt="UDS team reviewing architectural drawings and a tablet"
                            style={{ objectPosition: 'center 48%' }}
                        />
                    </div>
                    <div className="sticky-reveal__img-info sticky-reveal__img-info--cta">
                        <div>
                            <span className="sr-label">ARCHITECTURE &amp; INTERIOR</span>
                            <span className="sr-name">UNSCRAMBLED DESIGN STUDIO</span>
                        </div>
                        <Link to="/about" className="sr-link" aria-label="Read more about Unscrambled Design Studio">
                            READ MORE
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                                <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </div>
                </div>

                <div className="sticky-reveal__stats">
                    {STATS.map((s, i) => (
                        <div key={i} className="sticky-reveal__stat">
                            <span className="sr-val">
                                <span className="sr-only">{s.val}{s.unit}+</span>
                                <span aria-hidden="true">
                                    <span ref={(el) => { countRefs.current[i] = el }}>{s.val}</span>{s.unit}
                                </span>
                                <span className="sr-unit" aria-hidden="true">+</span>
                            </span>
                            <div className="sr-stat-text">
                                <span className="sr-stat-label">{s.line1}</span>
                                <span className="sr-stat-note">{s.line2}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="sticky-reveal__img-block sticky-reveal__img-block--2">
                    <div className="sticky-reveal__img-frame">
                        <img ref={img2Ref} src={kachnaHotelImg} alt="Kachna Hotel" />
                    </div>
                    <div className="sticky-reveal__img-info sticky-reveal__img-info--bar">
                        <span className="sr-label">HOSPITALITY</span>
                        <span className="sr-name">KACHNA HOTEL</span>
                        <Link to="/projects/kachna-hotel" className="sr-link" aria-label="Read more about Kachna Hotel">
                            READ MORE
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M2 6h8M6 2l4 4-4 4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   PROJECTS GRID
══════════════════════════════════════ */
function ProjectsGrid() {
    const gridRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gridRef.current?.querySelectorAll('.pg-card') ?? []
            cards.forEach((card, i) => {
                gsap.fromTo(card,
                    { opacity: 0, y: 60 },
                    {
                        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                        scrollTrigger: { trigger: card, start: 'top 88%' },
                        delay: i % 2 === 0 ? 0 : 0.15,
                    }
                )
            })
        }, gridRef)
        return () => ctx.revert()
    }, [])

    return (
        <section className="projects-grid">
            <div className="wrap">
                <div className="projects-grid__head">
                    <div className="projects-grid__head-left">
                        <h2 className="pg-title">SELECTED WORKS</h2>
                    </div>
                    <Link to="/projects" className="pg-view-all">
                        VIEW ALL
                        <svg width="14" height="9" viewBox="0 0 14 9" fill="none">
                            <path d="M1 4.5h12M9 1l4 3.5-4 3.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </div>
            </div>

            <div className="projects-grid__cards" ref={gridRef}>
                {FEATURED.map((p, i) => (
                    <Link to="/projects" key={i} className={`pg-card pg-card--overlay${i === 0 || i === 6 ? ' pg-card--wide' : ''}${i === 3 ? ' pg-card--fullscreen' : ''}`}>
                        <div className="pg-card__img-wrap">
                            <img src={p.img} alt={p.title} loading="lazy" style={p.pos ? { objectPosition: p.pos } : undefined} />
                            <div className="pg-card__overlay" />
                        </div>
                        <div className="pg-card__info">
                            <span className="pg-card__num">{p.num}</span>
                            <div className="pg-card__text">
                                <span className="pg-card__type">{p.type}{p.year ? ` · ${p.year}` : ''}</span>
                                <h3 className="pg-card__name">{p.title}<br />{p.subtitle}</h3>
                                {p.loc && <span className="pg-card__loc">{p.loc}</span>}
                            </div>
                            <div className="pg-card__arrow">
                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                    <path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   SERVICES STRIP (WE DO)
══════════════════════════════════════ */
// function ServicesStrip() {
//     const wedoRef = useRef(null)
//     const trackRef = useRef(null)
//
//     useEffect(() => {
//         const section = wedoRef.current
//         const track = trackRef.current
//         if (!section || !track) return
//         const mm = gsap.matchMedia()
//         mm.add('(min-width: 1025px)', () => {
//             const ctx = gsap.context(() => {
//                 gsap.to(track, {
//                     x: () => -(track.scrollWidth - window.innerWidth + 96),
//                     ease: 'none',
//                     scrollTrigger: {
//                         trigger: section,
//                         start: 'top top',
//                         end: () => `+=${track.scrollWidth - window.innerWidth + 96}`,
//                         pin: true,
//                         scrub: 0.8,
//                         anticipatePin: 1,
//                         invalidateOnRefresh: true,
//                     },
//                 })
//                 // Fade in black overlay during scroll
//                 gsap.to(section.querySelector('.wedo__bg'), {
//                     opacity: 0.85,
//                     ease: 'none',
//                     scrollTrigger: {
//                         trigger: section,
//                         start: 'top top',
//                         end: () => `+=${track.scrollWidth - window.innerWidth + 96}`,
//                         scrub: true,
//                     },
//                 })
//             }, section)
//             return () => ctx.revert()
//         })
//         return () => mm.revert()
//     }, [])
//
//     return (
//         <section className="wedo" ref={wedoRef}>
//             {/* Black overlay that fades in during scroll */}
//             <div className="wedo__bg" />
//             <div className="wedo__track" ref={trackRef}>
//                 <span className="wedo__eyebrow">WE DO</span>
//                 {SERVICES.map(s => (
//                     <Link to="#" key={s} className="wedo__item">
//                         <span>{s}</span>
//                         <svg className="wedo__item-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
//                             <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
//                         </svg>
//                     </Link>
//                 ))}
//                 <Link to="/portfolio" className="wedo__all">
//                     VIEW ALL PROJECTS
//                     <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
//                         <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
//                     </svg>
//                 </Link>
//             </div>
//
//             <div className="wedo__scroll-hint" aria-hidden="true">
//                 <div className="wedo__scroll-line"></div>
//                 <span>KEEP SCROLLING</span>
//             </div>
//         </section>
//     )
// }

/* ══════════════════════════════════════
   WORLD SECTION
══════════════════════════════════════ */
function WorldSection() {
    const headRef = useRef(null)
    useEffect(() => {
        gsap.fromTo(headRef.current,
            { opacity: 0, y: 40 },
            {
                opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                scrollTrigger: { trigger: headRef.current, start: 'top 80%' },
            }
        )
    }, [])

    return (
        <></>
        // <section className="world">
        //     <div className="wrap world__head" ref={headRef}>
        //         <h2 className="world__title">WE HAVE DONE PROJECTS<br />AROUND THE WORLD</h2>
        //     </div>
        //     {[
        //         { label: 'America', rev: false, cities: ['NEW YORK', 'LOS ANGELES', 'MIAMI', 'MONTREAL', 'NEW JERSEY', 'PARK CITY', 'ASPEN', 'LAS VEGAS', 'ATLANTA', 'BOCA RATON', 'MEXICO', 'PUERTO RICO', 'BAHAMAS', 'COLOMBIA', 'BRAZIL'] },
        //         { label: 'Europe', rev: true, cities: ['LONDON', 'KYIV', 'MILAN', 'WARSAW', 'MANCHESTER', 'GERMANY', 'AUSTRIA', 'CANNES', 'SWITZERLAND', 'MADRID', 'PARIS', 'BARCELONA', 'CROATIA', 'ESTEPONA', 'MONACO', 'GREECE', 'MARBELLA'] },
        //         { label: 'Asia & Africa', rev: false, cities: ['DUBAI', 'KAZAKHSTAN', 'JAPAN', 'QATAR', 'LEBANON', 'ABU DHABI', 'KUWAIT', 'TEL AVIV', 'MUMBAI', 'RIYADH', 'BAHRAIN', 'MALDIVES', 'MOROCCO', 'GABON'] },
        //     ].map(({ label, rev, cities }) => (
        //         <div key={label} className="world__row">
        //             <div className="wrap world__row-label">
        //                 <span className="small-label">{label}</span>
        //             </div>
        //             <CityMarquee items={cities} reverse={rev} />
        //         </div>
        //     ))}
        // </section>
    )
}

/* ══════════════════════════════════════
   LET'S TALK
══════════════════════════════════════ */
function LetsTalk() {
    const ref = useRef(null)
    useEffect(() => {
        gsap.fromTo(ref.current?.querySelectorAll('.lt-anim') ?? [],
            { opacity: 0, y: 50 },
            {
                opacity: 1, y: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out',
                scrollTrigger: { trigger: ref.current, start: 'top 80%' },
            }
        )
    }, [])

    return (
        <section className="lets-talk" ref={ref}>
            <div className="wrap lets-talk__inner">
                <div className="lets-talk__left">
                    <span className="small-label lt-anim">HAVE A PROJECT?</span>
                    <h2 className="lets-talk__big lt-anim">
                        LET'S
                        <span className="lets-talk__outline">TALK</span>
                    </h2>
                </div>
                <div className="lets-talk__right">
                    <p className="lets-talk__body lt-anim">
                        Tell us about your project. We'd love to create something remarkable together.
                    </p>
                    <Link to="/contact" className="lets-talk__btn lt-anim">
                        SEND REQUEST
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                            <path d="M2.5 7.5h10M8 3l4.5 4.5L8 12" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   PROCESS SECTION — 4 steps with animated numbers
══════════════════════════════════════ */
const PROCESS_STEPS = [
    {
        num: '01',
        title: 'DISCOVERY',
        desc: 'We begin by understanding your vision, site, and aspirations — listening before we draw a single line.',
    },
    {
        num: '02',
        title: 'CONCEPT',
        desc: 'Bold ideas explored through sketches, models, and dialogue. We present directions and refine together.',
    },
    {
        num: '03',
        title: 'DEVELOPMENT',
        desc: 'Technical precision meets creative intent. Every material, detail, and system is resolved with care.',
    },
    {
        num: '04',
        title: 'DELIVERY',
        desc: 'On-site from foundation to handover. We remain present until the space is exactly as envisioned.',
    },
]

function ProcessSection() {
    const sectionRef = useRef(null)
    const lineRef = useRef(null)
    const numRefs = useRef([])
    const stepRefs = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            /* ── progress line grows left to right on scroll ── */
            gsap.fromTo(lineRef.current,
                { scaleX: 0 },
                {
                    scaleX: 1,
                    ease: 'none',
                    transformOrigin: 'left center',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 60%',
                        end: 'bottom 80%',
                        scrub: 1,
                    },
                }
            )

            /* ── each step card slides up ── */
            stepRefs.current.forEach((el, i) => {
                if (!el) return
                gsap.fromTo(el,
                    { opacity: 0, y: 60 },
                    {
                        opacity: 1, y: 0,
                        duration: 0.9,
                        ease: 'power3.out',
                        delay: i * 0.12,
                        scrollTrigger: { trigger: el, start: 'top 85%' },
                    }
                )
            })

            /* ── step numbers count-up feel ── */
            numRefs.current.forEach((el, i) => {
                if (!el) return
                gsap.fromTo(el,
                    { opacity: 0, y: -20 },
                    {
                        opacity: 1, y: 0,
                        duration: 0.6,
                        ease: 'back.out(2)',
                        delay: i * 0.12 + 0.1,
                        scrollTrigger: { trigger: el, start: 'top 85%' },
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="process-section" ref={sectionRef}>
            <div className="wrap">
                <div className="process-section__head">
                    <span className="small-label">How We Work</span>
                    <h2 className="process-section__title">OUR PROCESS</h2>
                </div>
            </div>

            {/* animated connector line */}
            <div className="process-line-wrap wrap" aria-hidden="true">
                <div className="process-line-bg" />
                <div className="process-line-fill" ref={lineRef} />
            </div>

            <div className="wrap process-grid">
                {PROCESS_STEPS.map((step, i) => (
                    <div
                        key={step.num}
                        className="process-step"
                        ref={el => { stepRefs.current[i] = el }}
                    >
                        <div className="process-step__top">
                            <span
                                className="process-step__num"
                                ref={el => { numRefs.current[i] = el }}
                            >
                                {step.num}
                            </span>
                            <div className="process-step__dot" />
                        </div>
                        <h3 className="process-step__title">{step.title}</h3>
                        <p className="process-step__desc">{step.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   AWARDS SECTION — staggered horizontal reveal
══════════════════════════════════════ */
const AWARDS = [
    { year: '2024', name: 'Global Future Design Award', project: 'Estepona Residential Complex', cat: 'RESIDENTIAL' },
    { year: '2023', name: 'MIPIM Architecture Award', project: 'Urban Hub Tower', cat: 'COMMERCIAL' },
    { year: '2023', name: 'Elle Decoration Scandinavia', project: 'Nordic Penthouse', cat: 'INTERIOR' },
    { year: '2022', name: 'AIA Design Excellence Award', project: 'Sahil Elegant', cat: 'URBAN' },
    { year: '2022', name: 'WAN Commercial Award', project: 'Coastal Park, Lisbon', cat: 'LANDSCAPE' },
    { year: '2021', name: 'Dezeen Award — Residential', project: 'Alpine Retreat, Méribel', cat: 'RESIDENTIAL' },
]

function AwardsSection() {
    const sectionRef = useRef(null)
    const rowRefs = useRef([])
    const headRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            /* ── heading slides in ── */
            gsap.fromTo(headRef.current,
                { opacity: 0, x: -50 },
                {
                    opacity: 1, x: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: { trigger: headRef.current, start: 'top 80%' },
                }
            )

            /* ── rows reveal one by one with clip-path ── */
            rowRefs.current.forEach((el, i) => {
                if (!el) return
                /* left side text */
                const left = el.querySelector('.aw-row__left')
                const right = el.querySelector('.aw-row__right')
                const line = el.querySelector('.aw-row__line')

                gsap.fromTo(left,
                    { opacity: 0, x: -40 },
                    {
                        opacity: 1, x: 0,
                        duration: 0.8, ease: 'power3.out',
                        delay: i * 0.08,
                        scrollTrigger: { trigger: el, start: 'top 88%' },
                    }
                )
                gsap.fromTo(right,
                    { opacity: 0, x: 40 },
                    {
                        opacity: 1, x: 0,
                        duration: 0.8, ease: 'power3.out',
                        delay: i * 0.08 + 0.1,
                        scrollTrigger: { trigger: el, start: 'top 88%' },
                    }
                )
                if (line) {
                    gsap.fromTo(line,
                        { scaleX: 0 },
                        {
                            scaleX: 1,
                            transformOrigin: 'left',
                            duration: 0.6, ease: 'power2.out',
                            delay: i * 0.08,
                            scrollTrigger: { trigger: el, start: 'top 88%' },
                        }
                    )
                }
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="awards-section" ref={sectionRef}>
            <div className="wrap">
                <div className="awards-section__head" ref={headRef}>
                    <span className="small-label">Recognition</span>
                    <h2 className="awards-section__title">AWARDS &amp;<br />HONOURS</h2>
                    <p className="awards-section__sub">
                        Recognised globally for design excellence,<br />
                        innovation, and impact across all typologies.
                    </p>
                </div>
            </div>

            <div className="awards-list">
                {AWARDS.map((aw, i) => (
                    <div
                        key={i}
                        className="aw-row"
                        ref={el => { rowRefs.current[i] = el }}
                    >
                        <div className="aw-row__left">
                            <span className="aw-row__year">{aw.year}</span>
                            <div className="aw-row__name-wrap">
                                <h3 className="aw-row__name">{aw.name}</h3>
                                <span className="aw-row__cat">{aw.cat}</span>
                            </div>
                        </div>
                        <div className="aw-row__right">
                            <span className="aw-row__project">{aw.project}</span>
                            <svg className="aw-row__icon" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div className="aw-row__line" />
                    </div>
                ))}
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   SERVICES SHOWCASE — Architecture, Interior, Landscape
══════════════════════════════════════ */
const SHOWCASE = [
    {
        num: '01',
        name: 'ARCHITECTURE',
        slug: 'architecture',
        img: mainProjectImg,
        items: ['HOSPITALITY', 'INSTITUTIONAL', 'CORPORATE', 'HOMES', 'MIXED USE', 'RESIDENTIAL'],
    },
    {
        num: '02',
        name: 'INTERIOR',
        slug: 'interior-design',
        img: projectViewImg2,
        items: ['HOMES / APARTMENTS', 'WORKPLACE', 'HOTELS', 'RETAIL', 'LEISURE'],
    },
    {
        num: '03',
        name: 'LANDSCAPE',
        slug: 'landscape',
        img: aboutStoryImg,
        items: ['PRIVATE GARDENS', 'RESORTS & CLUBS', 'ROOF TERRACES', 'PUBLIC PARKS', 'MASTERPLANS'],
    },
]

function ServicesShowcase() {
    const sectionRef = useRef(null)
    const cardRefs = useRef([])

    useEffect(() => {
        const cards = cardRefs.current.filter(Boolean)
        if (!cards.length) return
        const ctx = gsap.context(() => {
            gsap.fromTo(
                cards,
                { opacity: 0, y: 36 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.85,
                    stagger: 0.1,
                    ease: 'power3.out',
                    clearProps: 'transform',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 82%', once: true },
                }
            )
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    return (
        <section className="svc-showcase" ref={sectionRef}>
            <div className="wrap">
                <div className="svc-showcase__head">
                    <h2 className="svc-showcase__title">OUR SERVICES</h2>
                    <span className="small-label">What We Offer</span>
                </div>
            </div>

            <div className="svc-grid">
                {SHOWCASE.map((svc, i) => (
                    <article
                        key={svc.slug}
                        className="svc-card"
                        ref={(el) => { cardRefs.current[i] = el }}
                    >
                        <Link to={`/services/${svc.slug}`} className="svc-card__media">
                            <img src={svc.img} alt={svc.name} loading="lazy" />
                        </Link>

                        <Link to={`/services/${svc.slug}`} className="svc-card__top">
                            <span className="svc-card__num">{svc.num}</span>
                            <h3 className="svc-card__title">{svc.name}</h3>
                        </Link>

                        <div className="svc-card__list">
                            {svc.items.map((item) => (
                                <Link
                                    key={item}
                                    to={`/services/${svc.slug}`}
                                    className="svc-card__item"
                                >
                                    <span>{item}</span>
                                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                                        <path d="M1 5h12M9 1.5L13 5l-4 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            ))}
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   HOME BLOG
══════════════════════════════════════ */
function HomeBlog() {
    return (
        <section className="home-blog" aria-labelledby="home-blog-title">
            <div className="wrap">
                <div className="home-blog__head">
                    <h2 id="home-blog-title" className="home-blog__title">BLOGS</h2>
                    <Link className="home-blog__all" to="/blogs">
                        View all articles <span aria-hidden="true">↗</span>
                    </Link>
                </div>
            </div>

            <div className="home-blog__grid">
                {BLOG_POSTS.slice(0, 3).map(post => (
                    <article key={post.slug} className="home-blog__card">
                        <Link className="home-blog__article" to={`/blogs/${post.slug}`} aria-labelledby={`home-blog-${post.slug}`}>
                            <div className="home-blog__media">
                                <img src={BLOG_IMGS[post.slug]} alt="" loading="lazy" />
                            </div>
                            <div className="home-blog__content">
                                <div className="home-blog__meta">
                                    <span>{post.category}</span>
                                    <span>{post.readTime}</span>
                                </div>
                                <h3 id={`home-blog-${post.slug}`}>{post.title}</h3>
                                <span className="home-blog__arrow" aria-hidden="true">↗</span>
                            </div>
                        </Link>
                    </article>
                ))}
            </div>
        </section>
    )
}

export default function Home({ introReady = true }) {
    // The featured projects: each picture settles into place as it scrolls up (on every screen).
    // The blog and service pictures do the same on phones and iPads, which have no hover.
    useTouchImageMotion('.pg-card__img-wrap img', undefined, { everywhere: true })
    useTouchImageMotion('.home-blog__media img, .svc-card__media img')

    return (
        <PageTransition noSlide>
            <Hero introReady={introReady} />
            <StickyReveal />
            <ProjectsGrid />
            <HomeBlog />
            {/* <ServicesStrip /> */}
            <ServicesShowcase />
            <WorldSection />
            {/* <LetsTalk /> */}
            <Footer />
        </PageTransition>
    )
}
