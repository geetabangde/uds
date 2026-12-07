import { Link } from 'react-router-dom'
import logo from '../../../Logo-01.png'
import './Footer.css'

const FOOTER_LINKS = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    // { label: 'Services', path: '/services' },
    { label: 'Projects', path: '/projects' },
    { label: 'Contact', path: '/contact' },
]

const SOCIAL = [
    { label: 'Instagram', url: '#' },
    { label: 'LinkedIn', url: '#' },
    { label: 'Behance', url: '#' },
    { label: 'Twitter', url: '#' },
]

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__top">
                    <div className="footer__brand">
                        <Link to="/" className="footer__logo" aria-label="UDS home">
                            <img src={logo} alt="UDS" className="footer__logo-img" />
                        </Link>
                        <p className="footer__tagline">
                            Crafting spaces that<br />inspire and endure.
                        </p>
                    </div>

                    <nav className="footer__nav" aria-label="Footer navigation">
                        <p className="footer__nav-title">Navigation</p>
                        <ul>
                            {FOOTER_LINKS.map(({ label, path }) => (
                                <li key={path}>
                                    <Link to={path} className="footer__nav-link">{label}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="footer__social">
                        <p className="footer__nav-title">Follow Us</p>
                        <ul>
                            {SOCIAL.map(({ label, url }) => (
                                <li key={label}>
                                    <a href={url} className="footer__nav-link" target="_blank" rel="noopener noreferrer">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="footer__contact">
                        <p className="footer__nav-title">Contact</p>
                        <a href="mailto:careers@udsarch.com" className="footer__email">unscramble.ds@gmail.comudsarch.com</a>
                        <address className="footer__address">
                            Unit No. 1507B, 15th Floor, One Lodha Place, Senapati Bapat Marg, Lower Parel,<br /> 
                            Mumbai, MH - 400013

                          
                        </address>
                    </div>
                </div>

                <div className="footer__divider" />

                <div className="footer__bottom">
                    <p>© 2026 UDS — Unscrambled Design Studio. All rights reserved.</p>
                    <p>Built with passion &amp; precision.</p>
                </div>
            </div>
        </footer>
    )
}
