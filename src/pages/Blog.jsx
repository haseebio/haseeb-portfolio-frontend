// src/pages/Blog.jsx
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blog';
import { profile } from '../data/portfolio';
import { useSEO } from '../hooks/useSEO';
import './Blog.css';

// The three main posts shown first; everything else goes in the list below.
const startSlugs = ['how-i-build-software', 'web-development-process', 'hire-a-web-developer-in-pakistan'];
const startHere = startSlugs.map((s) => blogPosts.find((p) => p.slug === s)).filter(Boolean);
const moreGuides = blogPosts.filter((p) => !startSlugs.includes(p.slug));

export default function Blog() {
  useSEO(
    `Writing — ${profile.name}`,
    'Guides and case studies on web development, AI agents and automation, from real projects by Haseeb Ur Rehman, a full stack developer in Lahore, Pakistan.'
  );

  return (
    <>
      <header className="blog-hero">
        <div className="wrap">
          <div className="eyebrow">Writing</div>
          <h1>Notes from actually building things</h1>
          <p className="lead">
            Guides and case studies from real projects — what broke, what the hard part actually was,
            not the highlight-reel version.
          </p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <h2 className="blog-section-title">Start here</h2>
          <div className="start-grid">
            {startHere.map((post) => (
              <Link to={`/blog/${post.slug}`} className="start-card" key={post.slug}>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <span className="read-article">
                  Read article <span className="read-article-arrow">→</span>
                </span>
              </Link>
            ))}
          </div>

          <h2 className="blog-section-title more">More guides</h2>
          <div className="guide-list">
            {moreGuides.map((post) => (
              <Link to={`/blog/${post.slug}`} className="guide-row" key={post.slug}>
                <div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                </div>
                <span className="read-article-arrow">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}