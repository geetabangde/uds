import { useEffect, useRef, useState } from 'react'
import { ENQUIRY_EMAIL, sendMail } from '../../utils/sendMail'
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
    message: '',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const REQUIRED = 'Is a required field'

export default function ConnectDrawer({ open, onClose }) {
    const [form, setForm] = useState(INITIAL_FORM)
    const [codeOpen, setCodeOpen] = useState(false)
    const [submitting, setSubmitting] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [showErrors, setShowErrors] = useState(false)
    const [sendError, setSendError] = useState('')
    const firstInputRef = useRef(null)
    const phoneInputRef = useRef(null)
    const codeWrapRef = useRef(null)

    useEffect(() => {
        if (!open) {
            setCodeOpen(false)
            setShowErrors(false)
            setSendError('')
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

    const email = form.email.trim()
    const errors = {
        firstName: form.firstName.trim() ? '' : REQUIRED,
        phone: form.phone.trim() ? '' : REQUIRED,
        email: !email ? REQUIRED : EMAIL_PATTERN.test(email) ? '' : 'Enter a valid email',
    }
    const hasErrors = Object.values(errors).some(Boolean)
    // Messages appear after the first submit attempt and clear as fields are filled
    const shown = (name) => (showErrors ? errors[name] : '')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setShowErrors(hasErrors)
        setSendError('')
        if (hasErrors) return

        setSubmitting(true)
        try {
            await sendMail('New enquiry from the UDS website', {
                'First name': form.firstName.trim(),
                Phone: `${form.code} ${form.phone.trim()}`,
                email,
                // The message is optional: it is only added to the mail when something was written
                ...(form.message.trim() ? { Message: form.message.trim() } : {}),
            })
            setSubmitted(true)
            setForm(INITIAL_FORM)
        } catch (error) {
            console.warn(error)
            setSendError(`Could not send. Please email ${ENQUIRY_EMAIL}`)
        } finally {
            setSubmitting(false)
        }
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
                data-lenis-prevent
                aria-modal="true"
                aria-labelledby="cd-heading"
            >
                <div className="cd-top">
                    <a
                        className="cd-profile"
                        href={`${import.meta.env.BASE_URL}UDS-Company-Profile.pdf`}
                        download="UDS-Company-Profile.pdf"
                        tabIndex={open ? 0 : -1}
                    >
                        <span>DOWNLOAD PROFILE</span>
                        <span className="cd-close__icon" aria-hidden="true">
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                <path d="M6 1.5v8M2.5 6.5L6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </span>
                    </a>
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
                            <span>LET&rsquo;S</span>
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
                            <form className="cd-form" onSubmit={handleSubmit} noValidate>
                                <div className={`cd__field${form.firstName ? ' cd-field--filled' : ''}${shown('firstName') ? ' cd-field--error' : ''}`}>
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
                                        aria-invalid={!!shown('firstName')}
                                        aria-describedby={shown('firstName') ? 'cd-first-name-error' : undefined}
                                    />
                                    <label htmlFor="cd-first-name">FIRST NAME*</label>
                                    {shown('firstName') && <span id="cd-first-name-error" className="cd-field__error">{shown('firstName')}</span>}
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
                                            <span className="cd-select-arrow" aria-hidden="true" />
                                        </button>
                                        <label htmlFor="cd-code">CODE*</label>
                                    </div>

                                    <div className={`cd__field${form.phone ? ' cd-field--filled' : ''}${shown('phone') ? ' cd-field--error' : ''}`}>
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
                                            aria-invalid={!!shown('phone')}
                                        aria-describedby={shown('phone') ? 'cd-phone-error' : undefined}
                                        />
                                        <label htmlFor="cd-phone">PHONE NUMBER*</label>
                                        {shown('phone') && <span id="cd-phone-error" className="cd-field__error">{shown('phone')}</span>}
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

                                <div className={`cd__field${form.email ? ' cd-field--filled' : ''}${shown('email') ? ' cd-field--error' : ''}`}>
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
                                        aria-invalid={!!shown('email')}
                                        aria-describedby={shown('email') ? 'cd-email-error' : undefined}
                                    />
                                    <label htmlFor="cd-email">EMAIL*</label>
                                    {shown('email') && <span id="cd-email-error" className="cd-field__error">{shown('email')}</span>}
                                </div>

                                <div className={`cd__field cd__field--area${form.message ? ' cd-field--filled' : ''}`}>
                                    <textarea
                                        id="cd-message"
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        placeholder=" "
                                        rows={3}
                                        maxLength={2000}
                                        tabIndex={open ? 0 : -1}
                                    />
                                    <label htmlFor="cd-message">MESSAGE</label>
                                </div>

                                <div className="cd-actions">
                                    {sendError && <p className="cd-actions__hint" role="alert">{sendError}</p>}
                                    {showErrors && hasErrors && (
                                        <p className="cd-actions__hint" role="alert">Complete all fields to continue</p>
                                    )}
                                    <button
                                        type="submit"
                                        className={`cd-submit${showErrors && hasErrors ? ' cd-submit--error' : ''}`}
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
