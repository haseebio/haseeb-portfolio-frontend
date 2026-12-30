// src/components/CapabilityMap.jsx
import { useState } from 'react';
import { capabilities, categories } from '../data/portfolio';
import { coreStack, skillProof } from '../data/skillProof';
import { useReveal } from '../hooks/useReveal';
import CategoryTabs from './CategoryTabs';
import './CapabilityMap.css';

function proofLine(name) {
  const proof = skillProof[name];
  if (!proof) return '';
  if (proof.note) return proof.note;
  return `${proof.label || 'Used in'} ${proof.projects.join(', ')}`;
}

function SkillRow({ tag }) {
  const name = typeof tag === 'string' ? tag : tag.name;
  const note = typeof tag === 'string' ? undefined : tag.note;
  return (
    <li className="skill-row" title={note}>
      <strong className="skill-name">{name}</strong>
      <span className="skill-proof">{proofLine(name)}</span>
    </li>
  );
}

function CategoryCard({ category, index, wide }) {
  const ref = useReveal();
  const groups = capabilities.filter((cap) => cap.category === category.key);
  const count = groups.reduce((n, cap) => n + cap.tags.length, 0);

  return (
    <article
      className={`skill-card reveal${wide ? ' is-wide' : ''}`}
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <header className="skill-card-head">
        <h3>{category.label}</h3>
        <span className="skill-count">{count} skills</span>
      </header>
      {groups.map((cap) => (
        <div className="skill-group" key={cap.key}>
          <h4>
            <span aria-hidden="true">{cap.icon}</span> {cap.title}
          </h4>
          <p>{cap.desc}</p>
          <ul className="skill-list">
            {cap.tags.map((tag) => (
              <SkillRow key={typeof tag === 'string' ? tag : tag.name} tag={tag} />
            ))}
          </ul>
        </div>
      ))}
    </article>
  );
}

export default function CapabilityMap() {
  const [tab, setTab] = useState('all');
  const shown = categories.filter((c) => c.key !== 'all' && (tab === 'all' || tab === c.key));

  return (
    <>
      <div className="core-stack">
        <div className="eyebrow">Core stack</div>
        <ul className="core-stack-list">
          {coreStack.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>

      <CategoryTabs active={tab} onChange={setTab} idPrefix="skills" />

      <div
        className={`skill-cards${tab === 'all' ? '' : ' is-single'}`}
        role="tabpanel"
        id="skills-panel"
        aria-labelledby={`skills-tab-${tab}`}
        key={tab}
      >
        {shown.map((category, i) => (
          <CategoryCard key={category.key} category={category} index={i} wide={tab !== 'all'} />
        ))}
      </div>
    </>
  );
}