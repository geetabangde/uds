import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageTransition from '../../components/PageTransition/PageTransition'
import Footer from '../../components/Footer/Footer'
import { BLOG_ARTICLES } from '../../data/blogArticles'
import { BLOG_IMGS } from '../../data/images'
import { BLOG_POSTS } from '../Blogs/Blogs'
import './BlogDetail.css'

export default function BlogDetail() {
    const { slug } = useParams()
    const [copyMessage, setCopyMessage] = useState('')
    const post = BLOG_POSTS.find(item => item.slug === slug)

    if (!post) {
        return (
            <PageTransition>
                <main className="bd-missing wrap">
                    <h1>Article not found</h1>
                    <Link className="bd-link" to="/blogs">Back to Blogs <span aria-hidden="true">↗</span></Link>
                </main>
                <Footer />
            </PageTransition>
        )
    }

    const sections = BLOG_ARTICLES[slug]
    const related = BLOG_POSTS.filter(item => item.slug !== slug).slice(0, 3)

    async function copyArticleLink() {
        const url = new URL(window.location.href)
        url.hash = ''

        try {
            await navigator.clipboard.writeText(url.href)
            setCopyMessage('Link copied.')
        } catch {
            setCopyMessage('Copy the link from your browser’s address bar.')
        }
    }

    return (
        <PageTransition>
            <main className="bd-page">
                <article aria-labelledby="bd-title">
                    <header className="wrap bd-header">
                        <nav aria-label="Breadcrumb" className="bd-breadcrumb">
                            <Link to="/">Home</Link>
                            <span aria-hidden="true">/</span>
                            <Link to="/blogs">Blogs</Link>
                            <span aria-hidden="true">/</span>
                            <span aria-current="page">{post.category}</span>
                        </nav>

                        <div className="bd-hero">
                            <div className="bd-hero__copy">
                                <h1 id="bd-title">{post.title}</h1>
                                <p className="bd-hero__intro">{post.excerpt}</p>
                                <div className="bd-meta">
                                    <span>UDS Editorial</span>
                                    <span>{post.date}</span>
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                            <img className="bd-cover" src={BLOG_IMGS[slug]} alt="" fetchPriority="high" />
                        </div>
                    </header>

                    <div className="wrap bd-body">
                        <aside className="bd-sidebar">
                            <nav aria-labelledby="bd-contents">
                                <h2 id="bd-contents">In this article</h2>
                                <ol>
                                    {sections.map(({ title }, index) => (
                                        <li key={title}><a href={`#section-${index + 1}`}>{title}</a></li>
                                    ))}
                                </ol>
                            </nav>
                            <button className="bd-copy" type="button" onClick={copyArticleLink}>Copy article link</button>
                            <p className="bd-copy-status" role="status">{copyMessage}</p>
                        </aside>

                        <div className="bd-content">
                            {sections.map(({ title, paragraphs, quote }, index) => (
                                <section id={`section-${index + 1}`} key={title}>
                                    <h2>{title}</h2>
                                    {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                                    {quote && <blockquote>{quote}</blockquote>}
                                </section>
                            ))}
                        </div>
                    </div>
                </article>

                <section className="bd-related" aria-labelledby="bd-related-title">
                    <div className="wrap">
                        <div className="bd-related__head">
                            <h2 id="bd-related-title">More from the blogs</h2>
                            <Link className="bd-link" to="/blogs">View all articles <span aria-hidden="true">↗</span></Link>
                        </div>
                        <div className="bd-related__grid">
                            {related.map(item => (
                                <Link key={item.slug} className="bd-card" to={`/blogs/${item.slug}`}>
                                    <img src={BLOG_IMGS[item.slug]} alt="" loading="lazy" />
                                    <div className="bd-card__copy">
                                        <p>{item.category}</p>
                                        <h3>{item.title}</h3>
                                        <span aria-hidden="true">↗</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </PageTransition>
    )
}
