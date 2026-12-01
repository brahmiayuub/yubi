import { SKILL_CARDS, TOOL_TILES } from '../data/portfolioData';

const TOOL_ICONS = {
  linux: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2c-2.1 0-3.5 1.7-3.5 4.2 0 1.2.3 2.1.6 2.8-1.6 1.2-2.7 3.5-2.7 6 0 1.7.6 3.1 1.6 4l-.9 1.4c-.3.4 0 1 .5 1h3.2c.4 0 .7-.3.7-.7v-.9h1v.9c0 .4.3.7.7.7h3.2c.5 0 .8-.6.5-1l-.9-1.4c1-.9 1.6-2.3 1.6-4 0-2.5-1.1-4.8-2.7-6 .3-.7.6-1.6.6-2.8C15.5 3.7 14.1 2 12 2z" />
    </svg>
  ),
  bash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="5 16 10 11 5 6" />
      <line x1="12" y1="18" x2="19" y2="18" />
    </svg>
  ),
  owasp: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s7-3.5 7-9V5l-7-2.5L5 5v7c0 5.5 7 9 7 9z" />
    </svg>
  ),
  wireshark: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M3 16c4 0 5-9 9-9s4 9 9 9" />
      <line x1="3" y1="19" x2="21" y2="19" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <text x="6.5" y="15.5" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="9">Ai</text>
    </svg>
  ),
  ps: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <text x="6" y="15.5" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="9">Ps</text>
    </svg>
  ),
  figma: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3V3zM9 9h3v6H9a3 3 0 0 1 0-6zM9 15h3v3a3 3 0 1 1-3-3z" />
      <circle cx="15" cy="12" r="3" />
    </svg>
  ),
  vector: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 19l7-7 2.5 2.5-7 7L12 19z" />
      <path d="M17.5 13.5L16 6 3 3l3 13 7.5 1.5 4-4z" />
    </svg>
  ),
  html5: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 3l1.6 15.6L12 21l6.4-2.4L20 3H4z" />
      <text x="8.8" y="15.5" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="8.5">5</text>
    </svg>
  ),
  css3: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 3l1.6 15.6L12 21l6.4-2.4L20 3H4z" />
      <text x="8.8" y="15.5" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="8.5">3</text>
    </svg>
  ),
  js: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <text x="6.5" y="15.5" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif" fontWeight="700" fontSize="9">JS</text>
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  )
};

export default function SkillsSection() {
  return (
    <section className="content-section" id="skills">
      <h2 className="sawad-title section-heading">
        OUTILS &amp;
        <br />
        <span className="sawad-title--muted">COMPÉTENCES</span>
      </h2>

      <div className="skills-grid">
        {SKILL_CARDS.map((card) => (
          <article key={card.id} className={`skill-card ${card.variant}`}>
            <div className="skill-ambient-icons" aria-hidden="true">
              {card.dockTools.map((tool, index) => (
                <span key={tool.id} className={`float-logo float-logo--${index + 1}`}>
                  {TOOL_ICONS[tool.id]}
                </span>
              ))}
            </div>

            <div className="skill-card__top">
              <span className="skill-badge-label mono">{card.code}</span>
            </div>
            <h3>{card.title}</h3>
            <p className="skill-card__desc">{card.desc}</p>

            <div className="skill-logo-dock" aria-label={card.dockLabel}>
              {card.dockTools.map((tool) => (
                <span key={tool.id} className="mini-logo" title={tool.title}>
                  {TOOL_ICONS[tool.id]}
                </span>
              ))}
            </div>

            <div className="tag-cloud">
              {card.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="tools-grid">
        {TOOL_TILES.map((tool) => (
          <div className="tool-tile" key={tool.name}>
            <div className={`tool-tile__icon${tool.modifier ? ` ${tool.modifier}` : ''}`}>
              {tool.id === 'ai' || tool.id === 'ps' ? (
                <span className="mono">{tool.id === 'ai' ? 'Ai' : 'Ps'}</span>
              ) : (
                TOOL_ICONS[tool.id]
              )}
            </div>
            <div>
              <h4>{tool.name}</h4>
              <p>{tool.category}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
