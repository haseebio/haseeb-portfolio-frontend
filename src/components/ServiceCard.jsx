// src/components/ServiceCard.jsx
// One card, used on /services and on the homepage. Data lives only in src/data/services.js.
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import '../pages/Services.css';

export default function ServiceCard({ service: s, index }) {
  const ref = useReveal();
  return (
    <article
      className="service-card reveal hover-lift"
      ref={ref}
      style={{ transitionDelay: `${(index % 3) * 80}ms` }}
    >
      <span className="service-num">{String(index + 1).padStart(2, '0')}</span>
      <h3>{s.name}</h3>
      <p>{s.desc}</p>

      <div className="service-proof">
        {s.proof ? (
          <>
            <span className="service-proof-note">{s.proof.note}</span>
            <span className="service-proof-links">
              {s.proof.links.map((l) => (
                <Link key={l.to + l.label} to={l.to} className="link-sweep">
                  {l.label}
                </Link>
              ))}
            </span>
          </>
        ) : (
          <span className="service-proof-note">Build service. No proof project yet.</span>
        )}
      </div>

      <Link to="/contact" className="service-cta">
        Talk to me about this →
      </Link>
    </article>
  );
}