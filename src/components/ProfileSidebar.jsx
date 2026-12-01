import profileImg from '../assets/profile.jpg';
import { PROFILE } from '../data/portfolioData';

const SOCIAL_ICONS = {
  contact: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <polyline points="3,7 12,13 21,7" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  behance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
};

export default function ProfileSidebar() {
  return (
    <aside className="profile-sidebar">
      <div className="profile-card">
        <svg className="profile-arc profile-arc--top" viewBox="0 0 180 90" aria-hidden="true">
          <path d="M 15 0 A 75 75 0 0 0 165 0" fill="none" stroke="#F46C38" strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" />
        </svg>

        <div className="profile-card__photo">
          <img src={profileImg} alt={`Photo de profil de ${PROFILE.name}`} className="profile-art" />
        </div>

        <h2 className="profile-card__name">{PROFILE.name}</h2>

        <div className="profile-badge-row" aria-hidden="true">
          <svg className="profile-arc profile-arc--mid" viewBox="0 0 180 68">
            <path d="M 0 60 Q 95 55 128 8" fill="none" stroke="#F46C38" strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round" />
          </svg>
          <span className="flame-pill">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.7 2.4c.3 3.2-1.8 5.2-3.5 7-1.4 1.5-2.7 3-2.7 5.2A5.5 5.5 0 0 0 12 20a5.5 5.5 0 0 0 5.5-5.5c0-2.8-1.5-4.9-3.1-7-.4-.5-.8-1.1-1.1-1.8-.2 1.2-.8 2.1-1.4 2.7.5-1.9.8-3.8.8-6z" />
            </svg>
          </span>
        </div>

        <p className="profile-card__bio">
          Étudiant en {PROFILE.level} à l’<strong>{PROFILE.university}</strong>, passionné par la cybersécurité et le design graphique.
        </p>

        <p className="profile-card__location mono">{PROFILE.location}</p>

        <div className="profile-socials">
          {PROFILE.socials.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="social-icon"
              title={item.label}
              aria-label={item.label}
            >
              {SOCIAL_ICONS[item.id]}
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
