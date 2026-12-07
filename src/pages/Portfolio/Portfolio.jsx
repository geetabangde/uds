import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageTransition from '../../components/PageTransition/PageTransition'
import SectionReveal from '../../components/SectionReveal/SectionReveal'
import Footer from '../../components/Footer/Footer'
import { PORTFOLIO_IMGS } from '../../data/images'
import './Portfolio.css'

const FILTERS = ['All', 'Residential', 'Commercial', 'Interior', 'Urban', 'Landscape']

const PROJECTS = [
    { id: 1, title: 'Estepona Residential Complex', cat: 'Residential', year: '2024', location: 'Estepona, Spain', size: 'large' },
    { id: 2, title: 'Urban Hub Tower', cat: 'Commercial', year: '2024', location: 'Dubai, UAE', size: 'medium' },
    { id: 3, title: 'Nordic Penthouse', cat: 'Interior', year: '2023', location: 'Stockholm, Sweden', size: 'medium' },
    { id: 4, title: 'Riverfront Master Plan', cat: 'Urban', year: '2023', location: 'Warsaw, Poland', size: 'large' },
    { id: 5, title: 'The Grove Residences', cat: 'Residential', year: '2023', location: 'London, UK', size: 'medium' },
    { id: 6, title: 'Coastal Park', cat: 'Landscape', year: '2022', location: 'Lisbon, Portugal', size: 'medium' },
    { id: 7, title: 'Mayfair Townhouse', cat: 'Interior', year: '2022', location: 'London, UK', size: 'small' },
    { id: 8, title: 'Miami Waterfront Tower', cat: 'Commercial', year: '2022', location: 'Miami, USA', size: 'large' },
    { id: 9, title: 'Alpine Retreat', cat: 'Residential', year: '2021', location: 'Méribel, France', size: 'small' },
]

export default function Portfolio() {
    const [active, setActive] = useState('All')

    const filtered = active === 'All'
        ? PROJECTS
        : PROJECTS.filter(p => p.cat === active)

    return (
        <PageTransition>
            <section className="page-hero">
                <div className="container">
                    <span className="section-tag">Our Work</span>
                    <h1 className="page-hero__title">
                        Selected<br />
                        <span className="text-green">projects</span>
                    </h1>
                    <p className="page-hero__sub">
                        A curated selection of residential, commercial, urban, and landscape projects from across the globe.
                    </p>
                </div>
                <div className="page-hero__line" />
            </section>

            <section className="section">
                <div className="container">
                    {/* Filter tabs */}
                    <div className="portfolio-filters">
                        {FILTERS.map(f => (
                            <button
                                key={f}
                                className={`portfolio-filter ${active === f ? 'portfolio-filter--active' : ''}`}
                                onClick={() => setActive(f)}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    {/* Project grid */}
                    <div className="portfolio-grid">
                        {filtered.map((project, i) => (
                            <SectionReveal key={project.id} delay={i * 0.06} className={`portfolio-item portfolio-item--${project.size}`}>
                                <div className="portfolio-card">
                                    <img
                                        src={PORTFOLIO_IMGS[project.id]}
                                        alt={project.title}
                                        className="portfolio-card__img"
                                        loading="lazy"
                                    />
                                    <div className="portfolio-card__overlay">
                                        <div className="portfolio-card__info">
                                            <div>
                                                <span className="portfolio-card__cat">{project.cat} · {project.year}</span>
                                                <h3 className="portfolio-card__title">{project.title}</h3>
                                                <p className="portfolio-card__loc">{project.location}</p>
                                            </div>
                                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                                                <circle cx="20" cy="20" r="19.5" stroke="white" opacity="0.6" />
                                                <path d="M13 20h14M20 13l7 7-7 7" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </SectionReveal>
                        ))}
                    </div>

                    {filtered.length === 0 && (
                        <div className="portfolio-empty">
                            <p>No projects in this category yet.</p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </PageTransition>
    )
}
