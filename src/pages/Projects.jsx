// src/pages/Projects.jsx
import { useState } from 'react';
import ProjectShowcase from '../components/ProjectShowcase';
import CategoryTabs from '../components/CategoryTabs';
import { useSEO } from '../hooks/useSEO';
import { featuredProjects, otherProjects, pageMeta } from '../data/portfolio';
import './Projects.css';

// LocalNodeOps is a product, shown on /products and as the homepage card.
const workFeatured = featuredProjects.filter((project) => project.id !== 'localnodeops');
const allProjects = [...workFeatured, ...otherProjects];

export default function Projects() {
  useSEO(pageMeta.projects.title, pageMeta.projects.description);
  const [openId, setOpenId] = useState(null);
  const [tab, setTab] = useState('all');

  const toggleProject = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const changeTab = (key) => {
    setTab(key);
    setOpenId(null);
  };

  const renderCards = (list) =>
    list.map((project, i) => (
      <ProjectShowcase
        key={project.id}
        project={project}
        index={i}
        isOpen={openId === project.id}
        onToggle={() => toggleProject(project.id)}
      />
    ));

  const filtered = allProjects.filter((project) => project.category === tab);

  return (
    <>
      <header className="projects-hero">
        <div className="wrap">
          <div className="eyebrow">Work</div>
          <h1>Things I've built</h1>
          <p className="lead">
            Real projects, real backends — not mockups.
          </p>
        </div>
      </header>

      <section className="projects-tabs-section">
        <div className="wrap">
          <CategoryTabs active={tab} onChange={changeTab} idPrefix="projects" />
        </div>
      </section>

      <div role="tabpanel" id="projects-panel" aria-labelledby={`projects-tab-${tab}`}>
        {tab === 'all' ? (
          <>
            <section>
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Highlighted</div>
                  <h2>The ones I'd show first</h2>
                </div>
                {renderCards(workFeatured)}
              </div>
            </section>

            <section>
              <div className="wrap">
                <div className="section-head">
                  <div className="eyebrow">Also built</div>
                  <h2>Smaller, still real</h2>
                </div>
                {renderCards(otherProjects)}
              </div>
            </section>
          </>
        ) : (
          <section>
            <div className="wrap">{renderCards(filtered)}</div>
          </section>
        )}
      </div>
    </>
  );
}