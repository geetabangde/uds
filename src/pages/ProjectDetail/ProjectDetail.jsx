import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'
import { getProjectDetail } from '../../data/projectDetails'
import useTouchImageMotion from '../../hooks/useTouchImageMotion'
import './ProjectDetail.css'

gsap.registerPlugin(ScrollTrigger)

/* The property name stays pinned on the left; on the right the About text and the photos scroll past */
function PinnedGallery({ project }) {
    const sectionRef = useRef(null)
    const panelRef = useRef(null)
    const titleRef = useRef(null)
    const longestWord = Math.max(...project.name.split(' ').map((word) => word.length))

    useEffect(() => {
        const mm = gsap.matchMedia()

        // iPads (upright too) and desktops: the name is pinned on the left; phones stack it
        mm.add('(min-width: 768px)', () => {
            const section = sectionRef.current
            const whole = { trigger: section, start: 'top top', end: 'bottom bottom' }

            ScrollTrigger.create({ ...whole, pin: panelRef.current, pinSpacing: false })
            gsap.to(titleRef.current, { color: '#000', ease: 'none', scrollTrigger: { ...whole, scrub: 2 } })

            section.querySelectorAll('.pd-split__frame img').forEach((img) => {
                gsap.fromTo(img,
                    { yPercent: -4 },
                    {
                        yPercent: 4,
                        ease: 'none',
                        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
                    }
                )
            })
        })

        return () => mm.revert()
    }, [])

    return (
        <section className="pd-split" ref={sectionRef}>
            <div className="pd-split__panel" ref={panelRef}>
                <h1 className="pd-split__title" ref={titleRef} style={{ '--longest': longestWord }}>{project.name}</h1>
                <p className="pd-split__sub">{project.eyebrow}</p>
            </div>

            <div className="pd-split__images">
                {project.description && (
                    <section className="pd-about" aria-labelledby="pd-about">
                        <h2 id="pd-about" className="pd-about__label">About this property</h2>
                        <p className="pd-about__text">{project.description}</p>
                    </section>
                )}
                {project.images.map((src, i) => (
                    <div className="pd-split__block" key={src}>
                        <div className="pd-split__frame">
                            <img src={src} alt={`${project.name} ${i + 1}`} loading="lazy" />
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default function ProjectDetail() {
    const { slug } = useParams()
    const project = getProjectDetail(slug)
    // A tall (portrait) first photo is shown whole instead of being cropped to the wide banner
    const [portraitCover, setPortraitCover] = useState(false)
    useTouchImageMotion('.pd-split__frame img', slug)

    if (!project) {
        return (
            <PageTransition>
                <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '85px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h1>PROJECT NOT FOUND</h1>
                        <Link to="/projects" style={{ marginTop: '20px', display: 'inline-block' }}>Back to Projects</Link>
                    </div>
                </div>
                <Footer />
            </PageTransition>
        )
    }

    return (
        <PageTransition noSlide>
            <main className="pd-page">
                <div className={`pd-cover${portraitCover ? ' pd-cover--portrait' : ''}`}>
                    <img
                        src={project.images[0]}
                        alt={project.name}
                        onLoad={(e) => setPortraitCover(e.currentTarget.naturalHeight > e.currentTarget.naturalWidth)}
                    />
                </div>

                <PinnedGallery project={project} />
            </main>
            <Footer />
        </PageTransition>
    )
}
