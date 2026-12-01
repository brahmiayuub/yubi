import { KPIS, PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section className="hero-section" id="home">
      <div className="availability-tag">
        <span className="pulse-dot" aria-hidden="true" />
        <span>Étudiant {PROFILE.level} · {PROFILE.university}</span>
      </div>

      <h1 className="sawad-title hero__title">
        <span className="title-line title-line--1">CYBER &amp;</span>
        <br />
        <span className="title-line title-line--2 sawad-title--muted">DESIGN</span>
      </h1>

      <p className="hero-lead">
        Je suis <strong>{PROFILE.name}</strong>, étudiant en {PROFILE.level} à l’<strong>{PROFILE.university}</strong>.
        Je combine la rigueur technique de la <strong>cybersécurité</strong> avec la créativité du <strong>design graphique</strong> pour concevoir des interfaces claires, sûres et percutantes.
      </p>

      <div className="hero-actions">
        <a href="#contact" className="btn btn--orange">Me contacter</a>
      </div>

      <div className="kpi-strip">
        {KPIS.map((kpi) => (
          <div className="kpi-item" key={kpi.value}>
            <strong className="kpi-value">{kpi.value}</strong>
            <span className="kpi-label">
              {kpi.line1}
              <br />
              {kpi.line2}
            </span>
          </div>
        ))}
      </div>

      <div className="feature-cards">
        <a href="#skills" className="feature-card feature-card--orange">
          <svg className="feature-card__pattern" viewBox="0 0 320 200" aria-hidden="true">
            <path d="M -20 40 Q 90 10 150 90 T 340 120" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
            <path d="M 10 170 Q 120 110 210 150 T 340 40" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="2" />
          </svg>
          <span className="feature-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </span>
          <h3>
            CYBERSÉCURITÉ,
            <br />
            LINUX &amp; RÉSEAUX
          </h3>
          <span className="feature-card__arrow" aria-hidden="true">→</span>
        </a>

        <a href="#skills" className="feature-card feature-card--lime">
          <svg className="feature-card__pattern" viewBox="0 0 320 200" aria-hidden="true">
            <polyline points="-10,160 70,30 140,150 220,25 330,140" fill="none" stroke="rgba(17,17,17,0.14)" strokeWidth="2.5" />
          </svg>
          <span className="feature-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="21" x2="9" y2="9" />
            </svg>
          </span>
          <h3>
            DESIGN GRAPHIQUE,
            <br />
            ILLUSTRATOR &amp; UI
          </h3>
          <span className="feature-card__arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
