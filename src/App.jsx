import { useCallback, useEffect, useRef, useState } from 'react';
import FloatingNav from './components/FloatingNav';
import ProfileSidebar from './components/ProfileSidebar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import JourneySection from './components/JourneySection';
import ContactSection from './components/ContactSection';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [showGrid, setShowGrid] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('#home');
  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2400);
  }, []);

  const handleToggleGrid = () => {
    setShowGrid((prev) => {
      const next = !prev;
      showToast(next ? 'Grille typographique activée' : 'Grille masquée');
      return next;
    });
  };

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 16);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      setScrollProgress(progress);
      ticking = false;
    };

    updateScroll();
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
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
    if (!items.length) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-revealed'));
      return undefined;
    }

    const parentCounts = new WeakMap();
    items.forEach((el) => {
      const parent = el.parentElement;
      const idx = parent ? parentCounts.get(parent) || 0 : 0;
      if (parent) parentCounts.set(parent, idx + 1);
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 75}ms`);
      el.classList.add('scroll-reveal');
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    items.forEach((el) => revealObserver.observe(el));

    const sectionIds = ['#home', '#about', '#skills', '#journey', '#contact'];
    const sections = sectionIds.map((id) => document.querySelector(id)).filter(Boolean);
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => navObserver.observe(section));

    return () => {
      revealObserver.disconnect();
      navObserver.disconnect();
    };
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ '--scroll-progress': scrollProgress.toFixed(4) }}
        aria-hidden="true"
      />

      <div className={`top-scroll-blur${isScrolled ? ' is-active' : ''}`} aria-hidden="true" />

      <div className={`design-grid-overlay${showGrid ? ' is-visible' : ''}`} aria-hidden="true">
        <div className="grid-cols">
          {Array.from({ length: 12 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
      </div>

      <FloatingNav
        activeSection={activeSection}
        showGrid={showGrid}
        onToggleGrid={handleToggleGrid}
      />

      <div className="hero-grid-bg" aria-hidden="true" />

      <div className="page-shell">
        <ProfileSidebar />

        <main className="main-content">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <JourneySection />
          <ContactSection onNotify={showToast} />

          <footer className="footer">
            <p className="mono">
              © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.university} · {PROFILE.location}
            </p>
          </footer>
        </main>
      </div>

      <div className={`toast mono${toast.visible ? ' is-visible' : ''}`} role="status" aria-live="polite">
        {toast.message}
      </div>
    </>
  );
}
