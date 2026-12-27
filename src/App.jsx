import React, { useState, useEffect, useRef, useCallback } from 'react';
import Logo from './components/Logo';
import IPhone from './components/IPhone';
import InktoWordmark from './components/InktoWordmark';
import ThemeToggle from './components/ThemeToggle';
import CommandButton from './components/CommandButton';
import CommandMenu from './components/CommandMenu';
import Toast from './components/Toast';
import { useTheme } from './lib/theme';
import { usePortfolioChrome } from './lib/usePortfolioChrome';
import { projectPath } from './routes';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from './data/projects';
import { DRAWINGS } from './data/drawings';
import Drawings from './components/Drawings';
import { whatsappLink, EMAIL } from './lib/contact';
import Story from './components/Story';
import Contents from './components/Contents';
import Heading from './components/Heading';
import { useViews } from './lib/views';
import TryIt from './components/TryIt';
import Pencil from './components/Pencil';

const NAV = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'Story', view: 'story' },
  ...(DRAWINGS.length ? [{ id: 'drawings', label: 'Drawings' }] : []),
  { id: 'contact', label: 'Contact' },
];

const NOW = [
  { label: 'Building', value: 'Inkto, docproof, CemGuard & Notes' },
  { label: 'Studying', value: 'Marine Engineering, NMU' },
  { label: 'Certified', value: 'Python & Web Development, NIIT' },
];

const STACK_GROUPS = [
  {
    domain: 'Frontend',
    items: 'React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS',
  },
  {
    domain: 'Backend & Data',
    items: 'Node.js, Express, Prisma, Supabase, PostgreSQL, MySQL, Python',
  },
  {
    domain: 'Mobile',
    items: 'Capacitor, Android, ML Kit integrations',
  },
  {
    domain: 'Tools & Integrations',
    items: 'Git, GitHub, Vercel, Paystack, Canva, Framer Motion',
  },
];

const CURRENT_YEAR = new Date().getFullYear();

/** Shows "back to top" and drives the scroll bar if native CSS scroll-timeline is unsupported. */
function useScrollState(progressRef) {
  const [showTop, setShowTop] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    let rafId = 0;
    const useNativeScrollTimeline = window.CSS?.supports?.('animation-timeline', 'scroll()');

    const update = () => {
      const y = window.scrollY;
      if (!useNativeScrollTimeline && progressRef.current) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
      setShowTop(y > window.innerHeight * 0.9);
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
  }, [progressRef]);

  return { showTop };
}

