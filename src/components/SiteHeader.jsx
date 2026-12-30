import { useEffect, useRef, useState } from 'react';
import Logo from './Logo';
import ThemeToggle from './ThemeToggle';
import CommandButton from './CommandButton';

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'drawings', label: 'Drawings' },
  { id: 'contact', label: 'Contact' },
];

/** The same header on every page. `home` is true on the page that holds the sections. */
export default function SiteHeader({ home = false, theme, onToggleTheme, onMenu, shortcutLabel }) {
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const base = home ? '' : '/';

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      burgerRef.current?.focus();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const links = (className) => (
    <>
      {SECTIONS.map(({ id, label }) => (
        <a key={id} href={`${base}#${id}`} className={className} onClick={() => setOpen(false)}>
          {label}
        </a>
      ))}
      <a href="/resume.html" target="_blank" rel="noopener noreferrer" className={className} onClick={() => setOpen(false)}>
        Resume
      </a>
    </>
  );

  return (
    <header className="site-header">
      <div className="header-inner container">
        <a href={home ? '#top' : '/'} className="brand" aria-label={home ? 'Naga, back to top' : 'Naga, home'}>
          <Logo size={26} />
          <span>Naga</span>
        </a>

        <div className="header-right">
          <nav className="nav-links" aria-label="Primary">
            {links('nav-link')}
          </nav>
          <CommandButton onClick={onMenu} shortcutLabel={shortcutLabel} />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            ref={burgerRef}
            type="button"
            className="icon-btn hamburger"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span className={`burger${open ? ' is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile">
          {links('mobile-nav-link')}
        </nav>
      )}
    </header>
  );
}
