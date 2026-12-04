// src/components/ProductShowcase.jsx
// Same card as the Work page (ProjectShowcase): click to expand, click again to close.
// Both views stay in the DOM and are toggled with `hidden`, so the full text is always in the page source.
import { useReveal } from '../hooks/useReveal';
import './ProjectShowcase.css';

export default function ProductShowcase({ product: p, index = 0, isOpen, onToggle }) {
  const revealRef = useReveal();
  const reversed = index % 2 === 1;
  const allTags = [...p.tags, p.live ? 'Live' : 'Coming soon'];
  const previewJson = JSON.stringify(p.preview, null, 2);
  const stop = (e) => e.stopPropagation();

  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggle();
    }
  };

  const visitButton = (
    <a className="btn btn-primary" href={p.url} target="_blank" rel="noopener noreferrer" onClick={stop}>
      {p.cta}
    </a>
  );

  return (
    <article
      id={p.id}
      className={`showcase reveal hover-lift${reversed ? ' showcase-reversed' : ''}`}
      ref={revealRef}
      style={{ transitionDelay: `${Math.min(index, 4) * 90}ms` }}
      onClick={onToggle}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={isOpen}
      aria-label={`${isOpen ? 'Hide' : 'Show'} details for ${p.name}`}
    >
      <div className="showcase-top" hidden={isOpen}>
        <div className="showcase-preview">
          <div className="showcase-preview-toolbar">
            <span className="showcase-preview-dot" />
            <span className="showcase-preview-dot" />
            <span className="showcase-preview-dot" />
            <span className="showcase-preview-label">{p.url.replace(/^https?:\/\//, '')}</span>
          </div>
          <pre className="showcase-preview-code">{previewJson}</pre>
        </div>

        <div className="showcase-content">
          <div className="tag-row">
            {allTags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <h2>{p.name}</h2>
          <p className="showcase-tagline">{p.tagline}</p>

          <span className="showcase-hint">
            How this works
            <span className="chevron-inline" aria-hidden="true">⌄</span>
          </span>

          <div className="showcase-links">{visitButton}</div>
        </div>
      </div>

      <div className="showcase-detail" hidden={!isOpen}>
        <div className="showcase-detail-head">
          <h2>{p.name}</h2>
          <span className="showcase-close-hint">Click anywhere to close ✕</span>
        </div>

        <div className="showcase-banner">
          <div className="showcase-banner-toolbar">
            <span className="showcase-banner-dot" />
            <span className="showcase-banner-dot" />
            <span className="showcase-banner-dot" />
            <span className="showcase-banner-label">{p.id}.json</span>
          </div>
          <pre className="showcase-banner-code">{previewJson}</pre>
        </div>

        <p className="showcase-tagline product-tagline-open">{p.tagline}</p>

        <div className="showcase-description product-description">
          <div className="showcase-description-block">
            <h3 className="showcase-description-label">What it does</h3>
            {p.what.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>

          <div className="showcase-description-block">
            <h3 className="showcase-description-label">How it works</h3>
            <ol>
              {p.steps.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>

          <div className="showcase-description-block">
            <h3 className="showcase-description-label">Benefits</h3>
            <ul>
              {p.benefits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>

          <div className="showcase-description-block">
            <h3 className="showcase-description-label">Its role in the market</h3>
            {p.market.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>

          <div className="showcase-description-block">
            <h3 className="showcase-description-label">Key numbers</h3>
            <p>{p.numbersIntro}</p>
            <ul>
              {p.numbers.map((n) => (
                <li key={n.text}>
                  {n.text}
                  {n.est && <span className="product-est"> Estimated — not yet benchmarked</span>}
                </li>
              ))}
            </ul>
          </div>

          {p.notes.length > 0 && (
            <div className="showcase-description-block">
              <h3 className="showcase-description-label">Good to know</h3>
              <ul>
                {p.notes.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          )}

          <p className="product-status">
            <span className={`product-dot${p.live ? ' is-live' : ''}`} />
            Status: {p.status}
          </p>
        </div>

        <div className="showcase-links">{visitButton}</div>
      </div>
    </article>
  );
}