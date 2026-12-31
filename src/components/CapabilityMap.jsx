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

function SkillRow({ tag, hidden }) {
  const name = typeof tag === 'string' ? tag : tag.name;
  const note = typeof tag === 'string' ? undefined : tag.note;
  return (
    <li className="skill-row" title={note} hidden={hidden}>
      <strong className="skill-name">{name}</strong>
      <span className="skill-proof">{proofLine(name)}</span>
    </li>
  );
}

const COLLAPSED_LIMIT = 10;

function CategoryCard({ category, index, wide, collapsible }) {
  const ref = useReveal();
  const [expanded, setExpanded] = useState(false);
  const groups = capabilities.filter((cap) => cap.category === category.key);
  const count = groups.reduce((n, cap) => n + cap.tags.length, 0);
  const limited = collapsible && count > COLLAPSED_LIMIT && !expanded;
  const panelId = `skills-more-${category.key}`;
  let seen = 0;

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
      <div id={panelId}>
        {groups.map((cap) => {
          // Hidden rows stay in the page (hidden attribute), so no text is removed.
          const rows = cap.tags.map((tag) => {
            const hidden = limited && seen >= COLLAPSED_LIMIT;
            seen += 1;
            return { tag, hidden };
          });
          const groupHidden = rows.every((r) => r.hidden);
          return (
            <div className="skill-group" key={cap.key} hidden={groupHidden}>
              <h4>
                <span aria-hidden="true">{cap.icon}</span> {cap.title}
              </h4>
              <p>{cap.desc}</p>
              <ul className="skill-list">
                {rows.map(({ tag, hidden }) => (
                  <SkillRow key={typeof tag === 'string' ? tag : tag.name} tag={tag} hidden={hidden} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
      {collapsible && count > COLLAPSED_LIMIT && (
        <button
          type="button"
          className="skill-toggle"
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? 'Show less' : `View all ${count} skills`}
        </button>
      )}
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
          <CategoryCard
            key={category.key}
            category={category}
            index={i}
            wide={tab !== 'all'}
            collapsible={tab === 'all'}
          />
        ))}
      </div>
    </>
  );
}