function ProjectFeature({ project, picked, top }) {
  const [first, second] = project.screens || [];
  // One level under the page title, whichever that is, so no heading level gets skipped.
  const Name = top ? 'h2' : 'h3';
  const Sub = top ? 'h3' : 'h4';
  return (
    <article className={`project${picked ? ' is-picked' : ''}`}>
      <div className="project-copy">
        <div className="project-meta">
          <span>{project.status}</span>
        </div>

        <Name className="project-name">
          {project.wordmark === 'inkto' ? (
            <InktoWordmark height={34} className="project-wordmark" />
          ) : (
            project.name
          )}
          <span className="sr-only">{project.wordmark ? project.name : ''}</span>
        </Name>

        <p className="project-summary">{project.problem}</p>

        <div className="project-decision">
          <Sub>{project.decision.title}</Sub>
          <p>{project.decision.detail}</p>
        </div>

        <TryIt projectId={project.id} />

        <p className="project-stack">{project.stack.join('  ·  ')}</p>

        <div className="project-links">
          <a href={projectPath(project.id)} className="btn btn-ghost">
            Case study
          </a>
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
  const { theme, toggleTheme } = useTheme();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [isPencil, setIsPencil] = useState(false);
  const [hasPencil, setHasPencil] = useState(false);
  const takePencil = useCallback(() => {
    setHasPencil(true);
    setIsPencil(true);
  }, []);
  const putPencilDown = useCallback(() => setIsPencil(false), []);
  const burgerRef = useRef(null);
  const progressRef = useRef(null);
  const { showTop } = useScrollState(progressRef);
  const { view, paged, onePage, setOnePage } = useViews();
  const [picked, setPicked] = useState(FEATURED_PROJECTS[0].id);
  const shown = (name) => (view === name ? ' is-view' : '');
  const {
    isCmdOpen,
    setIsCmdOpen,
    copied,
    toast,
    shortcutLabel,
    handleToggleTheme,
    copyEmail,
  } = usePortfolioChrome({ theme, toggleTheme, onPencil: takePencil });

  useEffect(() => {
    if (!isNavOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setIsNavOpen(false);
        burgerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isNavOpen]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>

      <div
        ref={progressRef}
        className="scroll-progress"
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
              {NAV.map(({ id, label, view: name = id }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={`nav-link${paged && view === name ? ' is-active' : ''}`}
                  aria-current={paged && view === name ? 'page' : undefined}
                >
                  {label}
                </a>
              ))}
              <a
                href="/resume.html"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link nav-resume"
                title="View Resume"
              >
                Resume <span aria-hidden="true">↗</span>
              </a>
            </nav>

            <CommandButton onClick={() => setIsCmdOpen(true)} shortcutLabel={shortcutLabel} />

            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />

            <button
              ref={burgerRef}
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
              href="/resume.html"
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
        <section id="top" data-view="home" className={`hero container${shown('home')}`} aria-label="Introduction">
          <h1 className="hero-title">
            I&rsquo;m{' '}
            <span className="hero-name">
              Naga.
              <svg className="hero-scribble" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M3 9 C52 3 118 3 196 6 C150 7 108 9 76 12" />
              </svg>
            </span>
            <span className="hero-title-muted">I build software for <span className="nowrap">real-world</span> problems.</span>
          </h1>

          <p className="hero-lead">
            Software developer and Marine Engineering student. I also draw.
          </p>

          <div className="hero-actions">
            <button type="button" className="pencil-btn" onClick={takePencil}>
              Pick up the pencil
            </button>
            <button type="button" className="pencil-btn" onClick={() => setOnePage((v) => !v)}>
              {onePage ? 'Back to the sketchbook' : 'Read it all on one page'}
            </button>
            <span className="hero-reach">
              <a className="pencil-btn" href="/resume.html">Resume</a>
              <a className="pencil-btn" href={`mailto:${EMAIL}`}>Email me</a>
              <a className="pencil-btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </span>
          </div>

          <Contents />
        </section>

        {/* Work */}
        <section id="work" data-view="work" className={`section container${shown('work')}`} aria-labelledby="work-title">
          <header className="section-head" data-reveal>
            <Heading main={paged && view === 'work'} id="work-title" className="section-title">Selected work</Heading>
            <p className="section-note">Problems I picked, and what I built for them.</p>
          </header>

          {paged && (
            <div className="picker" role="group" aria-label="Choose a project">
              {FEATURED_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  className="picker-tab"
                  aria-pressed={picked === project.id}
                  onClick={() => setPicked(project.id)}
                >
                  {project.name}
                </button>
              ))}
            </div>
          )}

          {FEATURED_PROJECTS.map((project) => (
            <ProjectFeature key={project.id} project={project} picked={picked === project.id} top={paged && view === 'work'} />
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
              {OTHER_PROJECTS.filter((item) => item.links.length > 0).map((item, idx) => (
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
                  {item.links.length > 0 && (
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
                  )}
                </article>
              ))}
            </div>
          )}

          {showMore && (
            <div className="unlinked">
              <h3>No public link yet</h3>
              <ul>
                {OTHER_PROJECTS.filter((item) => item.links.length === 0).map((item) => (
                  <li key={item.id}>
                    <strong>{item.name}</strong> {item.summary}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <Drawings items={DRAWINGS} paged={paged} main={paged && view === 'drawings'} theme={theme} className={shown('drawings')} />

        {/* Story */}
        <section id="about" data-view="story" className={`section container${shown('story')}`} aria-labelledby="about-title">
          <header className="section-head">
            <Heading main={paged && view === 'story'} id="about-title" className="section-title">The story so far</Heading>
            <p className="section-note">Walk it with me.</p>
          </header>

          <Story paged={paged} open={view === 'story'} />

          <div className="story-after">
            <div>
              <h3 className="side-title">Right now</h3>
              <dl className="now-list">
                {NOW.map((row) => (
                  <div key={row.label} className="now-row">
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="side-title">Tools I use</h3>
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
                  href="/resume.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost resume-btn"
                >
                  View full resume <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" data-view="contact" className={`section contact container${shown('contact')}`} aria-labelledby="contact-title">
          <Heading main={paged && view === 'contact'} id="contact-title" className="contact-title" data-reveal>
            Have a problem worth solving?
            <span className="hero-title-muted">Write to me.</span>
          </Heading>
          <p className="contact-lead" data-reveal>
            I&rsquo;m open to junior, freelance and contract work.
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
          <span suppressHydrationWarning>&copy; {CURRENT_YEAR} Naga</span>
          <span className="footer-hotkeys" aria-hidden="true">
            Shortcuts: <kbd>{shortcutLabel}</kbd> menu · <kbd>T</kbd> theme · <kbd>W</kbd> work · {DRAWINGS.length > 0 && <><kbd>D</kbd> drawings · </>}<kbd>R</kbd> resume · <kbd>C</kbd> contact · <kbd>P</kbd> pencil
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

      <CommandMenu
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={copyEmail}
        onPencil={takePencil}
      />

      {hasPencil && <Pencil active={isPencil} onPutDown={putPencilDown} theme={theme} page={paged ? view : 'all'} />}

      <Toast message={toast} />
    </>
  );
}
