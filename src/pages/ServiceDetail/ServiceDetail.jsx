import { useParams, Link } from 'react-router-dom'
import PageTransition from '../../components/PageTransition/PageTransition'
import SectionReveal from '../../components/SectionReveal/SectionReveal'
import Footer from '../../components/Footer/Footer'
import { SERVICES, PROCESS, getService } from '../../data/services'
import { PORTFOLIO_PROJECTS } from '../../data/portfolioProjects'
import useTouchImageMotion from '../../hooks/useTouchImageMotion'
import './ServiceDetail.css'

function Arrow() {
    return (
        <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
            <path d="M1 5h12M9 1.5L13 5l-4 3.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

export default function ServiceDetail() {
    const { slug } = useParams()
    const service = getService(slug)
    useTouchImageMotion('.sd-hero__media img, .sd-work__media img', slug)

    if (!service) {
        return (
            <PageTransition>
                <div className="sd-missing">
                    <h1>Service not found</h1>
                    <Link to="/" className="sd-pill">
                        <span>Back to Home</span>
                        <span className="sd-pill__icon"><Arrow /></span>
                    </Link>
                </div>
                <Footer />
            </PageTransition>
        )
    }

    const projects = service.projects
        .map((projectSlug) => PORTFOLIO_PROJECTS.find((project) => project.slug === projectSlug))
        .filter(Boolean)
    const otherServices = SERVICES.filter((other) => other.slug !== service.slug)

    return (
        <PageTransition noSlide>
            <main className="sd-page">
                <header className="sd-hero">
                    <div className="wrap">
                        <nav className="sd-crumbs" aria-label="Breadcrumb">
                            <Link to="/">Home</Link>
                            <span aria-hidden="true">/</span>
                            <span>Services</span>
                            <span aria-hidden="true">/</span>
                            <span aria-current="page">{service.title}</span>
                        </nav>

                        <div className="sd-hero__grid">
                            <div className="sd-hero__heading">
                                <span className="small-label">Service {service.num}</span>
                                <h1 className="sd-hero__title">{service.title}</h1>
                            </div>
                            <p className="sd-hero__lead">{service.lead}</p>
                        </div>

                        <figure className="sd-hero__media">
                            <img src={service.img} alt={service.imgAlt} loading="eager" />
                        </figure>
                    </div>
                </header>

                <section className="sd-scope" aria-labelledby="sd-scope-title">
                    <div className="wrap sd-scope__grid">
                        <SectionReveal className="sd-scope__text">
                            <span className="small-label">Our approach</span>
                            <h2 id="sd-scope-title">{service.sectorsTitle}</h2>
                            {service.about.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </SectionReveal>

                        <SectionReveal delay={0.12}>
                            <ol className="sd-scope__list">
                                {service.sectors.map((sector, index) => (
                                    <li key={sector}>
                                        <span className="sd-scope__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                        <span className="sd-scope__name">{sector}</span>
                                    </li>
                                ))}
                            </ol>
                        </SectionReveal>
                    </div>
                </section>

                <section className="sd-process" aria-labelledby="sd-process-title">
                    <div className="wrap">
                        <SectionReveal className="sd-section-head">
                            <span className="small-label">How we work</span>
                            <h2 id="sd-process-title">From brief to completion</h2>
                        </SectionReveal>

                        <ol className="sd-process__steps">
                            {PROCESS.map((step, index) => (
                                <li key={step.title} className="sd-step">
                                    <span className="sd-step__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {projects.length > 0 && (
                    <section className="sd-work" aria-labelledby="sd-work-title">
                        <div className="wrap">
                            <SectionReveal className="sd-section-head sd-section-head--row">
                                <div>
                                    <span className="small-label">Selected projects</span>
                                    <h2 id="sd-work-title">Our work</h2>
                                </div>
                                <Link to="/projects" className="sd-link">
                                    <span>View all projects</span>
                                    <Arrow />
                                </Link>
                            </SectionReveal>

                            <div className="sd-work__grid">
                                {projects.map((project) => (
                                    <SectionReveal key={project.slug}>
                                        <Link to={`/projects/${project.slug}`} className="sd-work__card">
                                            <span className="sd-work__media">
                                                <img src={project.img} alt={project.title} loading="lazy" />
                                            </span>
                                            <span className="sd-work__meta">
                                                <span className="sd-work__cat">{project.category}</span>
                                                <span className="sd-work__name">{project.title}</span>
                                            </span>
                                        </Link>
                                    </SectionReveal>
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <section className="sd-more" aria-labelledby="sd-more-title">
                    <div className="wrap">
                        <SectionReveal className="sd-section-head">
                            <span className="small-label">Explore more</span>
                            <h2 id="sd-more-title">Other services</h2>
                        </SectionReveal>

                        <div className="sd-more__list">
                            {otherServices.map((other) => (
                                <Link key={other.slug} to={`/services/${other.slug}`} className="sd-more__row">
                                    <span className="sd-more__num">{other.num}</span>
                                    <span className="sd-more__name">{other.title}</span>
                                    <span className="sd-more__arrow"><Arrow /></span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="sd-cta">
                    <div className="wrap">
                        <SectionReveal className="sd-cta__inner">
                            <h2>Have a project in mind?</h2>
                            <p>Tell us about it and the studio will get back to you.</p>
                            <Link to="/contact" className="sd-pill">
                                <span>Get in touch</span>
                                <span className="sd-pill__icon"><Arrow /></span>
                            </Link>
                        </SectionReveal>
                    </div>
                </section>
            </main>
            <Footer />
        </PageTransition>
    )
}
