import React, { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import Logo from './components/Logo';
import IPhone from './components/IPhone';
import InktoWordmark from './components/InktoWordmark';
import { FEATURED_PROJECTS, OTHER_PROJECTS, CAPABILITIES } from './data/projects';
import { BUILDITT } from './data/builditt';
import { whatsappLink, buildittLink, telLink, PHONE_DISPLAY, EMAIL } from './lib/contact';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'builditt', label: 'Builditt' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'contact', label: 'Contact' },
];

const NOW = [
  { label: 'Role', value: 'CTO (Product & Frontend), Builditt Limited' },
  { label: 'Building', value: 'Jetty, Inkto, CemGuard, Rota & InvoiceFlow' },
  { label: 'Studying', value: 'Marine Engineering, NMU' },
  { label: 'Certified', value: 'Python & Web Development, NIIT' },
  { label: 'Open to', value: 'Engineering contracts & freelance' },
];

const STACK_GROUPS = [
  {
    domain: 'Mobile',
    items: 'Kotlin, Jetpack Compose, Android SDK, Room DB, ML Kit (On-Device OCR)',
  },
  {
    domain: 'Frontend',
    items: 'Next.js 16 / 15, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Zustand',
  },
  {
    domain: 'Backend & Data',
    items: 'Supabase (PostgreSQL, RLS), Python, FastAPI, Node.js, REST APIs',
  },
  {
    domain: 'Integrations',
    items: 'Paystack Rails & Webhooks, WhatsApp Business Routing, PWA Offline-First, Vercel',
  },
];

function subscribeTheme(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}
const getTheme = () => document.documentElement.getAttribute('data-theme') || 'dark';
const getServerTheme = () => 'dark';

const CURRENT_YEAR = new Date().getFullYear();

