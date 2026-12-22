import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'
import aboutHeroImg from '../../assets/images/about-uds.jpg'
import aboutStudioImg from '../../assets/images/about-meeting.jpg'
import aboutCollectiveImg from '../../assets/images/about-collective.jpg'
import aboutMaterialsImg from '../../assets/images/about-materials.jpg'
import aboutProcessImg from '../../assets/images/about-process.jpg'
import aboutApproachImg from '../../assets/images/about-approach.jpg'
import useTouchImageMotion from '../../hooks/useTouchImageMotion'
import './About.css'

const STUDIO_STATS = [
    { label: 'Established', value: '2018' },
    { label: 'Partners', value: '04' },
    { label: 'Studios', detail: 'Mumbai & Indore', value: '02' },
    { label: 'Team strength', detail: 'Architects & interior designers', value: '30+' },
    { label: 'Projects completed & ongoing', value: '50+' },
    { label: 'Cumulative area designed', detail: 'Architecture', value: '10M+' },
    { label: 'Total interior sq. area', detail: 'Interior', value: '15M+' },
    { label: 'Experience', value: '8+ yrs' },
]

// Name, designation and a short line for each partner (change the text here)
const PARTNERS = [
    { name: 'Krati Gorani', role: 'Partner', about: 'Brings a contemporary outlook to the studio, with an openness to experimentation and evolving design methods.' },
    { name: 'Samarth Agrawal', role: 'Partner', about: 'Part of the studio’s younger generation of architects, open to new ideas and changing client expectations.' },
    { name: 'Aishwarya Neema', role: 'Partner', about: 'Brings fresh thinking to the studio, with an openness to experimentation and to changing client expectations.' },
    { name: 'Kamal Mehta', role: 'Partner', about: 'Brings decades of architectural experience, particularly in navigating larger and more complex projects.' },
]

