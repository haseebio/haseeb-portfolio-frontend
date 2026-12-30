// src/components/CategoryTabs.jsx
import { categories } from '../data/portfolio';
import './CategoryTabs.css';

// Shared tab bar for /projects and /skills. Arrow keys move between tabs.
export default function CategoryTabs({ active, onChange, idPrefix }) {
  const handleKeyDown = (e, index) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const step = e.key === 'ArrowRight' ? 1 : -1;
    const next = categories[(index + step + categories.length) % categories.length];
    onChange(next.key);
    document.getElementById(`${idPrefix}-tab-${next.key}`)?.focus();
  };

  return (
    <div className="cat-tabs" role="tablist" aria-label="Categories">
      {categories.map((cat, i) => {
        const isActive = active === cat.key;
        return (
          <button
            key={cat.key}
            id={`${idPrefix}-tab-${cat.key}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={isActive ? 0 : -1}
            className={`cat-tab${isActive ? ' is-active' : ''}`}
            onClick={() => onChange(cat.key)}
            onKeyDown={(e) => handleKeyDown(e, i)}
          >
            {isActive && <span className="cat-tab-mark" aria-hidden="true">●</span>}
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}