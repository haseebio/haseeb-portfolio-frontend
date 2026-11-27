// src/pages/Products.jsx
import { useEffect, useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { products, PROMO_INSTAGRAM_URL } from '../data/products';
import { profile } from '../data/portfolio';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd } from '../hooks/useJsonLd';
import './Products.css';

const TITLE = 'My Products — Muhammad Haseeb Ur Rehman';
const DESCRIPTION = 'The software I built and run: localnodeops.com, truehomecalc.com, and MapLeadX.';

export default function Products() {
  const { hash } = useLocation();
  useSEO(TITLE, DESCRIPTION);

  // One graph, one entry per product, same names and taglines as the live sites.
  const schema = useMemo(() => {
    const author = {
      '@type': 'Person',
      name: profile.name,
      sameAs: [profile.siteUrl, profile.linkedin],
    };
    return {
      '@context': 'https://schema.org',
      '@graph': products.map((p) => ({
        '@type': p.schema.type,
        name: p.name,
        description: p.tagline,
        url: p.url,
        applicationCategory: p.schema.category,
        ...(p.schema.os ? { operatingSystem: p.schema.os } : {}),
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        author,
        sameAs: [p.url],
      })),
    };
  }, []);
  useJsonLd(schema, 'ld-json-products');

  // ScrollToTop runs first on navigation, so jump to the anchor afterwards.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
  }, [hash]);

  return (
    <>
      <header className="products-hero">
        <div className="wrap">
          <div className="eyebrow">Products</div>
          <h1>My Products</h1>
          <p className="lead">
            These are my own products, built to solve real problems I ran into. localnodeops.com and
            truehomecalc.com are live. MapLeadX is coming soon.
          </p>
          <p className="products-promo">
            <a href={PROMO_INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link-sweep">
              My tools and sites, on Instagram →
            </a>
          </p>
        </div>
      </header>

      {products.map((p) => (
        <section key={p.id} id={p.id} className="product-block">
          <div className="wrap product-block-inner">
            <h2>
              <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-sweep">
                {p.name}
              </a>
            </h2>
            <p className="product-tagline">{p.tagline}</p>

            <h3>What it does</h3>
            {p.what.map((t) => (
              <p key={t}>{t}</p>
            ))}

            <h3>How it works</h3>
            <ol>
              {p.steps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>

            <h3>Benefits</h3>
            <ul>
              {p.benefits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            <h3>Its role in the market</h3>
            {p.market.map((t) => (
              <p key={t}>{t}</p>
            ))}

            <h3>Key numbers</h3>
            <p>{p.numbersIntro}</p>
            <ul>
              {p.numbers.map((n) => (
                <li key={n.text}>
                  {n.text}
                  {n.est && <span className="product-est"> Estimated — not yet benchmarked</span>}
                </li>
              ))}
            </ul>

            {p.notes.length > 0 && (
              <>
                <h3>Good to know</h3>
                <ul>
                  {p.notes.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            )}

            <p className="product-status">
              <span className={`product-dot${p.live ? ' is-live' : ''}`} />
              Status: {p.status}
            </p>
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {p.cta}
            </a>
          </div>
        </section>
      ))}

      <section className="closing-cta">
        <div className="wrap closing-cta-inner">
          <h2>Got something you want built?</h2>
          <p>I'm open to freelance work and internships — reach out and let's talk about it.</p>
          <Link to="/contact" className="btn btn-primary">
            Get in touch →
          </Link>
          <div className="cta-trust-row">
            <span className="cta-trust-pill">📍 Lahore, Pakistan</span>
            <span className="cta-trust-pill">⚡ Usually replies within a day</span>
            <span className="cta-trust-pill">💼 Freelance & internships</span>
          </div>
          <p style={{ marginTop: 28 }}>
            <Link to="/" className="link-sweep">
              ← Back to the homepage
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}