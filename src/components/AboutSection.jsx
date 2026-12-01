import { PROFILE } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section className="content-section" id="about">
      <h2 className="sawad-title section-heading">
        APPROCHE
        <br />
        <span className="sawad-title--muted">HYBRIDE</span>
      </h2>

      <div className="about-grid">
        <div className="surface-card">
          <p>
            Étudiant en {PROFILE.level} à l’<strong>Université des Sciences et de la Technologie Houari Boumediene ({PROFILE.university})</strong>, je construis mon profil à la frontière entre deux univers complémentaires : la <strong>cybersécurité</strong> et le <strong>design graphique</strong>.
          </p>
          <p>
            La sécurité m’apprend à comprendre les systèmes, anticiper les failles et écrire du code fiable. Le design graphique me permet de structurer l’information, créer des identités visuelles fortes et concevoir des interfaces agréables à utiliser.
          </p>
        </div>

        <div className="surface-card surface-card--tinted">
          <span className="mono mini-eyebrow">CYBER × DESIGN</span>
          <h3>Pourquoi cette double approche ?</h3>
          <ul className="clean-list">
            <li>Allier sens du détail visuel et rigueur technique</li>
            <li>Concevoir des interfaces claires pour des outils techniques</li>
            <li>Créer des visuels, affiches et identités pour le web et le print</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
