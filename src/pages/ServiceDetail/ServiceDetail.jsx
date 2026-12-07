import { useParams, Link } from 'react-router-dom'
import PageTransition from '../../components/PageTransition/PageTransition'
import SectionReveal from '../../components/SectionReveal/SectionReveal'
import Footer from '../../components/Footer/Footer'
import { SERVICE_IMGS } from '../../data/images'
import './ServiceDetail.css'

const SERVICE_DATA = {
    architecture: {
        title: 'Architecture',
        tagline: 'Buildings that define skylines and lives',
        desc: `Our architectural practice is built on the belief that every building has the potential to be transformative. We work at all scales — from intimate private residences to landmark civic institutions — bringing the same rigour and creativity to each.`,
        points: [
            'Concept design and feasibility',
            'Planning and building regulations',
            'Technical design and documentation',
            'Contractor procurement',
            'Construction supervision',
            'Post-occupancy evaluation',
        ],
        related: ['interior-design', 'sustainability', 'landscape'],
    },
    'interior-design': {
        title: 'Interior Design',
        tagline: 'Spaces that feel both elevated and personal',
        desc: `Interior design at UDS is an extension of architecture — never decorative, always deliberate. We select every element with purpose: light, material, furniture, art, and the space in between.`,
        points: [
            'Space planning',
            'Material and finish selection',
            'Bespoke furniture and joinery',
            'Lighting design',
            'Art and object curation',
            'Contractor coordination',
        ],
        related: ['architecture', 'renovation'],
    },
    'urban-planning': {
        title: 'Urban Planning',
        tagline: 'Cities shaped for human flourishing',
        desc: `Urban planning requires systems thinking at human scale. Our planners work across scales — from neighbourhood frameworks to city-wide strategies — always centred on inclusivity, sustainability, and quality of life.`,
        points: [
            'Master planning',
            'Mixed-use district design',
            'Public realm strategy',
            'Transport integration',
            'Community engagement',
            'Planning policy advice',
        ],
        related: ['landscape', 'sustainability'],
    },
    landscape: {
        title: 'Landscape Design',
        tagline: 'Nature woven into the fabric of the city',
        desc: `Our landscape architects create outdoor environments that are ecologically rich, seasonally dynamic, and deeply enjoyable. From private gardens to large urban parks, we connect people with the natural world.`,
        points: [
            'Landscape masterplans',
            'Private garden design',
            'Roof gardens and terraces',
            'Waterfront and coastal design',
            'Planting design',
            'Hard and soft landscaping',
        ],
        related: ['urban-planning', 'sustainability'],
    },
    sustainability: {
        title: 'Sustainability Consulting',
        tagline: 'Environmental responsibility, integrated from day one',
        desc: `Sustainability is not a checkbox — it is embedded in everything we do. Our consulting team works alongside architects and clients to deliver buildings and plans that perform well, waste less, and contribute positively to their ecosystems.`,
        points: [
            'LEED and BREEAM certification',
            'Passive house design',
            'Energy modelling',
            'Carbon footprint analysis',
            'Circular economy strategies',
            'Net-zero roadmaps',
        ],
        related: ['architecture', 'urban-planning'],
    },
    renovation: {
        title: 'Renovation & Heritage',
        tagline: 'History honoured, futures unlocked',
        desc: `We approach existing buildings with deep respect — for their history, their craft, and their context. Our renovation work ranges from sensitive heritage restoration to bold adaptive reuse projects that give old buildings entirely new lives.`,
        points: [
            'Heritage assessments',
            'Conservation design',
            'Adaptive reuse studies',
            'Extension and infill',
            'Listed building consents',
            'Phased renovation strategy',
        ],
        related: ['architecture', 'interior-design'],
    },
}

export default function ServiceDetail() {
    const { slug } = useParams()
    const service = SERVICE_DATA[slug]

    if (!service) {
        return (
            <PageTransition>
                <div className="container" style={{ paddingTop: 200, paddingBottom: 200, textAlign: 'center' }}>
                    <h1 style={{ color: 'var(--clr-white)' }}>Service not found</h1>
                    <Link to="/services" className="btn-primary" style={{ marginTop: 32, display: 'inline-flex' }}>
                        Back to Services
                    </Link>
                </div>
                <Footer />
            </PageTransition>
        )
    }

    return (
        <PageTransition>
            <section className="sd-page-hero">
                <div className="sd-page-hero__bg">
                    <img
                        src={SERVICE_IMGS[slug] || SERVICE_IMGS.architecture}
                        alt={service.title}
                        className="sd-page-hero__img"
                        loading="eager"
                        aria-hidden="true"
                    />
                    <div className="sd-page-hero__overlay" />
                </div>
                <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                    <div className="sd-breadcrumb">
                        <Link to="/services">Services</Link>
                        <span>/</span>
                        <span>{service.title}</span>
                    </div>
                    <h1 className="page-hero__title">{service.title}</h1>
                    <p className="sd-tagline text-green">{service.tagline}</p>
                </div>
                <div className="page-hero__line" />
            </section>

            <section className="section">
                <div className="container">
                    <div className="sd-body">
                        <SectionReveal className="sd-desc">
                            <p>{service.desc}</p>
                        </SectionReveal>

                        <SectionReveal delay={0.15} className="sd-scope">
                            <h2 className="sd-scope__title">Scope of Work</h2>
                            <ul className="sd-scope__list">
                                {service.points.map(point => (
                                    <li key={point}>
                                        <span className="sd-scope__dot" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </SectionReveal>
                    </div>
                </div>
            </section>

            {/* Related Services */}
            <section className="section sd-related">
                <div className="container">
                    <SectionReveal>
                        <span className="section-tag">Explore More</span>
                        <h2 className="section-title">Related services</h2>
                    </SectionReveal>
                    <div className="sd-related__grid">
                        {service.related.map(rel => (
                            <SectionReveal key={rel}>
                                <Link to={`/services/${rel}`} className="sd-related__card">
                                    <span className="sd-related__title">{SERVICE_DATA[rel]?.title}</span>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <div className="sd-related__line" />
                                </Link>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="home-cta" style={{ padding: '100px 0' }}>
                <div className="container">
                    <SectionReveal>
                        <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto' }}>
                            <h2 style={{ fontSize: 'clamp(32px,4vw,56px)', color: 'var(--clr-white)', fontWeight: 700, letterSpacing: '-0.03em', marginBottom: 20 }}>
                                Ready to work together?
                            </h2>
                            <Link to="/contact" className="btn-primary">
                                <span>Get in Touch</span>
                            </Link>
                        </div>
                    </SectionReveal>
                </div>
            </section>

            <Footer />
        </PageTransition>
    )
}
