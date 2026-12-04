// src/pages/Services.jsx
import { Link } from 'react-router-dom';
import { services, servicesIntro } from '../data/services';
import { useSEO } from '../hooks/useSEO';
import ServiceCard from '../components/ServiceCard';
import './Services.css';

const TITLE = 'Services — Web Development, AI Agents & Automation | Haseeb';
const DESCRIPTION =
  'Web apps, AI agents, chatbots, RAG assistants, SaaS, DevOps and e-commerce for small businesses, built by Haseeb Ur Rehman in Lahore, Pakistan.';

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