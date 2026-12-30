// src/components/CapabilityMap.jsx
import { useState } from 'react';
import { capabilities } from '../data/portfolio';
import CategoryTabs from './CategoryTabs';
import { useReveal } from '../hooks/useReveal';
import './CapabilityMap.css';

function CapabilityCard({ cap, index }) {
  const ref = useReveal();
  return (
    <div
      className="cap-card reveal hover-lift"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <span className="cap-icon">{cap.icon}</span>
      <h3>{cap.title}</h3>
      <p>{cap.desc}</p>
      <div className="cap-tags">
        {cap.tags.map((tag) => {
          const name = typeof tag === 'string' ? tag : tag.name;
          const note = typeof tag === 'string' ? undefined : tag.note;
          return (
            <span className="cap-tag" key={name} title={note}>
              {name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

export default function CapabilityMap() {
  const [tab, setTab] = useState('all');
  const visible = tab === 'all' ? capabilities : capabilities.filter((cap) => cap.category === tab);

  return (
    <>
      <CategoryTabs active={tab} onChange={setTab} idPrefix="skills" />
      <div className="cap-grid" role="tabpanel" id="skills-panel" aria-labelledby={`skills-tab-${tab}`} key={tab}>
        {visible.map((cap, i) => (
          <CapabilityCard key={cap.key} cap={cap} index={i} />
        ))}
      </div>
    </>
  );
}