// src/components/ExpertSection.jsx
// "What I do best": exactly three items. Used on the homepage and at the top of /skills.
import { Link } from 'react-router-dom';
import { expertItems } from '../data/services';
import { useReveal } from '../hooks/useReveal';
import './ExpertSection.css';

function ExpertCard({ item, index }) {
  const ref = useReveal();
  return (
    <article
      className="expert-card reveal hover-lift"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <span className="expert-num">{String(index + 1).padStart(2, '0')}</span>
      <h3>{item.title}</h3>
      <p>{item.line}</p>
      <div className="expert-proof">
        <span>{item.proofLabel}:</span>
        {item.links.map((l) => (
          <Link key={l.to} to={l.to} className="link-sweep">
            {l.label}
          </Link>
        ))}
      </div>
    </article>
  );
}

export default function ExpertSection() {
  return (
    <section>
      <div className="wrap">
        <div className="section-head">
          <div className="eyebrow">Expert</div>
          <h2>What I do best.</h2>
        </div>
        <div className="expert-grid">
          {expertItems.map((item, i) => (
            <ExpertCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}