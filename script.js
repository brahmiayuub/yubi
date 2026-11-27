document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  initGridToggle();
  initScrollEffects();
  initScrollReveal();
  initActiveNavTracking();
  initContactForm();
});

function initScrollEffects() {
  const blurLayer = document.getElementById('topScrollBlur');
  const progressBar = document.getElementById('scrollProgress');
  let ticking = false;

  const updateScrollState = () => {
    const y = window.scrollY;
    blurLayer?.classList.toggle('is-active', y > 16);

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
    if (progressBar) {
      progressBar.style.setProperty('--scroll-progress', progress.toFixed(4));
    }
    ticking = false;
  };

  updateScrollState();
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateScrollState);
      ticking = true;
    }
  }, { passive: true });
}

function initScrollReveal() {
  const selectors = [
    '.profile-card',
    '.feature-card',
    '.section-heading',
    '.surface-card',
    '.skill-card',
    '.tool-tile',
    '.experience-row',
    '.sawad-form'
  ];

  const items = Array.from(document.querySelectorAll(selectors.join(', ')));
  if (!items.length) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const parentCounts = new WeakMap();
  items.forEach((el) => {
    const parent = el.parentElement;
    const idx = parent ? (parentCounts.get(parent) || 0) : 0;
    if (parent) parentCounts.set(parent, idx + 1);
    el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 75}ms`);
    el.classList.add('scroll-reveal');
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

function initActiveNavTracking() {
  const navLinks = Array.from(document.querySelectorAll('.floating-nav a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}

function initGridToggle() {
  const toggleBtn = document.getElementById('gridToggle');
  const overlay = document.getElementById('designGridOverlay');
  if (!toggleBtn || !overlay) return;

  toggleBtn.addEventListener('click', () => {
    const active = overlay.classList.toggle('is-visible');
    toggleBtn.setAttribute('aria-pressed', String(active));
    showToast(active ? 'Grille typographique activée' : 'Grille masquée');
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email.includes('@') || message.length < 6) {
      feedback.textContent = 'Merci de remplir tous les champs avec un email valide.';
      feedback.classList.add('is-error');
      return;
    }

    const subjectLabel = form.subject.options[form.subject.selectedIndex]?.text || 'Contact Portfolio';
    const mailtoSubject = encodeURIComponent(`[Portfolio] ${subjectLabel} — ${name}`);
    const mailtoBody = encodeURIComponent(`De: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:brahmiayuub@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    feedback.classList.remove('is-error');
    feedback.textContent = `Merci ${name} ! Ton application mail va s’ouvrir.`;
    showToast('Ouverture du client mail...');
    form.reset();
  });
}

let toastTimeout;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}
