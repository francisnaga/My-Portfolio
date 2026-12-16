import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { FEATURED_PROJECTS } from '../data/projects';
import { projectPath } from '../routes';
import { EMAIL, buildittLink } from '../lib/contact';

/** Accessible Ctrl/Cmd+K command launcher shared across home and project pages. */
export default function CommandMenu({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
  isProjectPage = false,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const previousFocusRef = useRef(null);

  const items = useMemo(() => {
    const projectItems = FEATURED_PROJECTS.map((p, idx) => ({
      id: `project-${p.id}`,
      group: 'Case Studies',
      label: p.name,
      meta: `${String(idx + 1).padStart(2, '0')} · ${p.platform}`,
      keywords: `${p.name} ${p.headline} ${p.stack.join(' ')}`.toLowerCase(),
      run: () => {
        window.location.href = projectPath(p.id);
      },
    }));

    const sectionItems = [
      { id: 'sec-work', label: 'Selected work', hash: '#work', hint: 'W' },
      { id: 'sec-about', label: 'About & Stack', hash: '#about', hint: 'A' },
      { id: 'sec-builditt', label: 'Builditt Limited', hash: '#builditt' },
      { id: 'sec-capabilities', label: 'Capabilities', hash: '#capabilities' },
      { id: 'sec-contact', label: 'Contact', hash: '#contact', hint: 'C' },
    ].map((sec) => ({
      id: sec.id,
      group: 'Sections',
      label: sec.label,
      hint: isProjectPage ? undefined : sec.hint,
      meta: isProjectPage ? `/${sec.hash}` : sec.hash,
      keywords: `${sec.label} ${sec.hash}`.toLowerCase(),
      run: () => {
        if (isProjectPage) {
          window.location.href = `/${sec.hash}`;
        } else {
          const target = document.getElementById(sec.hash.slice(1));
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      },
    }));

    const actionItems = [
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme',
        hint: 'T',
        meta: 'Appearance',
        keywords: 'theme dark light appearance mode',
        run: () => onToggleTheme(),
      },
      {
        id: 'act-copy',
        group: 'Actions',
        label: `Copy email (${EMAIL})`,
        meta: 'Clipboard',
        keywords: 'email mail contact copy clipboard',
        run: () => onCopyEmail(),
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume PDF',
        hint: 'R',
        meta: 'PDF',
        keywords: 'resume cv pdf experience',
        run: () => window.open('/resume.pdf', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-builditt',
        group: 'Actions',
        label: 'Message Builditt on WhatsApp',
        meta: 'External',
        keywords: 'whatsapp builditt hire contract project',
        run: () => window.open(buildittLink(), '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...projectItems, ...sectionItems, ...actionItems];
  }, [theme, onToggleTheme, onCopyEmail, isProjectPage]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : -1;

  const closeAndRestore = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  const execute = useCallback(
    (item) => {
      if (!item) return;
      closeAndRestore();
      item.run();
    },
    [closeAndRestore]
  );

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => {
        window.cancelAnimationFrame(frame);
        document.body.style.overflow = prevOverflow;
        if (previousFocusRef.current && typeof previousFocusRef.current.focus === 'function') {
          previousFocusRef.current.focus({ preventScroll: true });
        }
      };
    }
    return undefined;
  }, [isOpen]);

  const onInputKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      closeAndRestore();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filtered.length > 0) setActiveIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter' && safeIndex >= 0) {
      e.preventDefault();
      execute(filtered[safeIndex]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="cmd-backdrop"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeAndRestore();
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation and actions"
      >
        <div className="cmd-input-wrap">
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
            className="cmd-search-icon"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onInputKeyDown}
            placeholder="Jump to project, section, or action..."
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-listbox"
            aria-activedescendant={safeIndex >= 0 ? filtered[safeIndex].id : undefined}
            aria-autocomplete="list"
          />
          <button type="button" className="cmd-esc" onClick={closeAndRestore} aria-label="Close menu">
            <kbd>Esc</kbd>
          </button>
        </div>

        <div id="cmd-listbox" role="listbox" className="cmd-list" aria-label="Commands">
          {filtered.length === 0 ? (
            <p className="cmd-empty">No matching projects or actions.</p>
          ) : (
            filtered.map((item, idx) => {
              const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
              const isSelected = idx === safeIndex;
              return (
                <React.Fragment key={item.id}>
                  {showGroup && <div className="cmd-group">{item.group}</div>}
                  <button
                    id={item.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`cmd-item${isSelected ? ' is-selected' : ''}`}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => execute(item)}
                  >
                    <span className="cmd-item-label">{item.label}</span>
                    <span className="cmd-item-right">
                      {item.meta && <span className="cmd-item-meta">{item.meta}</span>}
                      {item.hint && <kbd className="cmd-kbd">{item.hint}</kbd>}
                    </span>
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>

        <div className="cmd-foot" aria-hidden="true">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> select
          </span>
          <span>
            <kbd>Esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
