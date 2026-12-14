import { useEffect, useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'
import { getProjectDetail } from '../../data/projectDetails'
import './ProjectDetail.css'

gsap.registerPlugin(ScrollTrigger)

/* Title stays pinned on the left while the photos scroll past on the right */
function PinnedGallery({ project }) {
    const sectionRef = useRef(null)
    const panelRef = useRef(null)
    const titleRef = useRef(null)
    const longestWord = Math.max(...project.name.split(' ').map((word) => word.length))

    useEffect(() => {
        const mm = gsap.matchMedia()

        mm.add('(min-width: 1025px)', () => {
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
                <h2 className="pd-split__title" ref={titleRef} style={{ '--longest': longestWord }}>{project.name}</h2>
                <p className="pd-split__sub">{project.eyebrow}</p>
            </div>

            <div className="pd-split__images">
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

                <div className="pd-wrap">
                    <header className="pd-head">
                        <div>
                            <span className="pd-head__eyebrow">{project.eyebrow}</span>
                            <h1 className="pd-head__title">{project.name}</h1>
                        </div>
                        <span className="pd-head__pill">{project.category}</span>
                    </header>

                    {project.description && (
                        <section className="pd-intro" aria-labelledby="pd-about">
                            <h2 id="pd-about" className="pd-intro__label">About this property</h2>
                            <p className="pd-intro__text">{project.description}</p>
                        </section>
                    )}
                </div>

                <PinnedGallery project={project} />
            </main>
            <Footer />
        </PageTransition>
    )
}
