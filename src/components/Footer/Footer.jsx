import { Link } from 'react-router-dom'
import './Footer.css'

const FOOTER_LINKS = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Projects', path: '/projects' },
    { label: 'Careers', path: '/careers' },
    { label: 'Contact', path: '/contact' },
]

// url '#' = the link is not set yet (put the real address here)
const SOCIAL = [
    {
        label: 'Instagram',
        url: '#',
        icon: (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" />
            </svg>
        ),
    },
]

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__info">
                    <p>Crafting spaces that inspire and endure.</p>
                    <address>
                        Unit No. 1507B, 15th Floor, One Lodha Place, Senapati Bapat Marg, Lower Parel, Mumbai, MH - 400013
                    </address>
                    <a href="mailto:careers@udsarch.com" className="footer__email">careers@udsarch.com</a>
                </div>

                {/* The links and the social icon share one row */}
                <div className="footer__row">
                    <nav className="footer__links" aria-label="Footer navigation">
                        {FOOTER_LINKS.map(({ label, path }) => (
                            <Link key={path} to={path}>{label}</Link>
                        ))}
                    </nav>

                    <ul className="footer__social" aria-label="Follow us">
                        {SOCIAL.map(({ label, url, icon }) => (
                            <li key={label}>
                                <a
                                    href={url}
                                    className="footer__social-link"
                                    aria-label={label}
                                    target={url === '#' ? undefined : '_blank'}
                                    rel="noopener noreferrer"
                                >
                                    {icon}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="footer__bottom">
                    <p className="footer__copy">© 2026 UDS — Unscrambled Design Studio. All rights reserved.</p>
                    <p className="footer__credit">Built with passion &amp; precision.</p>
                </div>
            </div>
        </footer>
    )
}
