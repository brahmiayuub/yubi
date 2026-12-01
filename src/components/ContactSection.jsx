import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

export default function ContactSection({ onNotify }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Design Graphique / Identité Visuelle',
    message: ''
  });
  const [feedback, setFeedback] = useState({ text: '', isError: false });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email.includes('@') || message.length < 6) {
      setFeedback({ text: 'Merci de remplir tous les champs avec un email valide.', isError: true });
      return;
    }

    const mailtoSubject = encodeURIComponent(`[Portfolio] ${form.subject} — ${name}`);
    const mailtoBody = encodeURIComponent(`De: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setFeedback({ text: `Merci ${name} ! Ton application mail va s’ouvrir.`, isError: false });
    onNotify('Ouverture du client mail...');
    setForm({
      name: '',
      email: '',
      subject: 'Design Graphique / Identité Visuelle',
      message: ''
    });
  }

  return (
    <section className="content-section" id="contact">
      <h2 className="sawad-title section-heading">
        TRAVAILLONS
        <br />
        <span className="sawad-title--muted">ENSEMBLE</span>
      </h2>

      <form className="sawad-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row-2">
          <div className="field">
            <label htmlFor="name">Nom</label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Ton nom ou organisation"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="exemple@mail.com"
              required
            />
          </div>
        </div>

        <div className="field">
          <label htmlFor="subject">Sujet</label>
          <select id="subject" name="subject" value={form.subject} onChange={handleChange}>
            <option value="Design Graphique / Identité Visuelle">Design Graphique / Identité Visuelle</option>
            <option value="Cybersécurité / Développement">Cybersécurité / Développement</option>
            <option value="Stage / Opportunité étudiante">Stage / Opportunité étudiante</option>
            <option value="Autre demande">Autre demande</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={form.message}
            onChange={handleChange}
            placeholder="Parle-moi de ton idée ou besoin..."
            required
          />
        </div>

        <button type="submit" className="btn btn--orange btn--full">Envoyer le message</button>
        <p className={`form-feedback mono${feedback.isError ? ' is-error' : ''}`} role="status" aria-live="polite">
          {feedback.text}
        </p>
      </form>
    </section>
  );
}
