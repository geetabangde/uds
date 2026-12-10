import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'
import { ENQUIRY_EMAIL, sendMail } from '../../utils/sendMail'

import './Contact.css'

gsap.registerPlugin(ScrollTrigger)

/* ══════════════════════════════════════
   CONTACT HERO
══════════════════════════════════════ */
function ContactHero() {
    const heroRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(heroRef.current?.querySelectorAll('.contact-hero__anim') ?? [],
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
            )
        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="contact-hero" ref={heroRef}>
            <div className="wrap">
                <span className="small-label contact-hero__anim">GET IN TOUCH</span>
                <h1 className="contact-hero__title contact-hero__anim">LET'S START A CONVERSATION</h1>
                <p className="contact-hero__subtitle contact-hero__anim">
                    Have a project in mind? We'd love to hear about it. Fill out the form and our team will get back to you within 24 hours.
                </p>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   CONTACT FORM + IMAGE SECTION
══════════════════════════════════════ */
function ContactFormSection() {
    const sectionRef = useRef(null)
    const formRef = useRef(null)
    const imgRef = useRef(null)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [sent, setSent] = useState(false)
    const [sendError, setSendError] = useState('')

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Form animation
            gsap.fromTo(formRef.current?.querySelectorAll('.form-anim') ?? [],
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
                    scrollTrigger: { trigger: formRef.current, start: 'top 75%' }
                }
            )

            // Image parallax
            gsap.fromTo(imgRef.current?.querySelector('img'),
                { yPercent: -10 },
                {
                    yPercent: 10,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: imgRef.current,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                    }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSendError('')

        try {
            await sendMail(`Website enquiry: ${formData.subject}`, {
                Name: formData.name,
                email: formData.email,
                Phone: formData.phone,
                Message: formData.message,
            })
            setSent(true)
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
        } catch (error) {
            console.warn(error)
            setSendError(`Your message could not be sent. Please email us at ${ENQUIRY_EMAIL}.`)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <section className="contact-form-section" ref={sectionRef}>
            <div className="wrap">
                <div className="contact-form-grid">
                    {/* Form */}
                    <div className="contact-form-wrap" ref={formRef}>
                        <div className="contact-form-header form-anim">
                            <h2 className="contact-form__title">SEND US A MESSAGE</h2>
                            <p className="contact-form__subtitle">Fill in the details and we'll reach out to you soon.</p>
                        </div>

                        {sent ? (
                            <div className="contact-form__thanks" role="status">
                                <h3>Thank you for reaching out.</h3>
                                <p>We&apos;ve received your message and our team will connect with you shortly.</p>
                                <button type="button" className="contact-form__submit" onClick={() => setSent(false)}>
                                    SEND ANOTHER
                                </button>
                            </div>
                        ) : (
                            <form className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group form-anim">
                                    <label htmlFor="name">YOUR NAME *</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        placeholder="Rahul Sharma"
                                    />
                                </div>

                                <div className="form-group form-anim">
                                    <label htmlFor="email">EMAIL ADDRESS *</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="careers@udsarch.com"
                                    />
                                </div>

                                <div className="form-group form-anim">
                                    <label htmlFor="phone">PHONE NUMBER</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+91 00000 00000"
                                    />
                                </div>

                                <div className="form-group form-anim">
                                    <label htmlFor="subject">SUBJECT *</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                        placeholder="Project Inquiry"
                                    />
                                </div>

                                <div className="form-group form-group--full form-anim">
                                    <label htmlFor="message">YOUR MESSAGE *</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows="6"
                                        placeholder="Tell us about your project..."
                                    ></textarea>
                                </div>

                                {sendError && <p className="contact-form__error" role="alert">{sendError}</p>}

                                <button
                                    type="submit"
                                    className="contact-form__submit form-anim"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'SENDING...' : 'SEND MESSAGE'}
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                        <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Map */}
                    <div className="contact-image" ref={imgRef}>
                        <div className="contact-image__wrap">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117763.67380911762!2d75.78663189914441!3d22.723911677353982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fcad1b410ddb%3A0x96ec4da356240f4!2sIndore%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen="" 
                                loading="lazy" 
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Indore Office Location"
                            ></iframe>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   CONTACT INFO SECTION
══════════════════════════════════════ */
function ContactInfoSection() {
    const sectionRef = useRef(null)
    const cardsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((el, i) => {
                if (!el) return
                gsap.fromTo(el,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
                        delay: i * 0.15,
                        scrollTrigger: { trigger: el, start: 'top 85%' }
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const contactInfo = [
        {
            title: 'EMAIL US',
            details: [{ text: 'careers@udsarch.com', href: 'mailto:careers@udsarch.com' }],
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        {
            title: 'CALL US',
            details: [{ text: '+91 89626 18553', href: 'tel:+918962618553' }],
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        },
        {
            title: 'VISIT US',
            details: [
                'Mumbai: Unit No. 1507B, 15th Floor, One Lodha Place, Senapati Bapat Marg, Lower Parel, Mumbai, MH - 400013',
                'Indore: South Tukoganj, Indore',
            ],
            icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            )
        }
    ]

    return (
        <section className="contact-info-section" ref={sectionRef}>
            <div className="wrap">
                <h2 className="contact-info__heading">DIRECT CONTACT</h2>
                <div className="contact-info-list">
                    {contactInfo.map((info, i) => (
                        <div key={i} className="contact-info-row" ref={el => { cardsRef.current[i] = el }}>
                            <div className="contact-info-row__left">
                                <div className="contact-info-row__icon">{info.icon}</div>
                                <h3 className="contact-info-row__title">{info.title}</h3>
                            </div>
                            <div className="contact-info-row__center">
                                {info.details.map((detail, j) => (
                                    <p key={j}>
                                        {detail.href ? <a href={detail.href}>{detail.text}</a> : detail}
                                    </p>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
export default function Contact() {
    return (
        <PageTransition>
            <ContactHero />
            <ContactFormSection />
            <ContactInfoSection />
            <Footer />
        </PageTransition>
    )
}
