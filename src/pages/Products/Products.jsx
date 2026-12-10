import { useState, useMemo, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { gsap } from 'gsap'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'

import { PORTFOLIO_PROJECTS } from '../../data/portfolioProjects'
import './Products.css'

const CATEGORIES = ['ALL', 'RESIDENTIAL', 'CORPORATE', 'HOSPITALITY', 'HOMES', 'MIXED USE']

export default function Products() {
    const [activeFilter, setActiveFilter] = useState('ALL')
    const [cols, setCols] = useState(4)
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
            gsap.fromTo('.yd-header__title, .yd-header__sub, .yd-filterbar',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }
            )
        }, headerRef)

        return () => ctx.revert()
    }, [])

    return (
        <PageTransition>
            <div className="yd-page">
                {/* Centred title, then a full-width filter bar with the column switch */}
                <div ref={headerRef}>
                    <section className="yd-header">
                        <div className="yd-container">
                            <h1 className="yd-header__title">PROJECTS</h1>
                            <p className="yd-header__sub">
                                {CATEGORIES.filter(cat => cat !== 'ALL' && categoryCounts[cat] > 0).join(' / ')}
                            </p>
                        </div>
                    </section>

                    <div className="yd-filterbar">
                        <div className="yd-container yd-filterbar__inner">
                            <div className="yd-filters" role="tablist">
                                {CATEGORIES.filter(cat => categoryCounts[cat] > 0).map(cat => {
                                    const isActive = activeFilter === cat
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
                                        </button>
                                    )
                                })}
                            </div>

                            <div className="yd-cols" role="group" aria-label="Pictures per row">
                                {[2, 4].map(n => (
                                    <button
                                        key={n}
                                        type="button"
                                        className={`yd-cols__btn${cols === n ? ' is-active' : ''}`}
                                        aria-pressed={cols === n}
                                        aria-label={`${n} pictures per row`}
                                        onClick={() => setCols(n)}
                                    >
                                        {n}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Equal-size grid; the switch above picks 2 or 4 pictures per row */}
                <section className="yd-masonry-section">
                    <div className="yd-container-fluid">
                        <motion.div layout className={`yd-masonry-grid${cols === 2 ? ' yd-masonry-grid--two' : ''}`}>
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
                                                        {project.category}{project.year && ` · ${project.year}`}
                                                    </span>
                                                    <h3 className="yd-meta__title">{project.title}</h3>
                                                    {project.area && <span className="yd-meta__area">{project.area}</span>}
                                                    {project.location && (
                                                        <div className="yd-meta__bottom">
                                                            <span className="yd-meta__loc">
                                                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                                                    <circle cx="12" cy="10" r="3" />
                                                                </svg>
                                                                {project.location}
                                                            </span>
                                                        </div>
                                                    )}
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

                <Footer />
            </div>
        </PageTransition>
    )
}
