// src/pages/Services.jsx
import { Link } from 'react-router-dom';
import { services, servicesIntro } from '../data/services';
import { useSEO } from '../hooks/useSEO';
import { useReveal } from '../hooks/useReveal';
import './Services.css';

const TITLE = 'Services — Web Development, AI Agents & Automation | Haseeb';
const DESCRIPTION =
  'Web apps, AI agents, chatbots, RAG assistants, SaaS, DevOps and e-commerce for small businesses, built by Haseeb Ur Rehman in Lahore, Pakistan.';

function ServiceCard({ service: s, index }) {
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

export default function Services() {
  useSEO(TITLE, DESCRIPTION);

  return (
    <>
      <header className="services-hero">
        <div className="wrap">
          <div className="eyebrow">Services</div>
          <h1>Services</h1>
          <p className="lead">{servicesIntro}</p>
        </div>
      </header>

      <section>
        <div className="wrap">
          <div className="services-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="closing-cta">
        <div className="wrap closing-cta-inner">
          <h2>Not sure which one you need?</h2>
          <p>Tell me the job, I'll tell you the smallest thing that does it.</p>
          <Link to="/contact" className="btn btn-primary">
            Get in touch →
          </Link>
        </div>
      </section>
    </>
  );
}