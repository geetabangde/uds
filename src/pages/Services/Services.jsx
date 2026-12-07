import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'

// Images
import img1 from '../../assets/images/VIEWS/5541-11-AR-3D-Cam-1 day.jpg'
import img2 from '../../assets/images/VIEWS/INTERIOR VIEW/FORMAL LIVING ROOM.JPG'
import img3 from '../../assets/images/VIEWS/5541-11-AR-3D-DAY S-15.jpg'
import img4 from '../../assets/images/VIEWS/INTERIOR VIEW/DINNING.JPG'
import img5 from '../../assets/images/VIEWS/AMINETY FLOOR/cam 1.jpg'
import img6 from '../../assets/images/VIEWS/5541-11-AR-Cam- DAY FRNT.jpg'

import './Services.css'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
    {
        slug: 'architecture',
        title: 'ARCHITECTURE',
        image: img1,
    },
    {
        slug: 'interior-design',
        title: 'INTERIOR DESIGN',
        image: img2,
    },
    {
        slug: 'urban-planning',
        title: 'URBAN PLANNING',
        image: img3,
    },
    {
        slug: 'landscape-design',
        title: 'LANDSCAPE DESIGN',
        image: img4,
    },
    {
        slug: 'sustainability',
        title: 'SUSTAINABILITY',
        image: img5,
    },
    {
        slug: 'renovation',
        title: 'RENOVATION & HERITAGE',
        image: img6,
    },
]

/* ══════════════════════════════════════
   SERVICES HERO
══════════════════════════════════════ */
function ServicesHero() {
    const heroRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(heroRef.current?.querySelectorAll('.services-hero__anim') ?? [],
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', delay: 0.2 }
            )
        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="services-hero" ref={heroRef}>
            <div className="wrap">
                <span className="small-label services-hero__anim">WHAT WE OFFER</span>
                <h1 className="services-hero__title services-hero__anim">DESIGN SERVICES</h1>
                <p className="services-hero__subtitle services-hero__anim">
                    A full-spectrum practice covering every dimension of the built environment.
                </p>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   ALL SERVICES SECTION
══════════════════════════════════════ */
function AllServicesSection() {
    const sectionRef = useRef(null)
    const cardsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.fromTo(sectionRef.current?.querySelector('.all-services__header'),
                { opacity: 0, y: 40 },
                {
                    opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
                }
            )

            // Cards animation
            cardsRef.current.forEach((el, i) => {
                if (!el) return
                gsap.fromTo(el,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                        delay: i * 0.1,
                        scrollTrigger: { trigger: el, start: 'top 85%' }
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="all-services" ref={sectionRef}>
            <div className="wrap">
                <h2 className="all-services__header">ALL SERVICES</h2>

                <div className="services-grid">
                    {SERVICES.map((service, i) => (
                        <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            className="service-card"
                            ref={el => { cardsRef.current[i] = el }}
                        >
                            <div className="service-card__image">
                                <img src={service.image} alt={service.title} loading="lazy" />
                                <div className="service-card__overlay" />
                            </div>
                            <div className="service-card__content">
                                <h3 className="service-card__title">{service.title}</h3>
                                <span className="service-card__link">
                                    LEARN MORE
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   PROCESS SECTION
══════════════════════════════════════ */
function ProcessSection() {
    const sectionRef = useRef(null)
    const headerRef = useRef(null)
    const stepsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animation
            gsap.fromTo(headerRef.current?.querySelectorAll('.process-header__anim') ?? [],
                { opacity: 0, y: 30 },
                {
                    opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out',
                    scrollTrigger: { trigger: headerRef.current, start: 'top 75%' }
                }
            )

            // Steps animation
            stepsRef.current.forEach((el, i) => {
                if (!el) return
                gsap.fromTo(el,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
                        delay: i * 0.1,
                        scrollTrigger: { trigger: el, start: 'top 85%' }
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const processSteps = [
        { step: '01', title: 'DISCOVERY', desc: 'We listen deeply, understanding your goals, site, and context before a single line is drawn.' },
        { step: '02', title: 'CONCEPT', desc: 'Bold ideas explored. We present multiple directions and collaboratively define the design vision.' },
        { step: '03', title: 'DEVELOPMENT', desc: 'Refining the design through technical development, material selection, and coordination.' },
        { step: '04', title: 'DELIVERY', desc: 'On-site supervision and meticulous quality control through construction to handover.' },
    ]

    return (
        <section className="services-process" ref={sectionRef}>
            <div className="wrap">
                <div className="process-header" ref={headerRef}>
                    <span className="small-label process-header__anim">HOW WE WORK</span>
                    <h2 className="process-header__title process-header__anim">OUR PROCESS</h2>
                </div>

                <div className="process-steps">
                    {processSteps.map((item, i) => (
                        <div
                            key={item.step}
                            className="process-step"
                            ref={el => { stepsRef.current[i] = el }}
                        >
                            <span className="process-step__num">{item.step}</span>
                            <h3 className="process-step__title">{item.title}</h3>
                            <p className="process-step__desc">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   CTA SECTION
══════════════════════════════════════ */
function CTASection() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(sectionRef.current?.querySelectorAll('.cta__anim') ?? [],
                { opacity: 0, y: 40 },
                {
                    opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out',
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="services-cta" ref={sectionRef}>
            <div className="wrap">
                <div className="cta-content">
                    <h2 className="cta__title cta__anim">
                        LET'S TALK<br />
                        <span className="text-green">ABOUT YOUR PROJECT!</span>
                    </h2>
                    <Link to="/contact" className="cta__button cta__anim">
                        SEND REQUEST
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════ */
export default function Services() {
    return (
        <PageTransition>
            <ServicesHero />
            <AllServicesSection />
            <ProcessSection />
            <CTASection />
            <Footer />
        </PageTransition>
    )
}
