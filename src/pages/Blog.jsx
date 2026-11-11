// src/pages/Blog.jsx
import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blog';
import { profile } from '../data/portfolio';
import { useSEO } from '../hooks/useSEO';
import PostCover from '../components/PostCover';
import './Blog.css';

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
          <div className="post-grid">
            {blogPosts.map((post) => (
              <Link to={`/blog/${post.slug}`} className="post-card" key={post.slug}>
                <div className="post-card-cover">
                  <PostCover label={post.tags[0]} />
                </div>
                <div className="post-card-body">
                  <div className="eyebrow post-card-eyebrow">Article</div>
                  <div className="post-meta">
                    <span>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <span className="read-article">
                    Read article <span className="read-article-arrow">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}