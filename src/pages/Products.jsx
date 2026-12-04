// src/pages/Products.jsx
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { products, PROMO_INSTAGRAM_URL } from '../data/products';
import { profile } from '../data/portfolio';
import { InstagramIcon } from '../components/Icons';
import { useSEO } from '../hooks/useSEO';
import { useJsonLd } from '../hooks/useJsonLd';
import ProductShowcase from '../components/ProductShowcase';
import './Products.css';

const TITLE = 'My Products — Muhammad Haseeb Ur Rehman';
const DESCRIPTION = 'The software I built and run: localnodeops.com, truehomecalc.com, and MapLeadX.';

export default function Products() {
  const { hash } = useLocation();
  const [openId, setOpenId] = useState(() => (hash ? hash.slice(1) : null));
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

  // A link like /products#truehomecalc opens that card. ScrollToTop runs first, so scroll afterwards.
  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    setOpenId(id);
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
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
          <div className="showcase-links products-hero-cta">
            <a
              className="btn btn-primary"
              href={PROMO_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon aria-hidden="true" />
              View on Instagram
            </a>
          </div>
        </div>
      </header>

      <section>
        <div className="wrap">
          {products.map((p, i) => (
            <ProductShowcase
              key={p.id}
              product={p}
              index={i}
              isOpen={openId === p.id}
              onToggle={() => setOpenId((cur) => (cur === p.id ? null : p.id))}
            />
          ))}
        </div>
      </section>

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