import { useCallback, useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import CommandMenu from './components/CommandMenu';
import Toast from './components/Toast';
import Shot from './components/Shot';
import Lightbox from './components/Lightbox';
import Drawings from './components/Drawings';
import Pencil from './components/Pencil';
import { useTheme } from './lib/theme';
import { usePortfolioChrome } from './lib/usePortfolioChrome';
import { openSection } from './lib/sections';
import { whatsappLink, EMAIL } from './lib/contact';
import { projectPath } from './routes';
import { FEATURED_PROJECTS, OTHER_PROJECTS } from './data/projects';
import { DRAWINGS } from './data/drawings';

const NOW = [
  { label: 'Building', value: 'Coram, Notes and Inkto' },
  { label: 'Studying', value: 'Marine Engineering at NMU' },
  { label: 'Certified', value: 'Python and Web Development, NIIT' },
];

const TOOLS = [
  { label: 'Web', value: 'React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS' },
  { label: 'Android', value: 'Kotlin, Jetpack Compose, Capacitor, ML Kit' },
  { label: 'Backend and data', value: 'Node.js, Express, Prisma, Supabase, PostgreSQL, MySQL, Python' },
  { label: 'Everyday tools', value: 'Git, GitHub, Vercel, Paystack, Canva, Framer Motion' },
];

const PROFILES = [
  { label: 'GitHub', href: 'https://github.com/francisnaga' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/francisnaga' },
  { label: 'Google Play', href: 'https://play.google.com/store/apps/dev?id=7500831168663512287' },
  { label: 'Resume', href: '/resume.html' },
];

function Project({ project, onOpen }) {
  return (
    <article className={`work work--${project.id}`}>
      <Shot project={project} onOpen={onOpen} />
      <div className="work-text">
        <div className="work-head">
          <h3 className="work-name">{project.name}</h3>
          {project.status && <p className="work-status">{project.status}</p>}
        </div>
        <div className="work-body">
          <p className="work-does">{project.does}</p>
          <dl className="facts">
            <div>
              <dt>My part</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Built with</dt>
              <dd>{project.stack.join(', ')}</dd>
            </div>
          </dl>
          <div className="work-links">
            {!project.noPage && (
              <a href={projectPath(project.id)} className="btn btn-line">
                Read the case study<span className="sr-only">: {project.name}</span>
              </a>
            )}
            {project.links.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [view, setView] = useState(null);
  const [isPencil, setIsPencil] = useState(false);
  const [hasPencil, setHasPencil] = useState(false);
  const takePencil = useCallback(() => {
    setHasPencil(true);
    setIsPencil(true);
  }, []);
  const putPencilDown = useCallback(() => setIsPencil(false), []);
  const closeView = useCallback(() => setView(null), []);
  const { isCmdOpen, setIsCmdOpen, copied, toast, shortcutLabel, handleToggleTheme, copyEmail } =
    usePortfolioChrome({ theme, toggleTheme, onPencil: takePencil });

  // The page is pre-rendered, so a link such as /#drawings can land before images settle.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && id !== 'top') openSection(id);
  }, []);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader
        home
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onMenu={() => setIsCmdOpen(true)}
        shortcutLabel={shortcutLabel}
      />

      <main id="main" tabIndex={-1}>
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="container hero-inner">
            <div className="hero-words">
              <h1 id="hero-title" className="hero-title">
                Hi, I&rsquo;m Naga.
              </h1>
              <p className="hero-lead">
                I design and build{' '}
                <span className="inked">
                  websites and apps.
                  <svg viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 10 C 60 5, 130 12, 190 7 S 270 5, 297 8 M 24 13 C 90 10, 170 14, 262 11" pathLength="1" />
                  </svg>
                </span>
              </p>
              <p className="hero-meta">
                Full-Stack Developer in Nigeria. I also study Marine Engineering, and I draw.
              </p>
              <div className="hero-actions">
                <a href="#work" className="btn btn-solid">
                  Explore my work
                </a>
                <a href="#contact" className="btn btn-line">
                  Start a project
                </a>
              </div>
              <button type="button" className="text-btn hero-pencil" onClick={takePencil}>
                Or pick up a pencil and draw on this page
              </button>
            </div>

            <div className="desk">
              <a href="#drawings" className="desk-sheet">
                <img
                  src="/drawings/rider.webp"
                  alt="Rider, a biro drawing by Naga on lined paper. See the drawings."
                  width="809"
                  height="1400"
                  fetchPriority="high"
                />
              </a>
              <a href={projectPath('notes')} className="desk-phone">
                <img
                  src="/projects/notes/notes-landing.webp"
                  alt="Notes, my study platform, on a phone. Read about it."
                  width="472"
                  height="1024"
                />
              </a>
              <p className="desk-note">My biro drawing, and Notes, my study platform.</p>
            </div>
          </div>
        </section>

        <section id="work" className="section container" aria-labelledby="work-title">
          <header className="section-head">
            <h2 id="work-title" className="section-title">Selected work</h2>
            <p>Things I designed and built. Open any screen to look closely.</p>
          </header>

          <div className="works">
            {FEATURED_PROJECTS.map((project) => (
              <Project key={project.id} project={project} onOpen={setView} />
            ))}
          </div>

          <div className="also">
            <h3 className="sub-title">Also built</h3>
            <ul>
              {OTHER_PROJECTS.map((item) => (
                <li key={item.id}>
                  {item.page ? <a href={projectPath(item.id)}>{item.name}</a> : <span>{item.name}</span>}
                  <p>{item.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="section about container" aria-labelledby="about-title">
          <h2 id="about-title" className="section-title">About</h2>
          <div className="about-grid">
            <div className="about-story">
              <p className="about-statement">
                I&rsquo;m Francis Efobi. Most people call me Naga. I write software, I study Marine Engineering, and I draw.
              </p>
              <p>
                My first program was a small Python script on my mum&rsquo;s old work computer, to tidy up her Excel sheets.
                Now I build web apps and Android apps.
              </p>
              <p>
                I start with the problem and the person who has it. I use AI to write code, and I test what it writes.
              </p>
              <p>I study at Nigeria Maritime University, and I&rsquo;m CTO (Product and Frontend) at Builditt Limited.</p>
              <p>
                <a href="/story" className="link">
                  Read the longer story
                </a>
              </p>
            </div>

            <div className="about-facts">
              <h3 className="sub-title">Right now</h3>
              <dl className="rows">
                {NOW.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="sub-title">What I work with</h3>
              <dl className="rows">
                {TOOLS.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <Drawings items={DRAWINGS} theme={theme} onOpen={setView} onPencil={takePencil} />

        <section id="contact" className="section contact container" aria-labelledby="contact-title">
          <h2 id="contact-title" className="contact-title">
            Have something you want built?
          </h2>
          <p className="contact-lead">
            Tell me the problem. I&rsquo;m open to freelance and contract work, collaborations and junior roles.
          </p>
          <div className="contact-actions">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Message me on WhatsApp
            </a>
            <div className="contact-email">
              <a href={`mailto:${EMAIL}`} className="link">
                {EMAIL}
              </a>
              <button type="button" className="text-btn" onClick={copyEmail} aria-live="polite">
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>
          <ul className="profiles">
            {PROFILES.map((p) => (
              <li key={p.label}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="link">
                  {p.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <SiteFooter shortcutLabel={shortcutLabel} home />

      <Lightbox view={view} onClose={closeView} />

      <CommandMenu
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={copyEmail}
        onPencil={takePencil}
      />

      {hasPencil && <Pencil active={isPencil} onPutDown={putPencilDown} theme={theme} page="all" />}

      <Toast message={toast} />
    </>
  );
}
