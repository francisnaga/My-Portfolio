import { useCallback, useEffect, useRef, useState } from 'react';
import StoryDrawing from './StoryDrawings';

const CHAPTERS = [
  {
    id: 'house',
    title: 'Primary 2',
    body: 'The first drawings I remember making: Ben 10, and the house we were living in. Cartoon characters followed. That\u2019s how drawing started.',
    drawing: 'A child\u2019s drawing of a house with the sun out.',
  },
  {
    id: 'mum',
    title: 'Mum\u2019s computer',
    body: 'She had an old PC for her civil service work. I watched wildlife videos on it, Nature Wild especially, and built my first thing there: a small Python script that helped with her Excel sheets, fixing capital letters and the like.',
    drawing: 'An old computer monitor showing a spreadsheet, with a name being capitalised.',
  },
  {
    id: 'name',
    title: 'A new name',
    body: 'Secondary school is where I became Naga. Francis Chibundo Efobi is still on the official papers.',
    drawing: 'A school exercise book labelled Naga. Subject: software. Class: still learning.',
  },
  {
    id: 'engine',
    title: 'Batteries and propellers',
    body: 'I \u201cborrowed\u201d batteries from other people\u2019s rechargeable lamps, took propellers off fans and made my own hand-held fans. The lamp owners were not consulted. I also had a go at a carton generator with lights, and a moving car.',
    drawing: 'A three-blade fan propeller wired to a battery.',
  },
  {
    id: 'code',
    title: 'My own computer',
    body: 'My parents got me one in senior secondary. I copied code from CodePen, later asked ChatGPT for it, then fought with whatever came out until I understood it. My first project from coding lessons, a music player, was lost when that machine died.',
    drawing: 'A pencil sketch of a laptop with lines of code, one of them circled.',
  },
  {
    id: 'build',
    title: 'Now',
    body: 'I study Marine Engineering at Nigeria Maritime University and build software alongside it. I\u2019m also CTO (Product & Frontend) at Builditt Limited. Even the name tag on my uniform says Naga.',
    photo: '/story/nametag.webp',
    drawing: 'A white NMU uniform with shoulder boards and a name tag reading E. F. NAGA.',
  },
  {
    id: 'pencil',
    title: 'Pencil, again',
    body: 'I lost the passion for drawing around SS2. Debbie lit it up again.',
    drawing: 'A shaded sphere and a pencil.',
  },
];

function Page({ chapter, className, label }) {
  if (chapter.photo) {
    return (
      <img className={`story-photo ${className}`} src={chapter.photo} alt={label} width="737" height="840" loading="lazy" />
    );
  }
  return <StoryDrawing id={chapter.id} label={label} className={className} />;
}

/**
 * A sketchbook you turn one page at a time (buttons, dots, arrow keys or swipe).
 * On the one-page layout, and without JavaScript, every page is listed.
 */
export default function Story({ paged, open }) {
  const [page, setPage] = useState(0);
  const swipe = useRef(null);
  const last = CHAPTERS.length - 1;
  const rootRef = useRef(null);
  const turn = useCallback(
    (to) => {
      setPage(Math.max(0, Math.min(last, to)));
      // Keep the new drawing in view if the reader had scrolled past the top of the book.
      if (rootRef.current?.getBoundingClientRect().top < 0) {
        rootRef.current.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    },
    [last]
  );

  useEffect(() => {
    if (!paged || !open) return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
      if (e.key === 'ArrowRight') setPage((p) => Math.min(last, p + 1));
      if (e.key === 'ArrowLeft') setPage((p) => Math.max(0, p - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paged, open, last]);

  const onPointerDown = (e) => {
    swipe.current = e.pointerType === 'mouse' ? null : [e.clientX, e.clientY];
  };
  const onPointerUp = (e) => {
    if (!swipe.current || !paged) return;
    const dx = e.clientX - swipe.current[0];
    const dy = e.clientY - swipe.current[1];
    swipe.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) turn(page + (dx < 0 ? 1 : -1));
  };

  const drawn = (i) => (paged && open && i === page ? 'is-drawn' : '');

  return (
    <div ref={rootRef} className={`story${paged ? ' is-book' : ''}`} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      {paged && (
        <div className="story-stage" aria-hidden="true">
          <div className="paper">
            {CHAPTERS.map((c, i) => (
              <Page key={c.id} chapter={c} label="" className={`stage-sketch${i === page ? ' is-shown' : ''} ${drawn(i)}`} />
            ))}
          </div>
        </div>
      )}

      <ol className="story-chapters">
        {CHAPTERS.map((c, i) => (
          <li key={c.id} data-chapter={c.id} className={`chapter${i === page ? ' is-current' : ''}`}>
            <div className="paper chapter-paper">
              <Page chapter={c} label={c.drawing} className={drawn(i)} />
            </div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </li>
        ))}
      </ol>

      {paged && (
        <div className="story-controls">
          <button type="button" className="btn btn-ghost" onClick={() => turn(page - 1)} disabled={page === 0}>
            Back
          </button>
          <div className="story-dots">
            {CHAPTERS.map((c, i) => (
              <button
                key={c.id}
                type="button"
                className="story-dot"
                aria-label={`Page ${i + 1}: ${c.title}`}
                aria-current={i === page ? 'step' : undefined}
                onClick={() => turn(i)}
              />
            ))}
          </div>
          {page < last ? (
            <button type="button" className="btn btn-solid" onClick={() => turn(page + 1)}>
              Turn the page
            </button>
          ) : (
            <a href="#drawings" className="btn btn-solid">
              See the drawings
            </a>
          )}
          <span className="story-count" aria-live="polite">
            page {page + 1} of {CHAPTERS.length}
          </span>
        </div>
      )}
    </div>
  );
}