export default function About() {
    useTouchImageMotion('.about-hero__media img, .about-content__media img, .about-leadership__media img, .about-chapter__media img')

    return (
        <PageTransition noSlide>
            <main className="about-page">
                <header className="about-page__hero">
                    <div className="wrap about-hero__content">
                        <div className="about-hero__text">
                            <span className="small-label">About UDS</span>
                            <h1 className="about-hero__title">A multidisciplinary design studio</h1>
                            <p className="about-hero__subtitle">Architecture and interior design studio, established in 2018 and based in Mumbai &amp; Indore.</p>
                            <a className="about-download" href="/UDS-Company-Profile.pdf" download="UDS-Company-Profile.pdf">
                                <span>Download profile</span>
                                <span className="about-download__icon" aria-hidden="true">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                        <path d="M6 1.5v8M2.5 6.5L6 10l3.5-3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                            </a>
                        </div>
                        <figure className="about-hero__media">
                            <img
                                src={aboutHeroImg}
                                width="800"
                                height="1000"
                                alt="UDS team reviewing architectural drawings and a tablet on a studio table"
                            />
                        </figure>
                    </div>
                </header>

                <section className="about-stats-new" aria-labelledby="about-glance">
                    <div className="wrap">
                        <div className="about-stats-new__layout">
                            <h2 id="about-glance">Studio at a glance</h2>
                            <dl className="about-stats-list">
                                {STUDIO_STATS.map(({ label, detail, value }) => (
                                    <div className="about-stats-list__row" key={label}>
                                        <dt>
                                            {label}
                                            {detail && <span>{detail}</span>}
                                        </dt>
                                        <dd>{value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>
                </section>

                <section className="about-content-section" aria-labelledby="about-studio">
                    <div className="wrap">
                        <div className="about-content__grid">
                            <div className="about-content__side">
                                <h2 id="about-studio" className="about-content__title">The studio</h2>
                                <figure className="about-content__media">
                                    <img
                                        src={aboutStudioImg}
                                        width="406"
                                        height="564"
                                        loading="lazy"
                                        alt="A team gathered around a table covered in plans and sticky notes, working on a project together"
                                    />
                                </figure>
                            </div>
                            <div className="about-page__copy">
                                <p className="about-content__intro">Established in 2018, UDS Architects LLP (Unscrambled Design Studio) is a multidisciplinary architecture and interior design studio headquartered in Mumbai, with a second office in Indore. The studio works across residential, commercial, corporate, hospitality, healthcare and restoration projects, bringing together design expertise, technical knowledge and a structured approach to project delivery.</p>
                                <p className="about-content__body">Every project begins with an understanding of the client’s requirements, the site’s context and the people who will use the space. This informs an approach that balances design, functionality, materiality and long-term performance.</p>
                                <p className="about-content__body">Each UDS project develops its own character, shaped by purpose and context. Attention to detail, clear communication and a commitment to quality remain consistent throughout.</p>
                                <p className="about-content__body">Led by four partners and supported by a multidisciplinary team, UDS combines contemporary design thinking with extensive architectural experience. Its work is guided by collaboration, careful planning and the belief that good design should remain relevant and functional well beyond completion.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="about-leadership" aria-labelledby="about-leadership">
                    <div className="wrap">
                        <div className="about-leadership__intro">
                            <div className="about-leadership__text">
                                <div className="about-content__heading">
                                    <span className="small-label">Our Leadership</span>
                                    <h2 id="about-leadership">A collective approach</h2>
                                </div>
                                <div className="about-page__copy">
                                    <p className="about-content__intro">UDS is led by four partners: Krati Gorani, Samarth Agrawal, Aishwarya Neema and Kamal Mehta. Together, they bring a balance of contemporary perspectives, new ideas and established architectural expertise.</p>
                                    <p className="about-content__body">Krati, Samarth and Aishwarya represent a younger generation of architects with an openness to experimentation, evolving design methods and changing client expectations. Their approach is complemented by Kamal Mehta’s decades of experience, particularly in navigating larger and more complex architectural projects.</p>
                                    <p className="about-content__body">The partners remain closely involved in the studio’s work, contributing their individual strengths to design development, planning, client relationships and project delivery.</p>
                                </div>
                            </div>
                            <figure className="about-leadership__media">
                                <img
                                    src={aboutCollectiveImg}
                                    width="394"
                                    height="614"
                                    loading="lazy"
                                    alt="Hands of the design team pointing at floor plans, pens and material samples on a table"
                                />
                            </figure>
                        </div>
                        <ol className="leadership-grid">
                            {PARTNERS.map(({ name, role, about }, index) => (
                                <li className="leadership-card" key={name}>
                                    <span className="leadership-card__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                                    <h3>{name}</h3>
                                    <span className="leadership-card__role">{role}</span>
                                    <p className="leadership-card__about">{about}</p>
                                </li>
                            ))}
                        </ol>

                        {/* A bracket joins the four partners, with "UDS" and a short line under it */}
                        <div className="leadership-union">
                            <div className="leadership-union__bracket" aria-hidden="true" />
                            <h3 className="leadership-union__name">UDS</h3>
                            <p className="leadership-union__text">Four partners, closely involved in the studio’s work, bringing together contemporary perspectives, new ideas and established architectural expertise.</p>
                        </div>
                    </div>
                </section>

                <div className="about-page__practice">
                    <div className="wrap">
                        <section className="about-content__chapter about-content__chapter--media" aria-labelledby="about-philosophy">
                            <figure className="about-chapter__media">
                                <img
                                    src={aboutMaterialsImg}
                                    width="400"
                                    height="568"
                                    loading="lazy"
                                    alt="Hands choosing stone and material samples on top of a floor plan"
                                />
                            </figure>
                            <div className="about-chapter__text">
                            <span className="small-label">UDS Design Philosophy</span>
                            <h2 id="about-philosophy">Designed for people and purpose</h2>
                            <div className="about-page__copy">
                                <p>At UDS, design is guided by the belief that a space should respond to the people who use it and the purpose it serves. Every project begins with its own requirements, opportunities and constraints. The studio explores solutions that reflect the client’s aspirations while remaining sensitive to context, function and everyday use.</p>
                                <p>Material selection, spatial planning, proportion and detailing are considered with equal care. The studio places particular emphasis on longevity, creating architecture and interiors that can stay in use without frequent changes or unnecessary maintenance.</p>
                                <p>This thinking extends to furniture, furnishings and finishes, where durability, comfort and lasting relevance are as important as visual appeal.</p>
                                <p>The objective is to create spaces that feel personal and natural to their users, while remaining practical, adaptable and relevant over time.</p>
                            </div>
                            </div>
                        </section>

                        <section className="about-content__chapter about-content__chapter--media about-content__chapter--media-right" aria-labelledby="about-process">
                            <div className="about-chapter__text">
                            <span className="small-label">How we work</span>
                            <h2 id="about-process">From brief to completion</h2>
                            <div className="about-page__copy">
                                <p>UDS follows a collaborative approach that brings together design, technical planning and project coordination. The process begins with understanding the client’s brief, expectations and site requirements. Research, planning and design development follow, with ideas evaluated for functionality, aesthetic direction and practical feasibility.</p>
                                <p>Clients remain involved throughout the process, with direct access to the partners and regular communication at important stages. The studio’s involvement extends to detailed drawings, material selection, consultant coordination, necessary approvals and site supervision through to completion. Defined responsibilities, internal systems and project tracking support coordination between teams and help keep work on schedule and up to standard.</p>
                                <p>For UDS, a successful project is shaped as much by the process of creating it as by the finished space.</p>
                            </div>
                            </div>
                            <figure className="about-chapter__media">
                                <img
                                    src={aboutProcessImg}
                                    width="401"
                                    height="536"
                                    loading="lazy"
                                    alt="A designer pointing at a wall of layouts and mood boards while three colleagues watch"
                                />
                            </figure>
                        </section>

                        <section className="about-content__chapter about-content__chapter--media" aria-labelledby="about-approach">
                            <figure className="about-chapter__media">
                                <img
                                    src={aboutApproachImg}
                                    width="402"
                                    height="542"
                                    loading="lazy"
                                    alt="Top view of a team working around a table with laptops, plans and material samples"
                                />
                            </figure>
                            <div className="about-chapter__text">
                            <span className="small-label">The UDS approach</span>
                            <h2 id="about-approach">New ideas, established expertise</h2>
                            <div className="about-page__copy">
                                <p>UDS brings together the curiosity and fresh thinking of a younger design team with the experience required to manage projects of different scales and complexities. Its multidisciplinary structure allows architecture and interiors to be developed collaboratively, with a shared understanding of the project’s larger objectives and finer details.</p>
                                <p>Direct involvement from the partners, attention to client requirements and a structured approach to execution are central to how the studio operates. This allows UDS to explore new ideas while meeting the practical responsibilities of design and delivery.</p>
                                <p>The studio’s focus remains on creating work that is purposeful, well-resolved and built to last.</p>
                            </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </PageTransition>
    )
}
