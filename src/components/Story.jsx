import { useEffect, useRef, useState } from 'react';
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
    body: 'I study Marine Engineering at Nigeria Maritime University and build software alongside it. I\u2019m also CTO (Product & Frontend) at Builditt Limited. I still like knowing how a thing works before deciding how it should look.',
    drawing: 'Three rough app screens joined by arrows.',
  },
  {
    id: 'pencil',
    title: 'Pencil, again',
    body: 'I lost the passion for drawing around SS2. It\u2019s back. Someone lit it up again.',
    drawing: 'A shaded sphere and a pencil.',
  },
];

/** Sketchbook story: the drawing follows the chapter being read. Fully drawn without JavaScript. */
export default function Story() {
  const [active, setActive] = useState(CHAPTERS[0].id);
  const [isLive, setIsLive] = useState(false);
  const [seen, setSeen] = useState(() => new Set());
  const rootRef = useRef(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const chapters = rootRef.current.querySelectorAll('[data-chapter]');

    // Which chapter is in the middle of the screen (drives the desktop page).
    const middle = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.dataset.chapter);
        });
      },
      { rootMargin: '-48% 0px -48% 0px' }
    );
    // Which chapters have been reached at all (drives the inline drawings on phones).
    const reached = new IntersectionObserver(
      (entries) => {
        const ids = entries.filter((e) => e.isIntersecting).map((e) => e.target.dataset.chapter);
        if (ids.length) {
          setSeen((prev) => new Set([...prev, ...ids]));
          setIsLive(true);
        }
      },
      { rootMargin: '0px 0px -30% 0px' }
    );
    // Arm the draw-in only once the story is close, so it is never blank beforehand.
    const near = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsLive(true);
          near.disconnect();
        }
      },
      { rootMargin: '0px 0px 25% 0px' }
    );

    chapters.forEach((el) => {
      middle.observe(el);
      reached.observe(el);
    });
    near.observe(rootRef.current);
    return () => {
      middle.disconnect();
      reached.disconnect();
      near.disconnect();
    };
  }, []);

  const page = CHAPTERS.findIndex((c) => c.id === active) + 1;

  return (
    <div ref={rootRef} className={`story${isLive ? ' is-live' : ''}`}>
      <div className="story-stage" aria-hidden="true">
        <div className="paper">
          {CHAPTERS.map((c) => (
            <StoryDrawing
              key={c.id}
              id={c.id}
              label=""
              className={`stage-sketch${active === c.id ? ' is-shown is-drawn' : ''}`}
            />
          ))}
          <span className="paper-page">
            page {page} of {CHAPTERS.length}
          </span>
        </div>
      </div>

      <ol className="story-chapters">
        {CHAPTERS.map((c) => (
          <li key={c.id} data-chapter={c.id} className={`chapter${active === c.id ? ' is-current' : ''}`}>
            <div className="paper chapter-paper">
              <StoryDrawing id={c.id} label={c.drawing} className={seen.has(c.id) ? 'is-drawn' : ''} />
            </div>
            <h3>{c.title}</h3>
            <p>{c.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
