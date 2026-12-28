/* src/pages/About.css */

.about-hero {
  padding: 96px 0 20px;
  border-top: none;
}

.about-hero-grid {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  gap: 48px;
  align-items: center;
}

@media (max-width: 860px) {
  .about-hero-grid {
    grid-template-columns: 1fr;
  }
  .about-photo-ring {
    order: -1;
    margin: 0 auto;
  }
}

.about-photo-ring {
  width: 100%;
  max-width: 340px;
  border-radius: 24px;
  margin: 0 auto;
  padding: 6px;
  background: linear-gradient(135deg, var(--coral), var(--yellow));
  box-shadow: 0 0 60px 14px rgba(255, 107, 74, 0.32), 0 0 110px 26px rgba(255, 201, 60, 0.16);
  transition: transform 0.35s ease;
}

.about-photo-ring:hover {
  transform: rotate(-3deg) scale(1.03);
}

.about-photo {
  width: 100%;
  height: auto;
  border-radius: 18px;
  object-fit: cover;
  display: block;
  border: 5px solid var(--bg);
}

@media (prefers-reduced-motion: reduce) {
  .about-photo-ring {
    transition: none;
  }
  .about-photo-ring:hover {
    transform: none;
  }
}

.about-hero h1 {
  font-family: var(--font-disp);
  font-weight: 700;
  font-size: clamp(28px, 4vw, 42px);
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin: 16px 0 12px;
  max-width: 24ch;
}

.about-role-tagline {
  font-size: 16px;
  font-weight: 600;
  color: var(--coral);
  margin-bottom: 14px;
}

.about-bio-line {
  font-size: 15.5px;
  color: var(--ink-soft);
  max-width: 62ch;
  margin-bottom: 20px;
  line-height: 1.6;
}

.about-status-row {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
  font-size: 14.5px;
  color: var(--ink-soft);
}

.about-status-open {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #1a7f4e;
  font-weight: 600;
}

.about-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #2ecc71;
}

.about-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: stretch;
}

.about-split > div {
  display: flex;
  flex-direction: column;
}

@media (max-width: 860px) {
  .about-split {
    grid-template-columns: 1fr;
  }
}

.care-card {
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  padding: 24px;
  flex: 1;
  display: flex;
  align-items: center;
}

.about-split .now-status {
  flex: 1;
}

.care-text {
  font-size: 15px;
  line-height: 1.7;
  color: var(--ink-soft);
  max-width: 52ch;
}

.fact-list {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--border);
}

.fact {
  display: flex;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
  font-size: 14.5px;
}

.fact span:first-child {
  color: var(--ink-soft);
  font-family: var(--font-mono);
  font-size: 12.5px;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.fact span:last-child {
  font-weight: 500;
}
.about-cta {
  margin: 20px 0 4px;
}

.about-photo-ring {
  aspect-ratio: 1 / 1;
  height: auto;
}

.about-photo {
  aspect-ratio: 1 / 1;
  background: var(--section); /* shown in the reserved space while the image loads */
}