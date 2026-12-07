import { Link } from 'react-router-dom'
import PageTransition from '../../components/PageTransition/PageTransition'
import SectionReveal from '../../components/SectionReveal/SectionReveal'
import Footer from '../../components/Footer/Footer'
import { BLOG_IMGS } from '../../data/images'
import './Blogs.css'

export const BLOG_POSTS = [
    {
        slug: 'designing-for-climate',
        title: 'Designing for Climate: Architecture in an Uncertain Future',
        excerpt: 'How passive design strategies, bioclimatic analysis, and material honesty are shaping the next generation of resilient buildings.',
        category: 'Sustainability',
        date: 'June 12, 2025',
        readTime: '2 min read',
    },
    {
        slug: 'the-new-urban-block',
        title: 'The New Urban Block: Density, Porosity, and Public Life',
        excerpt: 'Rethinking the city block as a device for social cohesion — how contemporary urbanism is blurring the line between public and private.',
        category: 'Urban Design',
        date: 'May 28, 2025',
        readTime: '1 min read',
    },
    {
        slug: 'material-honesty',
        title: 'Material Honesty: Why Exposed Structure is Having a Moment',
        excerpt: 'From exposed concrete to raw steel, the celebration of structural systems as aesthetic expression is more than a trend — it is a philosophy.',
        category: 'Architecture',
        date: 'May 5, 2025',
        readTime: '1 min read',
    },
    {
        slug: 'light-as-material',
        title: 'Light as Material: The Architecture of Luminosity',
        excerpt: "Natural light is the most powerful tool in any designer's kit. How we design for it — and with it — defines the quality of every space we inhabit.",
        category: 'Interior Design',
        date: 'April 17, 2025',
        readTime: '1 min read',
    },
    {
        slug: 'landscape-urbanism',
        title: 'Landscape Urbanism: When Green Infrastructure Becomes the City',
        excerpt: 'Parks, corridors, waterways, and rooftops — how landscape thinking is reshaping the very structure of contemporary cities.',
        category: 'Landscape',
        date: 'March 30, 2025',
        readTime: '1 min read',
    },
    {
        slug: 'heritage-future',
        title: 'Heritage and the Future: Designing with the Past',
        excerpt: 'Adaptive reuse is one of the most sustainable acts in architecture. How we approach existing buildings with respect and ambition.',
        category: 'Heritage',
        date: 'March 10, 2025',
        readTime: '1 min read',
    },
]

export default function Blogs() {
    const featured = BLOG_POSTS[0]
    const rest = BLOG_POSTS.slice(1)

    return (
        <PageTransition>
            <main className="blogs-page">
                <section className="blogs-hero">
                    <div className="container">
                        <span className="section-tag">Thinking & Writing</span>
                        <h1 className="blogs-hero__title">
                            Ideas that<br />
                            move design
                        </h1>
                        <p className="blogs-hero__sub">
                            Essays, perspectives, and stories from the UDS team on architecture, design, and the built world.
                        </p>
                    </div>
                </section>

                <section className="section">
                    <div className="container">
                        {/* Featured */}
                        <SectionReveal>
                            <Link to={`/blogs/${featured.slug}`} className="blog-featured">
                                <div className="blog-featured__img-wrap">
                                    <img
                                        src={BLOG_IMGS[featured.slug]}
                                        alt={featured.title}
                                        className="blog-featured__img"
                                        loading="eager"
                                    />
                                    <div className="blog-featured__img-overlay" />
                                </div>
                                <div className="blog-featured__content">
                                    <span className="blog-card__cat">{featured.category}</span>
                                    <h2 className="blog-featured__title">{featured.title}</h2>
                                    <p className="blog-featured__excerpt">{featured.excerpt}</p>
                                    <div className="blog-card__meta">
                                        <span>{featured.date}</span>
                                        <span className="blog-card__dot">·</span>
                                        <span>{featured.readTime}</span>
                                    </div>
                                </div>
                            </Link>
                        </SectionReveal>

                        {/* Grid */}
                        <div className="blogs-grid">
                            {rest.map((post, i) => (
                                <SectionReveal key={post.slug} delay={i * 0.08}>
                                    <Link to={`/blogs/${post.slug}`} className="blog-card">
                                        <div className="blog-card__img-wrap">
                                            <img
                                                src={BLOG_IMGS[post.slug]}
                                                alt={post.title}
                                                className="blog-card__img"
                                                loading="lazy"
                                            />
                                        </div>
                                        <div className="blog-card__content">
                                            <span className="blog-card__cat">{post.category}</span>
                                            <h3 className="blog-card__title">{post.title}</h3>
                                            <p className="blog-card__excerpt">{post.excerpt}</p>
                                            <div className="blog-card__meta">
                                                <span>{post.date}</span>
                                                <span className="blog-card__dot">·</span>
                                                <span>{post.readTime}</span>
                                            </div>
                                        </div>
                                        <div className="blog-card__line" />
                                    </Link>
                                </SectionReveal>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </PageTransition>
    )
}
