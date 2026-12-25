import { useEffect, useRef, useState } from 'react';
import StoryDrawing from './StoryDrawings';

const CHAPTERS = [
  {
    id: 'name',
    title: 'The name came first',
    body: 'Francis Chibundo Efobi on paper. Naga to the people who\u2019ve known me since secondary school. It stuck well enough to end up in the address bar.',
    drawing: 'A school exercise book labelled Naga. Subject: software. Class: still learning.',
  },
  {
    id: 'engine',
    title: 'Engines',
    body: 'I study Marine Engineering at Nigeria Maritime University. I like knowing how a thing works before deciding how it should look.',
    drawing: 'A technical drawing of a three-blade ship propeller.',
  },
  {
    id: 'code',
    title: 'Then there\u2019s code',
    body: 'I hold NIIT international certificates in Web Development and Python. Certificates show I studied it. The projects show what I did with it.',
    drawing: 'A pencil sketch of a laptop with lines of code, one of them circled.',
  },
  {
    id: 'build',
    title: 'Problems, then screens',
    body: 'Past questions that open when the power drops. A check on what an AI claims a legal document says. A prototype that puts sensor readings on the machine itself. I\u2019m also CTO (Product & Frontend) at Builditt Limited.',
    drawing: 'Three rough app screens joined by arrows.',
  },
  {
    id: 'pencil',
    title: 'Away from the screen',
    body: 'I draw. Pencil mostly, shaded, no colour. There is no undo button, which is probably good for me.',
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