/** Adds `is-visible` to [data-reveal] elements as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Tracks scroll progress, the active section and whether to show "back to top". */
function useScrollState() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState('');
  const [showTop, setShowTop] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
      setShowTop(y > window.innerHeight * 0.9);

      let current = '';
      NAV.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
      });
      setActive(current);
      ticking.current = false;
    };
    const onScroll = () => {
      if (!ticking.current) {
        ticking.current = true;
        rafId = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { progress, active, showTop };
}

function ProjectFeature({ project, index }) {
  const [first, second] = project.screens || [];
  return (
    <article className="project" data-reveal>
      <div className="project-copy">
        <div className="project-meta">
          <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
          <span className="status-dot" aria-hidden="true" />
          <span>{project.status}</span>
        </div>

        <h3 className="project-name">
          {project.wordmark === 'inkto' ? (
            <InktoWordmark height={34} className="project-wordmark" />
          ) : (
            project.name
          )}
          <span className="sr-only">{project.wordmark ? project.name : ''}</span>
        </h3>

        <p className="project-summary">{project.summary}</p>

        <ul className="project-built" aria-label="What I built">
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <p className="project-stack">{project.stack.join('  ·  ')}</p>

        <div className="project-links">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={link.primary ? 'btn btn-solid' : 'btn btn-ghost'}
            >
              {link.label}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>

      {first && (
        <div className="project-visual" aria-label={`${project.name} screenshots`}>
          <IPhone
            src={first.src}
            alt={first.alt}
            className="phone-back"
          />
          {second && (
            <IPhone
              src={second.src}
              alt={second.alt}
              className="phone-front"
            />
          )}
        </div>
      )}
    </article>
  );
}

export default function App() {
  // The theme lives on <html data-theme>. The server render assumes 'dark'; the client re-syncs after hydration.
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const { progress, active, showTop } = useScrollState();
  useReveal();

  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be unavailable in private mode; the toggle still works.
    }
  }, [theme]);

  useEffect(() => {
    if (!isNavOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsNavOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isNavOpen]);

  // Developer keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === 't') {
        e.preventDefault();
        toggleTheme();
      } else if (key === 'w') {
        const el = document.getElementById('work');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 'a') {
        const el = document.getElementById('about');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 'c') {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 'r') {
        e.preventDefault();
        window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleTheme]);

  const copyTimerRef = useRef(null);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className="site-header">
        <div className="header-inner">
          <a href="#top" className="brand-link" aria-label="Naga, back to top">
            <Logo size={30} className="brand-logo" />
            <span className="brand-title">Naga</span>
          </a>

          <div className="header-right">
            <nav className="nav-links" aria-label="Primary">
              {NAV.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`nav-link${active === id ? ' is-active' : ''}`}
                  aria-current={active === id ? 'true' : undefined}
                >
                  {label}
                </a>
              ))}
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link nav-resume"
                title="View Resume (PDF)"
              >
                Resume <span aria-hidden="true">↗</span>
              </a>
            </nav>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.5" />
                  <path d="M12 1.5v2M12 20.5v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1.5 12h2M20.5 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              className="icon-btn hamburger"
              onClick={() => setIsNavOpen((v) => !v)}
              aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isNavOpen}
              aria-controls="mobile-nav"
            >
              <span className={`burger${isNavOpen ? ' is-open' : ''}`} aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>

        {isNavOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
            {NAV.map(({ id, label }) => (
              <a key={id} href={`#${id}`} className="mobile-nav-link" onClick={() => setIsNavOpen(false)}>
                {label}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mobile-nav-link"
              onClick={() => setIsNavOpen(false)}
            >
              Resume <span aria-hidden="true">↗</span>
            </a>
          </nav>
        )}
      </header>

      <main id="main" tabIndex={-1}>
        {/* Hero */}
        <section id="top" className="hero container" aria-label="Introduction">
          <p className="hero-status" data-reveal>
            <span className="status-dot" aria-hidden="true" />
            Available for new projects
          </p>

          <h1 className="hero-title" data-reveal>
            Hi, I&rsquo;m Naga.
            <span className="hero-title-muted">I make software that feels simple.</span>
          </h1>

          <p className="hero-lead" data-reveal>
            I build focused mobile utilities, responsive web applications, and automated document
            systems. I don&rsquo;t use bloated templates or page builders. Just raw code that loads
            fast and gets the job done.
          </p>

          <div className="hero-actions" data-reveal>
            <a href="#work" className="btn btn-solid">
              See my work
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              Resume
              <span aria-hidden="true">↗</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              Say hello
            </a>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="section container" aria-labelledby="work-title">
          <header className="section-head" data-reveal>
            <h2 id="work-title" className="section-title">Selected work</h2>
            <p className="section-note">Things I&rsquo;ve designed, built and shipped.</p>
          </header>

          {FEATURED_PROJECTS.map((project, i) => (
            <ProjectFeature key={project.id} project={project} index={i} />
          ))}

          <div className="see-more-wrap" data-reveal>
            <button
              type="button"
              className="see-more-btn"
              onClick={() => setShowMore((v) => !v)}
              aria-expanded={showMore}
              aria-controls="other-projects"
            >
              <span>{showMore ? 'Show fewer projects' : `See more projects (${OTHER_PROJECTS.length})`}</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                style={{
                  transform: showMore ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.25s ease',
                }}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          </div>

          {showMore && (
            <div id="other-projects" className="other-projects-grid" aria-label="Additional projects">
              {OTHER_PROJECTS.map((item, idx) => (
                <article key={item.id} className="other-card">
                  <div className="other-meta">
                    <span className="other-index">{String(idx + FEATURED_PROJECTS.length + 1).padStart(2, '0')}</span>
                    <span className="other-tag">{item.category}</span>
                    <span className="other-year">{item.year}</span>
                  </div>
                  <h4 className="other-title">{item.name}</h4>
                  <p className="other-summary">{item.summary}</p>
                  <p className="other-highlights">{item.highlights}</p>
                  <p className="other-stack">{item.stack.join('  ·  ')}</p>
                  <div className="other-links">
                    {item.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link"
                      >
                        {link.label}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="more-soon" data-reveal>
            <p>
              More projects are on the way. I add new work here as it ships.
            </p>
            <a
              href="https://github.com/francisnaga"
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Peek at GitHub in the meantime <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section container" aria-labelledby="about-title">
          <header className="section-head" data-reveal>
            <h2 id="about-title" className="section-title">A bit about me</h2>
          </header>

          <div className="about-grid">
            <div className="about-copy" data-reveal>
              <p>
                I&rsquo;m a Marine Engineering student at Nigeria Maritime University and NIIT-certified
                software developer who builds clean, reliable systems for mobile and web.
              </p>
              <p>
                I focus on focused tools that solve practical frictions, from legal document
                transcription with{' '}
                <a
                  href="https://play.google.com/store/apps/details?id=com.inkto.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Inkto
                </a>{' '}
                to campus commerce with{' '}
                <a
                  href="https://jetty.francisnaga.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  Jetty
                </a>{' '}
                and predictive plant reliability with{' '}
                <a
                  href="https://github.com/francisnaga/CemGuard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  CemGuard
                </a>
                .
              </p>
              <p>
                If you care about software that feels fast, honest, and calm to use, we&rsquo;ll
                probably get along.
              </p>
            </div>

            <aside className="about-side" data-reveal>
              <h3 className="side-title">Right now</h3>
              <dl className="now-list">
                {NOW.map((row) => (
                  <div key={row.label} className="now-row">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="side-title">Core Stack & Tooling</h3>
              <dl className="tools-list">
                {STACK_GROUPS.map((group) => (
                  <div key={group.domain} className="tools-row">
                    <dt>{group.domain}</dt>
                    <dd>{group.items}</dd>
                  </div>
                ))}
              </dl>

              <div className="about-resume-wrap">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost resume-btn"
                >
                  View full resume <span aria-hidden="true">↗</span>
                </a>
              </div>
            </aside>
          </div>
        </section>

        {/* Builditt */}
        <section id="builditt" className="section container" aria-labelledby="builditt-title">
          <header className="section-head" data-reveal>
            <h2 id="builditt-title" className="section-title">Builditt Limited</h2>
            <p className="section-note">Where I work as CTO.</p>
          </header>

          <div className="builditt-grid">
            <div className="builditt-copy" data-reveal>
              <p className="builditt-tagline">{BUILDITT.tagline}</p>
              <p className="builditt-summary">{BUILDITT.summary}</p>

              <ul className="builditt-services" aria-label="Builditt Limited services">
                {BUILDITT.services.map((service) => (
                  <li key={service.title}>
                    <h3 className="builditt-service-title">{service.title}</h3>
                    <p className="builditt-service-desc">{service.desc}</p>
                  </li>
                ))}
              </ul>

              <div className="builditt-actions">
                <a href={buildittLink()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                  Start a project
                  <span aria-hidden="true">↗</span>
                </a>
                <a href={telLink()} className="btn btn-ghost">
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <figure className="builditt-cards" data-reveal>
              {BUILDITT.cards.map((card) => (
                <img
                  key={card.src}
                  className="builditt-card"
                  src={card.src}
                  srcSet={`${card.src640} 640w, ${card.src} 1050w`}
                  sizes="(max-width: 860px) 92vw, 520px"
                  alt={card.alt}
                  width="1050"
                  height="600"
                  loading="lazy"
                  decoding="async"
                />
              ))}
              <figcaption className="sr-only">Builditt Limited business card, front and back.</figcaption>
            </figure>
          </div>
        </section>

        {/* Capabilities / Delivery */}
        <section id="capabilities" className="section capabilities container" aria-labelledby="capabilities-title">
          <header className="section-head" data-reveal>
            <h2 id="capabilities-title" className="section-title">End-to-end product delivery</h2>
            <p className="section-sub">
              From early brand identity and visual systems to production engineering and customer acquisition.
            </p>
          </header>

          <div className="capabilities-grid">
            {CAPABILITIES.map((cap) => (
              <article key={cap.num} className="capability-card" data-reveal>
                <div className="capability-head">
                  <span className="capability-num">{cap.num}</span>
                  <h3 className="capability-title">{cap.title}</h3>
                </div>
                <p className="capability-desc">{cap.desc}</p>
                <ul className="capability-tags" aria-label="Key Deliverables">
                  {cap.tags.map((tag) => (
                    <li key={tag} className="capability-tag">{tag}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section contact container" aria-labelledby="contact-title">
          <h2 id="contact-title" className="contact-title" data-reveal>
            Have an idea?
            <span className="hero-title-muted">Let&rsquo;s build it together.</span>
          </h2>
          <p className="contact-lead" data-reveal>
            Tell me what you&rsquo;re working on, what&rsquo;s getting in the way, or just say
            hi. No forms, no gatekeeping, just me.
          </p>

          <div className="contact-email" data-reveal>
            <a href={`mailto:${EMAIL}`} className="email-link">
              {EMAIL}
            </a>
            <button type="button" className="copy-btn" onClick={copyEmail} aria-live="polite">
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <ul className="social-list" data-reveal>
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-link">
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href="https://github.com/francisnaga" target="_blank" rel="noopener noreferrer" className="text-link">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href="https://linkedin.com/in/francisnaga" target="_blank" rel="noopener noreferrer" className="text-link">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a
                href="https://play.google.com/store/apps/dev?id=7500831168663512287"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Google Play <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-left">
          <span suppressHydrationWarning>&copy; {CURRENT_YEAR} Naga · CTO, Builditt Limited</span>
          <span className="footer-hotkeys" aria-hidden="true">
            Shortcuts: <kbd>T</kbd> theme · <kbd>W</kbd> work · <kbd>R</kbd> resume · <kbd>C</kbd> contact
          </span>
        </div>
        <button type="button" className="text-link footer-top" onClick={scrollToTop}>
          Back to top <span aria-hidden="true">↑</span>
        </button>
      </footer>

      <button
        type="button"
        className={`to-top${showTop ? ' is-shown' : ''}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </>
  );
}
