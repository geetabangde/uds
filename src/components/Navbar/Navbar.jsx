import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import logoWhite from '../../assets/logo-white.png'
import logoDark from '../../assets/logo-dark.png'
import ConnectDrawer from '../ConnectDrawer/ConnectDrawer'
import './Navbar.css'

const PAGES = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Careers', path: '/careers' },
    // { label: 'Services', path: '/services' },
    // { label: 'Contact', path: '/contact' },
]

export default function Navbar({ visible = true }) {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    const [connectOpen, setConnectOpen] = useState(false)
    const location = useLocation()

    useEffect(() => {
        setOpen(false)
        setConnectOpen(false)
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

    useEffect(() => {
        document.body.style.overflow = open ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [open])

    const shouldBeSolid = scrolled || !hasHero

    const cls = [
        'yn-nav',
        shouldBeSolid ? 'yn-nav--solid' : '',
        open ? 'yn-nav--open' : '',
        !visible ? 'yn-nav--hidden' : '',
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <>
            <header className={cls} aria-hidden={!visible}>
                <div className="yn-nav__inner">
                    <Link to="/" className="yn-nav__logo" aria-label="UDS home">
                        <img src={logoWhite} alt="UDS" className="yn-nav__logo-img yn-nav__logo-img--white" />
                        <img src={logoDark} alt="UDS" className="yn-nav__logo-img yn-nav__logo-img--dark" />
                    </Link>

                    <nav className="yn-nav__center" aria-label="Primary navigation">
                        {PAGES.map(({ label, path }) => (
                            <NavLink
                                key={path}
                                to={path}
                                end={path === '/'}
                                className={({ isActive }) => `yn-nav__link${isActive ? ' is-active' : ''}`}
                            >
                                {label}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="yn-nav__right">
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
                                    <svg
                                        className="yn-nav__cta-plus yn-nav__cta-plus--left"
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                    >
                                        <line x1="8" y1="1" x2="8" y2="15" stroke="currentColor" strokeWidth="1.2" />
                                        <line x1="1" y1="8" x2="15" y2="8" stroke="currentColor" strokeWidth="1.2" />
                                    </svg>
                                    <span className="yn-nav__cta-label">Say hi</span>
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
                    {PAGES.map(({ label, path }, i) => (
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
