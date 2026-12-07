import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'
import './Careers.css'

gsap.registerPlugin(ScrollTrigger)

/* ══════════════════════════════════════
   CAREERS HERO
══════════════════════════════════════ */
function CareersHero() {
    const heroRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(heroRef.current?.querySelectorAll('.careers-hero__content > *') ?? [],
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out', delay: 0.2 }
            )
        }, heroRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="careers-hero" ref={heroRef}>
            <div className="wrap careers-hero__content">
                <span className="small-label">JOIN OUR TEAM</span>
                <h1 className="careers-hero__title">BUILD YOUR CAREER WITH US</h1>
                <p className="careers-hero__subtitle">
                    We're always looking for talented individuals who share our passion for exceptional design and architecture.
                </p>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   SECTION 1: WHY JOIN US
══════════════════════════════════════ */
const WHY_JOIN_POINTS = [
    {
        title: 'CREATIVE FREEDOM',
        description: 'Work on diverse, innovative projects that push the boundaries of design and architecture.',
        icon: '🎨'
    },
    {
        title: 'GROWTH OPPORTUNITIES',
        description: 'Continuous learning, mentorship programs, and clear career progression paths.',
        icon: '📈'
    },
    {
        title: 'COLLABORATIVE CULTURE',
        description: 'Join a team of passionate professionals who value collaboration and creativity.',
        icon: '🤝'
    },
    {
        title: 'GLOBAL PROJECTS',
        description: 'Work on international projects across Europe, Asia, and the Middle East.',
        icon: '🌍'
    },
    {
        title: 'WORK-LIFE BALANCE',
        description: 'Flexible working hours, remote options, and a supportive work environment.',
        icon: '⚖️'
    },
    {
        title: 'COMPETITIVE BENEFITS',
        description: 'Attractive salary packages, health benefits, and performance bonuses.',
        icon: '💼'
    }
]

function WhyJoinSection() {
    const sectionRef = useRef(null)
    const cardsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (!card) return
                gsap.fromTo(card,
                    { opacity: 0, y: 50 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
                        delay: (i % 3) * 0.1,
                        scrollTrigger: { trigger: card, start: 'top 85%' }
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="why-join" ref={sectionRef}>
            <div className="wrap">
                <div className="why-join__head">
                    <span className="small-label">WHY UDS ARCHITECTS</span>
                    <h2 className="why-join__title">WHY JOIN OUR TEAM</h2>
                </div>

                <div className="why-join__grid">
                    {WHY_JOIN_POINTS.map((point, i) => (
                        <div key={i} className="why-join-card" ref={el => { cardsRef.current[i] = el }}>
                            <div className="why-join-card__icon">{point.icon}</div>
                            <h3 className="why-join-card__title">{point.title}</h3>
                            <p className="why-join-card__desc">{point.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

/* ══════════════════════════════════════
   SECTION 2: OPEN POSITIONS
══════════════════════════════════════ */
const OPEN_POSITIONS = [
    {
        title: 'Senior Architect',
        location: 'Warsaw, Poland',
        type: 'Full-Time',
        department: 'Architecture',
        description: 'We are seeking an experienced architect to lead complex residential and commercial projects.',
    },
    {
        title: 'Interior Designer',
        location: 'Dubai, UAE',
        type: 'Full-Time',
        department: 'Interior Design',
        description: 'Join our interior design team to create stunning spaces for luxury residential projects.',
    },
    {
        title: 'Project Manager',
        location: 'London, UK',
        type: 'Full-Time',
        department: 'Project Management',
        description: 'Manage multiple high-profile projects from concept to completion.',
    },
    {
        title: '3D Visualization Artist',
        location: 'Remote',
        type: 'Contract',
        department: 'Visualization',
        description: 'Create photorealistic renderings and animations for architectural projects.',
    },
    {
        title: 'Junior Architect',
        location: 'Barcelona, Spain',
        type: 'Full-Time',
        department: 'Architecture',
        description: 'Start your career with hands-on experience in diverse architectural projects.',
    },
    {
        title: 'Landscape Architect',
        location: 'Stockholm, Sweden',
        type: 'Full-Time',
        department: 'Landscape',
        description: 'Design innovative outdoor spaces that complement our architectural vision.',
    }
]

function OpenPositionsSection() {
    const sectionRef = useRef(null)
    const positionsRef = useRef([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            positionsRef.current.forEach((position, i) => {
                if (!position) return
                gsap.fromTo(position,
                    { opacity: 0, x: -30 },
                    {
                        opacity: 1, x: 0, duration: 0.7, ease: 'power3.out',
                        delay: i * 0.08,
                        scrollTrigger: { trigger: position, start: 'top 88%' }
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className="open-positions" ref={sectionRef}>
            <div className="wrap">
                <div className="open-positions__head">
                    <span className="small-label">CURRENT OPENINGS</span>
                    <h2 className="open-positions__title">OPEN POSITIONS</h2>
                    <p className="open-positions__subtitle">
                        Explore our current job openings and find your perfect role
                    </p>
                </div>

                <div className="open-positions__list">
                    {OPEN_POSITIONS.map((position, i) => (
                        <div key={i} className="position-card" ref={el => { positionsRef.current[i] = el }}>
                            <div className="position-card__main">
                                <div className="position-card__left">
                                    <h3 className="position-card__title">{position.title}</h3>
                                    <p className="position-card__desc">{position.description}</p>
                                </div>
                                <div className="position-card__right">
                                    <div className="position-card__meta">
                                        <span className="position-card__location">
                                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                <path d="M7 1.5c-2.2 0-4 1.8-4 4 0 3.3 4 7.5 4 7.5s4-4.2 4-7.5c0-2.2-1.8-4-4-4zm0 5.5c-.8 0-1.5-.7-1.5-1.5S6.2 4 7 4s1.5.7 1.5 1.5S7.8 7 7 7z" fill="currentColor" />
                                            </svg>
                                            {position.location}
                                        </span>
                                        <span className="position-card__type">{position.type}</span>
                                        <span className="position-card__dept">{position.department}</span>
                                    </div>
                                    <Link to="/contact" className="position-card__btn">
                                        APPLY NOW
                                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                            <path d="M2 7h10M8 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </Link>
                                </div>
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
export default function Careers() {
    return (
        <PageTransition>
            <CareersHero />
            <WhyJoinSection />
            <OpenPositionsSection />
            <Footer />
        </PageTransition>
    )
}
