import { useEffect, useRef, useState } from 'react'
import './ConnectDrawer.css'

const COUNTRY_CODES = [
    { code: '+91', name: 'INDIA' },
    { code: '+1', name: 'UNITED STATES' },
    { code: '+971', name: 'UNITED ARAB EMIRATES' },
    { code: '+44', name: 'UNITED KINGDOM' },
    { code: '+1', name: 'CANADA' },
    { code: '+61', name: 'AUSTRALIA' },
    { code: '+65', name: 'SINGAPORE' },
    { code: '+966', name: 'SAUDI ARABIA' },
    { code: '+974', name: 'QATAR' },
    { code: '+968', name: 'OMAN' },
    { code: '+965', name: 'KUWAIT' },
    { code: '+973', name: 'BAHRAIN' },
    { code: '+49', name: 'GERMANY' },
    { code: '+33', name: 'FRANCE' },
    { code: '+34', name: 'SPAIN' },
    { code: '+39', name: 'ITALY' },
    { code: '+46', name: 'SWEDEN' },
    { code: '+41', name: 'SWITZERLAND' },
    { code: '+31', name: 'NETHERLANDS' },
    { code: '+48', name: 'POLAND' },
    { code: '+43', name: 'AUSTRIA' },
    { code: '+32', name: 'BELGIUM' },
    { code: '+45', name: 'DENMARK' },
    { code: '+47', name: 'NORWAY' },
    { code: '+358', name: 'FINLAND' },
    { code: '+351', name: 'PORTUGAL' },
    { code: '+353', name: 'IRELAND' },
    { code: '+81', name: 'JAPAN' },
    { code: '+82', name: 'SOUTH KOREA' },
    { code: '+86', name: 'CHINA' },
    { code: '+852', name: 'HONG KONG' },
    { code: '+60', name: 'MALAYSIA' },
    { code: '+66', name: 'THAILAND' },
    { code: '+62', name: 'INDONESIA' },
    { code: '+63', name: 'PHILIPPINES' },
    { code: '+84', name: 'VIETNAM' },
    { code: '+64', name: 'NEW ZEALAND' },
    { code: '+27', name: 'SOUTH AFRICA' },
    { code: '+20', name: 'EGYPT' },
    { code: '+90', name: 'TURKEY' },
    { code: '+55', name: 'BRAZIL' },
    { code: '+52', name: 'MEXICO' },
    { code: '+54', name: 'ARGENTINA' },
    { code: '+92', name: 'PAKISTAN' },
    { code: '+880', name: 'BANGLADESH' },
    { code: '+94', name: 'SRI LANKA' },
    { code: '+977', name: 'NEPAL' },
]

const INITIAL_FORM = {
    firstName: '',
    code: '+91',
    country: 'INDIA',
    phone: '',
    email: '',
}

