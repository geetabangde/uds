import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import logoWhite from '../../assets/logo-white.png'
import logoDark from '../../assets/logo-dark.png'
import ConnectDrawer from '../ConnectDrawer/ConnectDrawer'
import './Navbar.css'

// Header layout: logo (links home) on the left | About, Projects, Careers, Let's talk on the right
const HEADER_LINKS = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Careers', path: '/careers' },
    // { label: 'Services', path: '/services' },
    // { label: 'Contact', path: '/contact' },
]
// The full-screen menu (phones and tablets) lists the same pages
const MENU_PAGES = HEADER_LINKS

// Scroll distance (px) before the header may hide, and the smallest move that counts
const HIDE_AFTER = 80
const MIN_MOVE = 6

function HeaderLink({ label, path }) {
    return (
        <NavLink
            to={path}
            end={path === '/'}
            className={({ isActive }) => `yn-nav__link${isActive ? ' is-active' : ''}`}
        >
            {label}
        </NavLink>
    )
}

export default function Navbar({ visible = true }) {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [connectOpen, setConnectOpen] = useState(false)
    const [away, setAway] = useState(false)
    const lastY = useRef(0)
    const location = useLocation()

    useEffect(() => {
        setOpen(false)
        setConnectOpen(false)
        setAway(false)
        lastY.current = 0
    }, [location])

    // Transparent white header over full-bleed hero pages; solid frosted bar on scroll & light pages
    const hasHero = location.pathname === '/'

    useEffect(() => {
        const fn = () => {
            const threshold = hasHero ? Math.max(240, window.innerHeight - 120) : 40
            setScrolled(window.scrollY > threshold)
        }
        fn()
        window.addEventListener('scroll', fn, { passive: true })
        window.addEventListener('resize', fn, { passive: true })
        return () => {
            window.removeEventListener('scroll', fn)
            window.removeEventListener('resize', fn)
        }
    }, [hasHero])

    // Header slides away while scrolling down and comes back as soon as the user scrolls up
    useEffect(() => {
        lastY.current = window.scrollY
        const onScroll = () => {
            const y = Math.max(0, window.scrollY)
            if (y <= HIDE_AFTER) {
                setAway(false)
                lastY.current = y
                return
            }
            const delta = y - lastY.current
            if (Math.abs(delta) < MIN_MOVE) return
            lastY.current = y
            setAway(delta > 0)
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const wasOpenRef = useRef(false)
    useEffect(() => {
        if (!open && !wasOpenRef.current) return
        wasOpenRef.current = open
        document.body.style.overflow = open ? 'hidden' : ''
        if (window.lenis) {
            if (open) window.lenis.stop()
            else window.lenis.start()
        }
        return () => {
            document.body.style.overflow = ''
            if (open && window.lenis) window.lenis.start()
        }
    }, [open])

    const shouldBeSolid = scrolled || !hasHero
    const tucked = away && !open && !connectOpen

    const cls = [
        'yn-nav',
        shouldBeSolid ? 'yn-nav--solid' : '',
        open ? 'yn-nav--open' : '',
        !visible ? 'yn-nav--hidden' : '',
        tucked ? 'yn-nav--away' : '',
    ]
        .filter(Boolean)
        .join(' ')

    // Already on the home page: the logo takes you back to the top
    const onLogoClick = () => {
        if (location.pathname === '/') {
            if (window.lenis) window.lenis.scrollTo(0)
            else window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    return (
        <>
            <header
                className={cls}
                aria-hidden={!visible}
                onFocusCapture={() => setAway(false)}
            >
                <div className="yn-nav__inner">
                    <Link to="/" className="yn-nav__logo" aria-label="UDS home" onClick={onLogoClick}>
                        <img src={logoWhite} alt="UDS" className="yn-nav__logo-img yn-nav__logo-img--white" />
                        <img src={logoDark} alt="UDS" className="yn-nav__logo-img yn-nav__logo-img--dark" />
                    </Link>

                    <nav className="yn-nav__links" aria-label="Primary navigation">
                        {HEADER_LINKS.map((link) => <HeaderLink key={link.path} {...link} />)}
                    </nav>

                    <div className="yn-nav__side yn-nav__side--right">
                        <button
                            type="button"
                            className={`yn-nav__cta${connectOpen ? ' is-active' : ''}`}
                            onClick={() => {
                                setOpen(false)
                                setConnectOpen(true)
                            }}
                            aria-haspopup="dialog"
                            aria-expanded={connectOpen}
                        >
                            <span className="yn-nav__cta-track">
                                <span className="yn-nav__cta-state yn-nav__cta-state--default">
                                    <span className="yn-nav__cta-label">Let's talk</span>
                                    <svg
                                        className="yn-nav__cta-plus"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        aria-hidden="true"
                                    >
                                        <line x1="8" y1="1" x2="8" y2="15" stroke="currentColor" strokeWidth="1.2" />
                                        <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.2" />
                                    </svg>
                                </span>
                                <span className="yn-nav__cta-state yn-nav__cta-state--hover" aria-hidden="true">
                                    <span className="yn-nav__cta-label">Say hi</span>
                                    <svg
                                        className="yn-nav__cta-plus yn-nav__cta-plus--spin"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                    >
                                        <line x1="8" y1="1" x2="8" y2="15" stroke="currentColor" strokeWidth="1.2" />
                                        <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.2" />
                                    </svg>
                                </span>
                            </span>
                        </button>
                        <button
                            className={`yn-burger${open ? ' yn-burger--open' : ''}`}
                            onClick={() => setOpen(v => !v)}
                            aria-label={open ? 'Close menu' : 'Open menu'}
                            aria-expanded={open}
                            aria-controls="yn-menu"
                        >
                            <span className="yn-burger__top" />
                            <span className="yn-burger__mid" />
                            <span className="yn-burger__bot" />
                        </button>
                    </div>
                </div>
            </header>

            <div
                id="yn-menu"
                className={`yn-menu${open ? ' yn-menu--open' : ''}`}
                aria-hidden={!open}
            >
                <nav className="yn-menu__body" aria-label="Fullscreen navigation">
                    {MENU_PAGES.map(({ label, path }, i) => (
                        <NavLink
                            key={path}
                            to={path}
                            end={path === '/'}
                            className={({ isActive }) => `yn-menu__item${isActive ? ' is-active' : ''}`}
                            tabIndex={open ? 0 : -1}
                            style={{ '--i': i }}
                        >
                            <span className="yn-menu__num">{String(i + 1).padStart(2, '0')}</span>
                            <span className="yn-menu__label">{label}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="yn-menu__foot">
                    <span>Unscrambled Design Studio</span>
                    <span>© 2025 UDS</span>
                </div>
            </div>

            <ConnectDrawer open={connectOpen} onClose={() => setConnectOpen(false)} />
        </>
    )
}
