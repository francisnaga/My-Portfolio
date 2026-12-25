import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { FEATURED_PROJECTS } from '../data/projects';
import { projectPath } from '../routes';
import { EMAIL } from '../lib/contact';
import { DRAWINGS } from '../data/drawings';

let cachedDisplayTransitionSupport;
function canTransitionDisplay() {
  if (cachedDisplayTransitionSupport !== undefined) return cachedDisplayTransitionSupport;
  if (typeof window === 'undefined' || !window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedDisplayTransitionSupport;
}

function supportsTopLayerExit() {
  return Boolean(typeof window !== 'undefined' && window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

/** Accessible Ctrl/Cmd+K command launcher built on native top-layer <dialog>. */
export default function CommandMenu({
  isOpen,
  onClose,
  theme,
  onToggleTheme,
  onCopyEmail,
  onPencil,
  isProjectPage = false,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef(null);
  const inputRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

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
      ...(DRAWINGS.length ? [{ id: 'sec-drawings', label: 'Drawings', hash: '#drawings', hint: 'D' }] : []),
      { id: 'sec-about', label: 'About', hash: '#about', hint: 'A' },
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
          document.getElementById(sec.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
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
      ...(onPencil
        ? [{
            id: 'act-pencil',
            group: 'Actions',
            label: 'Pick up the pencil',
            hint: 'P',
            meta: 'Draw on the page',
            keywords: 'pencil draw doodle sketch',
            run: () => onPencil(),
          }]
        : []),
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Resume PDF',
        hint: 'R',
        meta: 'PDF',
        keywords: 'resume cv pdf experience',
        run: () => window.open('/resume.pdf', '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...projectItems, ...sectionItems, ...actionItems];
  }, [theme, onToggleTheme, onCopyEmail, onPencil, isProjectPage]);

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

  const animateCloseDialog = useCallback(async (dialog) => {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const animations = dialog.getAnimations?.({ subtree: true }) || [];
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 400)),
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    if (dialog.open) dialog.close();
  }, []);

  const requestClose = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  const execute = useCallback(
    (item) => {
      if (!item) return;
      requestClose();
      item.run();
    },
    [requestClose]
  );

  // Sync React isOpen prop with native <dialog> top-layer showModal() / close().
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (isOpen) {
      dialog.removeAttribute('data-closing');
      if (!dialog.open) {
        dialog.showModal();
        window.requestAnimationFrame(() => inputRef.current?.focus());
      }
    } else if (dialog.open) {
      animateCloseDialog(dialog);
    }
    return undefined;
  }, [isOpen, animateCloseDialog]);

  // Native Esc / cancel / light-dismiss listeners + Safari fallback for `closedby="any"`.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    const handleCancel = (e) => {
      e.preventDefault();
      requestClose();
    };

    const handleClose = () => {
      setQuery('');
      setActiveIndex(0);
      onCloseRef.current();
    };

    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('close', handleClose);

    if ('closedBy' in HTMLDialogElement.prototype) {
      return () => {
        dialog.removeEventListener('cancel', handleCancel);
        dialog.removeEventListener('close', handleClose);
      };
    }

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const handlePointerDown = (e) => {
      pressedOutside = dialog.open && isOutside(e);
    };
    const handlePointerUp = (e) => {
      if (pressedOutside && dialog.open && isOutside(e)) {
        requestClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);

    return () => {
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [requestClose]);

  const onInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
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

  return (
    <dialog
      ref={dialogRef}
      className="cmd-dialog"
      aria-labelledby="cmd-title"
      closedby="any"
    >
      <h2 id="cmd-title" className="sr-only">
        Quick navigation and actions
      </h2>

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
        <label htmlFor="cmd-search-input" className="sr-only">
          Filter projects, sections, or actions
        </label>
        <input
          id="cmd-search-input"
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
          autoFocus
        />
        <button type="button" className="cmd-esc" onClick={requestClose} aria-label="Close quick menu">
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
    </dialog>
  );
}