export default function ConnectDrawer({ open, onClose }) {
    const [form, setForm] = useState(INITIAL_FORM)
    const [codeOpen, setCodeOpen] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const firstInputRef = useRef(null)
    const phoneInputRef = useRef(null)
    const codeWrapRef = useRef(null)

    useEffect(() => {
        if (!open) {
            setCodeOpen(false)
            return
        }

        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        if (window.lenis) window.lenis.stop()

        const focusTimer = setTimeout(() => {
            firstInputRef.current?.focus()
        }, 380)

        return () => {
            clearTimeout(focusTimer)
            document.body.style.overflow = prevOverflow
            if (window.lenis) window.lenis.start()
        }
    }, [open])

    useEffect(() => {
        if (!open) return
        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (codeOpen) {
                    setCodeOpen(false)
                } else {
                    onClose()
                }
            }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [open, codeOpen, onClose])

    useEffect(() => {
        if (!codeOpen) return
        const onPointerDown = (e) => {
            if (codeWrapRef.current && !codeWrapRef.current.contains(e.target)) {
                setCodeOpen(false)
            }
        }
        document.addEventListener('mousedown', onPointerDown)
        return () => document.removeEventListener('mousedown', onPointerDown)
    }, [codeOpen])

    const handleChange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSelectCountry = (item) => {
        setForm((prev) => ({ ...prev, code: item.code, country: item.name }))
        setCodeOpen(false)
        phoneInputRef.current?.focus()
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitting(true)
        setTimeout(() => {
            setSubmitting(false)
            setSubmitted(true)
            setForm(INITIAL_FORM)
        }, 650)
    }

    const handleClose = () => {
        setCodeOpen(false)
        onClose()
        setTimeout(() => setSubmitted(false), 450)
    }

    return (
        <div
            className={`cd-backdrop${open ? ' cd-backdrop--open' : ''}`}
            aria-hidden={!open}
            onClick={(e) => {
                if (e.target === e.currentTarget) handleClose()
            }}
        >
            <aside
                className={`cd-panel${open ? ' cd-panel--open' : ''}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby="cd-heading"
            >
                <div className="cd-top">
                    <button
                        type="button"
                        className="cd-close"
                        onClick={handleClose}
                        aria-label="Close contact drawer"
                        tabIndex={open ? 0 : -1}
                    >
                        <span className="cd-close__label">CLOSE</span>
                        <span className="cd-close__icon" aria-hidden="true">
                            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                                <path
                                    d="M2 2L10 10M10 2L2 10"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </span>
                    </button>
                </div>

                <div className="cd-grid">
                    <div className="cd-left">
                        <h2 id="cd-heading" className="cd__big">
                            <span>LET&apos;S</span>
                            <span>CONNECT</span>
                        </h2>
                    </div>

                    <div className="cd-right">
                        <p className="cd__lead">
                            TELL US A LITTLE BIT ABOUT YOURSELF AND WE WILL GET BACK TO YOU AS SOON AS WE CAN
                        </p>

                        {submitted ? (
                            <div className="cd-success" role="status">
                                <p className="cd-success__title">THANK YOU FOR REACHING OUT.</p>
                                <p className="cd-success__body">
                                    We&apos;ve received your details and our team will connect with you shortly.
                                </p>
                                <button
                                    type="button"
                                    className="cd-submit"
                                    onClick={() => setSubmitted(false)}
                                >
                                    SEND ANOTHER
                                </button>
                            </div>
                        ) : (
                            <form className="cd-form" onSubmit={handleSubmit}>
                                <div className={`cd__field${form.firstName ? ' cd-field--filled' : ''}`}>
                                    <input
                                        ref={firstInputRef}
                                        id="cd-first-name"
                                        name="firstName"
                                        type="text"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        required
                                        placeholder=" "
                                        tabIndex={open ? 0 : -1}
                                        autoComplete="given-name"
                                    />
                                    <label htmlFor="cd-first-name">FIRST NAME*</label>
                                </div>

                                <div className="cd-row" ref={codeWrapRef}>
                                    <div
                                        className={`cd__field cd-field--select cd-field--filled${codeOpen ? ' cd-field--open' : ''}`}
                                    >
                                        <button
                                            type="button"
                                            id="cd-code"
                                            className="cd-code-trigger"
                                            onClick={() => setCodeOpen((v) => !v)}
                                            aria-haspopup="listbox"
                                            aria-expanded={codeOpen}
                                            aria-controls="cd-code-listbox"
                                            tabIndex={open ? 0 : -1}
                                        >
                                            <span>{form.code}</span>
                                            <span className="cd-select-arrow" aria-hidden="true">
                                                ▾
                                            </span>
                                        </button>
                                        <label htmlFor="cd-code">CODE*</label>
                                    </div>

                                    <div className={`cd__field${form.phone ? ' cd-field--filled' : ''}`}>
                                        <input
                                            ref={phoneInputRef}
                                            id="cd-phone"
                                            name="phone"
                                            type="tel"
                                            value={form.phone}
                                            onChange={handleChange}
                                            required
                                            placeholder=" "
                                            tabIndex={open ? 0 : -1}
                                            autoComplete="tel-national"
                                        />
                                        <label htmlFor="cd-phone">PHONE NUMBER*</label>
                                    </div>

                                    {codeOpen && (
                                        <ul
                                            id="cd-code-listbox"
                                            className="cd-code-menu"
                                            role="listbox"
                                            aria-label="Country code"
                                            data-lenis-prevent
                                        >
                                            {COUNTRY_CODES.map((item) => {
                                                const isSelected =
                                                    form.code === item.code && form.country === item.name
                                                return (
                                                    <li
                                                        key={`${item.code}-${item.name}`}
                                                        role="option"
                                                        aria-selected={isSelected}
                                                    >
                                                        <button
                                                            type="button"
                                                            className={`cd-code-option${isSelected ? ' is-selected' : ''}`}
                                                            onClick={() => handleSelectCountry(item)}
                                                        >
                                                            <span className="cd-code-option__dial">
                                                                {item.code}
                                                            </span>
                                                            <span className="cd-code-option__name">
                                                                {item.name}
                                                            </span>
                                                        </button>
                                                    </li>
                                                )
                                            })}
                                        </ul>
                                    )}
                                </div>

                                <div className={`cd__field${form.email ? ' cd-field--filled' : ''}`}>
                                    <input
                                        id="cd-email"
                                        name="email"
                                        type="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                        placeholder=" "
                                        tabIndex={open ? 0 : -1}
                                        autoComplete="email"
                                    />
                                    <label htmlFor="cd-email">EMAIL*</label>
                                </div>

                                <div className="cd-actions">
                                    <button
                                        type="submit"
                                        className="cd-submit"
                                        disabled={submitting}
                                        tabIndex={open ? 0 : -1}
                                    >
                                        {submitting ? 'SENDING...' : 'SUBMIT'}
                                    </button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            </aside>
        </div>
    )
}
