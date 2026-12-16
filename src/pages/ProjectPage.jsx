import React, { useState } from 'react';
import Logo from '../components/Logo';
import IPhone from '../components/IPhone';
import ThemeToggle from '../components/ThemeToggle';
import CommandButton from '../components/CommandButton';
import CommandMenu from '../components/CommandMenu';
import Toast from '../components/Toast';
import { useTheme } from '../lib/theme';
import { usePortfolioChrome } from '../lib/usePortfolioChrome';
import { FEATURED_PROJECTS } from '../data/projects';
import { projectPath } from '../routes';
import { buildittLink, EMAIL } from '../lib/contact';

const CURRENT_YEAR = new Date().getFullYear();

/** Dedicated page for one featured project: /work/<id>. Pre-rendered at build time. */
export default function ProjectPage({ project }) {
  const { theme, toggleTheme } = useTheme();
  const screens = project.screens || [];
  const [first, second] = screens;
  const [activeScreen, setActiveScreen] = useState(second ? 1 : 0);
  const others = FEATURED_PROJECTS.filter((p) => p.id !== project.id);

  const {
    isCmdOpen,
    setIsCmdOpen,
    copied,
    toast,
    shortcutLabel,
    handleToggleTheme,
    copyEmail,
  } = usePortfolioChrome({ theme, toggleTheme, isProjectPage: true });

  const onTabKeyDown = (e) => {
    if (screens.length < 2) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveScreen((prev) => (prev === 0 ? 1 : 0));
    }
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a href="/" className="brand-link" aria-label="Naga, home">
            <Logo size={30} className="brand-logo" />
            <span className="brand-title">Naga</span>
          </a>
          <div className="header-right">
            <nav className="nav-links" aria-label="Primary">
              <a href="/#work" className="nav-link">All work</a>
              <a href="/#builditt" className="nav-link">Builditt</a>
              <a href="/#contact" className="nav-link">Contact</a>
            </nav>

            <CommandButton onClick={() => setIsCmdOpen(true)} shortcutLabel={shortcutLabel} />

            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="container project-page">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/#work">Work</a></li>
            <li aria-current="page">{project.name}</li>
          </ol>
        </nav>

        <article className="project project-detail">
          <div className="project-copy">
            <div className="project-meta">
              <span className="status-dot" aria-hidden="true" />
              <span>{project.status}</span>
              <span aria-hidden="true">·</span>
              <span>{project.platform}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="project-name project-name--page">{project.name}</h1>
            <p className="detail-headline">{project.headline}</p>
            <p className="project-summary">{project.summary}</p>

            <h2 className="detail-heading">Who it&rsquo;s for</h2>
            <p className="project-summary">{project.audience}</p>

            <h2 className="detail-heading">What I built</h2>
            <ul className="project-built" aria-label="What I built">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h2 className="detail-heading">Built with</h2>
            <p className="project-stack">{project.stack.join('  ·  ')}</p>

            <p className="project-summary">
              Designed and built by Naga, CTO (Product & Frontend) at Builditt Limited.
            </p>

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
            <div className="detail-visual-col">
              <div
                className="project-visual project-visual--interactive"
                aria-label={`${project.name} screenshots`}
              >
                <IPhone
                  src={first.src}
                  alt={first.alt}
                  className={activeScreen === 0 || !second ? 'phone-back phone-is-focused' : 'phone-back'}
                />
                {second && (
                  <IPhone
                    src={second.src}
                    alt={second.alt}
                    className={activeScreen === 1 ? 'phone-front phone-is-focused' : 'phone-front phone-is-back'}
                  />
                )}
              </div>

              {screens.length > 1 && (
                <div className="screen-switcher">
                  <div
                    role="tablist"
                    aria-label="Inspect screen"
                    className="segmented-tabs"
                    onKeyDown={onTabKeyDown}
                  >
                    {screens.map((screen, idx) => (
                      <button
                        key={screen.src}
                        type="button"
                        role="tab"
                        aria-selected={activeScreen === idx}
                        tabIndex={activeScreen === idx ? 0 : -1}
                        className={`segmented-tab${activeScreen === idx ? ' is-active' : ''}`}
                        onClick={() => setActiveScreen(idx)}
                      >
                        <span className="segmented-idx">{String(idx + 1).padStart(2, '0')}</span>
                        <span>{screen.label || `Screen ${idx + 1}`}</span>
                      </button>
                    ))}
                  </div>
                  <p className="screen-caption">{screens[activeScreen]?.alt}</p>
                </div>
              )}
            </div>
          )}
        </article>

        {project.decisions && project.decisions.length > 0 && (
          <section className="detail-decisions" aria-labelledby="decisions-title">
            <h2 id="decisions-title" className="detail-heading">UI & System Decisions</h2>
            <div className="decisions-grid">
              {project.decisions.map((item, idx) => (
                <article key={item.title} className="decision-card">
                  <div className="decision-head">
                    <span className="decision-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="decision-area">{item.area}</span>
                  </div>
                  <h3 className="decision-title">{item.title}</h3>
                  <p className="decision-detail">{item.detail}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="detail-more" aria-labelledby="more-title">
          <h2 id="more-title" className="detail-heading">More work</h2>
          <ul className="detail-more-list">
            {others.map((p) => (
              <li key={p.id}>
                <a href={projectPath(p.id)} className="text-link">{p.name}</a>
                <span className="detail-more-note">{p.headline}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="detail-cta" aria-labelledby="cta-title">
          <h2 id="cta-title" className="detail-heading">Want something like this built?</h2>
          <p className="project-summary">
            Builditt Limited builds websites and mobile apps for businesses in Nigeria. Tell us what
            you have in mind.
          </p>
          <div className="project-links">
            <a href={buildittLink()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Start a project <span aria-hidden="true">↗</span>
            </a>
            <button type="button" onClick={copyEmail} className="btn btn-ghost">
              {copied ? `Copied ${EMAIL}` : EMAIL}
            </button>
          </div>
        </section>
      </main>

      <footer className="site-footer container">
        <div className="footer-left">
          <span suppressHydrationWarning>&copy; {CURRENT_YEAR} Naga · CTO, Builditt Limited</span>
          <span className="footer-hotkeys" aria-hidden="true">
            <kbd>{shortcutLabel}</kbd> menu · <kbd>T</kbd> theme · <kbd>R</kbd> resume
          </span>
        </div>
        <a href="/" className="text-link footer-top">Back to portfolio</a>
      </footer>

      <CommandMenu
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={copyEmail}
        isProjectPage
      />

      <Toast message={toast} />
    </>
  );
}
