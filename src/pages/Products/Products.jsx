import { useState, useMemo, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'

import { PORTFOLIO_PROJECTS } from '../../data/portfolioProjects'
import './Products.css'

const CATEGORIES = ['ALL', 'RESIDENTIAL', 'HOMES', 'HOSPITALITY', 'COMMERCIAL', 'INFRASTRUCTURE']

// How many grid rows each tile shape covers (see .yd-masonry-grid in Products.css).
// 2 rows = landscape 3:2, 3 = square, 4 = portrait 3:4, 5 = tall portrait 3:5.
const TILE_ROWS = { square: 3, tall: 4, xtall: 5 }

const EASE = [0.16, 1, 0.3, 1]

// The first cards load right away (no empty beige boxes on a phone); the rest load as you scroll
const EAGER_CARDS = 8

// The picture inside a card. It starts a little zoomed in and settles to its size
// when the card scrolls into view (the "hidden" / "shown" variants come from the
// card's reveal wrapper), and it drifts slowly against the scroll (parallax).
// The <img> is taller than the frame so the drift never shows an edge.
function ProjectMedia({ src, alt, tag, reduce, delay, eager }) {
    const frameRef = useRef(null)
    const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] })
    const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

    return (
        <div className="yd-masonry__media" ref={frameRef}>
            {tag && <span className="yd-badge">{tag}</span>}
            <div className="yd-masonry__zoom">
                <motion.img
                    src={src}
                    alt={alt}
                    className="yd-masonry__img"
                    loading={eager ? 'eager' : 'lazy'}
                    decoding="async"
                    style={reduce ? undefined : { y }}
                    variants={{
                        hidden: { scale: 1.3 },
                        shown: { scale: 1, transition: { duration: 1.5, delay, ease: EASE } },
                    }}
                />
            </div>
        </div>
    )
}

export default function Products() {
    const reduceMotion = useReducedMotion()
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
            gsap.fromTo('.yd-filterbar',
                { opacity: 0, y: 30 },
                { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
            )
        }, headerRef)

        return () => ctx.revert()
    }, [])

    return (
        <PageTransition>
            <div className="yd-page">
                {/* Full-width filter bar with the column switch (the page title is kept for screen readers only) */}
                <div ref={headerRef}>
                    <h1 className="sr-only">Projects</h1>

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

                {/* Masonry: landscape and tall pictures packed tightly; the switch above picks 2 or 4 pictures per row */}
                <section className="yd-masonry-section">
                    <div className="yd-container-fluid">
                        <motion.div layout className={`yd-masonry-grid${cols === 2 ? ' yd-masonry-grid--two' : ''}`}>
                            <AnimatePresence mode="popLayout">
                                {filteredProjects.map((project, index) => (
                                    <motion.article
                                        layout
                                        key={project.slug}
                                        className="yd-masonry__item"
                                        style={{ gridRow: `span ${TILE_ROWS[project.tile] ?? 2}` }}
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
                                            {/* The outer wrapper only watches for the card scrolling into view (it is never
                                                clipped, so the browser can see it); the inner one is uncovered from the
                                                bottom up. */}
                                            <motion.div
                                                className="yd-masonry__reveal"
                                                initial={reduceMotion ? 'shown' : 'hidden'}
                                                whileInView="shown"
                                                viewport={{ once: true, amount: 0.1 }}
                                            >
                                              <motion.div
                                                className="yd-masonry__clip"
                                                variants={{
                                                    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
                                                    shown: {
                                                        clipPath: 'inset(0% 0% 0% 0%)',
                                                        transition: { duration: 1.1, delay: Math.min(index * 0.08, 0.4), ease: EASE },
                                                    },
                                                }}
                                              >
                                                {/* The picture fills its grid cell (landscape, or tall for large pictures) */}
                                                <ProjectMedia
                                                    src={project.img}
                                                    alt={project.title}
                                                    tag={project.tag}
                                                    reduce={reduceMotion}
                                                    delay={Math.min(index * 0.08, 0.4)}
                                                    eager={index < EAGER_CARDS}
                                                />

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
                                              </motion.div>
                                            </motion.div>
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
