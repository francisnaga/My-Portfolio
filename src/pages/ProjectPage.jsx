import { useCallback, useState } from 'react';
import SiteHeader from '../components/SiteHeader';
import SiteFooter from '../components/SiteFooter';
import CommandMenu from '../components/CommandMenu';
import Toast from '../components/Toast';
import Shot from '../components/Shot';
import Lightbox from '../components/Lightbox';
import TryIt from '../components/TryIt';
import { useTheme } from '../lib/theme';
import { usePortfolioChrome } from '../lib/usePortfolioChrome';
import { CASE_PROJECTS } from '../data/projects';
import { projectPath } from '../routes';

/** Dedicated page for one project: /work/<id>. Pre-rendered at build time. */
export default function ProjectPage({ project }) {
  const { theme, toggleTheme } = useTheme();
  const [view, setView] = useState(null);
  const closeView = useCallback(() => setView(null), []);
  const others = CASE_PROJECTS.filter((p) => p.id !== project.id);
  const { isCmdOpen, setIsCmdOpen, toast, shortcutLabel, handleToggleTheme, copyEmail } = usePortfolioChrome({
    theme,
    toggleTheme,
    isProjectPage: true,
  });

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onMenu={() => setIsCmdOpen(true)}
        shortcutLabel={shortcutLabel}
      />

      <main id="main" tabIndex={-1} className="container case">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li><a href="/#work">Work</a></li>
            <li aria-current="page">{project.name}</li>
          </ol>
        </nav>

        <header className="case-head">
          <h1 className="case-name">{project.name}</h1>
          <p className="case-headline">{project.headline}</p>
          <p className="work-status">
            {project.status}. {project.platform}, {project.year}.
          </p>
          {project.links.length > 0 && (
            <div className="work-links">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={link.primary ? 'btn btn-solid' : 'btn btn-line'}
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </header>

        <Shot project={project} onOpen={setView} eager />

        <div className="case-body">
          <p className="case-summary">{project.summary}</p>

          <section>
            <h2 className="sub-title">The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <h2 className="sub-title">Who it&rsquo;s for</h2>
            <p>{project.audience}</p>
          </section>
          <section>
            <h2 className="sub-title">What I built</h2>
            <ul className="built">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {project.decisions?.length > 0 && (
            <section>
              <h2 className="sub-title">Decisions</h2>
              {project.decisions.map((item) => (
                <div key={item.title} className="decision">
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </section>
          )}
          {project.limits && (
            <section>
              <h2 className="sub-title">What it doesn&rsquo;t do yet</h2>
              <p>{project.limits}</p>
            </section>
          )}
          <section>
            <h2 className="sub-title">Built with</h2>
            <p>{project.stack.join(', ')}. Designed and built by Naga.</p>
          </section>
          <TryIt projectId={project.id} />
        </div>

        <section className="also" aria-labelledby="more-title">
          <h2 id="more-title" className="sub-title">More work</h2>
          <ul>
            {others.map((p) => (
              <li key={p.id}>
                <a href={projectPath(p.id)}>{p.name}</a>
                <p>{p.headline}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter shortcutLabel={shortcutLabel} />

      <Lightbox view={view} onClose={closeView} />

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
