import { useState, useMemo, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import PageTransition from '../../components/PageTransition/PageTransition'
import MarqueeText from '../../components/MarqueeText/MarqueeText'
import Footer from '../../components/Footer/Footer'

import { PORTFOLIO_PROJECTS } from '../../data/portfolioProjects'
import './Products.css'

const CATEGORIES = ['ALL', 'RESIDENTIAL', 'CORPORATE', 'HOSPITALITY', 'HOMES', 'MIXED USE']

export default function Products() {
    const [activeFilter, setActiveFilter] = useState('ALL')
    const headerRef = useRef(null)

    // Filter projects based on category
    const filteredProjects = useMemo(() => {
        if (activeFilter === 'ALL') return PORTFOLIO_PROJECTS
        return PORTFOLIO_PROJECTS.filter(p => p.category === activeFilter)
    }, [activeFilter])

    // Calculate count per category
    const categoryCounts = useMemo(() => {
        const counts = { ALL: PORTFOLIO_PROJECTS.length }
        CATEGORIES.forEach(cat => {
            if (cat !== 'ALL') {
                counts[cat] = PORTFOLIO_PROJECTS.filter(p => p.category === cat).length
            }
        })
        return counts
    }, [])

    // Animate header elements on mount
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.yd-header__title, .yd-header__sub, .yd-filters',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
            )
        }, headerRef)

        return () => ctx.revert()
    }, [])

    return (
        <PageTransition>
            <div className="yd-page">
                {/* Top Section / Header */}
                <section className="yd-header" ref={headerRef}>
                    <div className="yd-container">
                        <div className="yd-header__topline">
                            <span className="yd-tag">PORTFOLIO</span>
                            <span className="yd-count-badge">[{filteredProjects.length} WORKS]</span>
                        </div>
                        <h1 className="yd-header__title">
                            PROJECTS
                        </h1>
                        <p className="yd-header__sub">
                            A curated archive of architectural landmarks, residential spaces, and progressive interior environments.
                        </p>

                        {/* Yodezeen-Style Category Filter Bar with Animated Pill */}
                        <div className="yd-filters" role="tablist">
                            {CATEGORIES.map(cat => {
                                const isActive = activeFilter === cat
                                const count = categoryCounts[cat] || 0
                                return (
                                    <button
                                        key={cat}
                                        role="tab"
                                        aria-selected={isActive}
                                        className={`yd-filter-btn ${isActive ? 'is-active' : ''}`}
                                        onClick={() => setActiveFilter(cat)}
                                    >
                                        {isActive && (
                                            <motion.span
                                                layoutId="activeFilterPill"
                                                className="yd-filter-btn__pill"
                                                transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                                            />
                                        )}
                                        <span className="yd-filter-btn__label">{cat}</span>
                                        <span className="yd-filter-btn__count">({count})</span>
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Yodezeen Multi-Column Dynamic Masonry Grid with Smooth AnimatePresence */}
                <section className="yd-masonry-section">
                    <div className="yd-container-fluid">
                        <motion.div layout className="yd-masonry-grid">
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project, index) => (
                                    <motion.article
                                        layout
                                        key={project.slug}
                                        className="yd-masonry__item"
                                        initial={{ opacity: 0, y: 35, scale: 0.94 }}
                                        animate={{
                                            opacity: 1,
                                            y: 0,
                                            scale: 1,
                                            transition: {
                                                duration: 0.5,
                                                delay: Math.min(index * 0.035, 0.3),
                                                ease: [0.16, 1, 0.3, 1]
                                            }
                                        }}
                                        exit={{
                                            opacity: 0,
                                            scale: 0.92,
                                            transition: { duration: 0.22, ease: 'easeIn' }
                                        }}
                                    >
                                        <Link
                                            to={`/projects/${project.slug}`}
                                            className="yd-masonry__card"
                                            aria-label={`View ${project.title}`}
                                        >
                                            {/* Image Container with Natural Height */}
                                            <div className="yd-masonry__media">
                                                {project.tag && (
                                                    <span className="yd-badge">{project.tag}</span>
                                                )}
                                                <img
                                                    src={project.img}
                                                    alt={project.title}
                                                    className="yd-masonry__img"
                                                    loading="lazy"
                                                />
                                            </div>

                                            {/* Luxury Hover Overlay */}
                                            <div className="yd-masonry__overlay">
                                                <div className="yd-masonry__meta">
                                                    <span className="yd-meta__cat">
                                                        <span className="yd-meta__dot" />
                                                        {project.category}{project.year && ` · ${project.year}`}
                                                    </span>
                                                    <h3 className="yd-meta__title">{project.title}</h3>
                                                    <div className="yd-meta__bottom">
                                                        {project.location && <span className="yd-meta__loc">
                                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                                                <circle cx="12" cy="10" r="3" />
                                                            </svg>
                                                            {project.location}
                                                        </span>}
                                                        <span className="yd-meta__arrow">
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                <line x1="7" y1="17" x2="17" y2="7" />
                                                                <polyline points="7 7 17 7 17 17" />
                                                            </svg>
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.article>
                                ))}
                            </AnimatePresence>
                        </motion.div>

                        {filteredProjects.length === 0 && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="yd-empty"
                            >
                                <p>No projects found in this category.</p>
                            </motion.div>
                        )}
                    </div>
                </section>

                {/* Bottom Marquee & CTA */}
                <div className="yd-bottom-section">
                    <MarqueeText text="Architecture • Interior Design • Master Planning • Sustainable Living • Iconic Spaces •" speed={38} />
                    
                    <div className="yd-cta-wrap">
                        <div className="yd-container">
                            <div className="yd-cta-box">
                                <span className="yd-tag">COLLABORATE WITH US</span>
                                <h2 className="yd-cta-title">HAVE A VISION FOR YOUR NEXT SPACE?</h2>
                                <p className="yd-cta-sub">
                                    Our multidisciplinary architectural studio delivers turnkey projects with uncompromising craftsmanship.
                                </p>
                                <Link to="/contact" className="yd-cta-btn">
                                    <span>START A CONVERSATION</span>
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                        <polyline points="12 5 19 12 12 19" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        </PageTransition>
    )
}
