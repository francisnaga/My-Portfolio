import { useState, useSyncExternalStore } from 'react';
import StoryDrawing from './StoryDrawings';
import { OldSheet, Player, SketchPad } from './Toys';
import Walk from './Walk';

const CHAPTERS = [
  {
    id: 'house',
    title: 'Primary 2',
    short: 'Primary 2',
    lines: ['Come on. It starts here.', 'The first drawings I remember making were Ben 10 and the house we were living in.'],
    hint: 'Tap the house.',
    size: 0.58,
  },
  {
    id: 'mum',
    title: 'Mum\u2019s computer',
    short: 'Mum\u2019s PC',
    lines: ['An old PC for her civil service work. I watched Nature Wild on it, a lot.', 'Then I built my first thing: a small Python script for her Excel sheets.'],
    hint: 'The idea, rebuilt. Run it.',
    size: 0.68,
  },
  {
    id: 'name',
    title: 'A new name',
    short: 'Naga',
    lines: ['Secondary school is where I became Naga.', 'Official papers still say Francis Chibundo Efobi.'],
    hint: 'Tap the book to write it again.',
    size: 0.8,
  },
  {
    id: 'code',
    title: 'My own computer',
    short: 'My PC',
    lines: ['Senior secondary. My parents got me one.', 'CodePen, then ChatGPT, then fighting the code until I understood it.', 'My first coding-lesson project was a music player. It died with that machine.'],
    hint: 'This one is a small stand-in.',
    size: 0.9,
  },
  {
    id: 'now',
    title: 'Nigeria Maritime University',
    short: 'NMU',
    lines: ['Marine Engineering, with software alongside it. CTO at Builditt Limited.', 'Even the uniform says Naga.'],
    size: 1,
  },
  {
    id: 'draw',
    title: 'I draw',
    short: 'I draw',
    lines: ['Biro, mostly, on whatever is lined.', 'Your turn.'],
    size: 1,
  },
];

function Art({ id, active, seen }) {
  const [night, setNight] = useState(false);
  const [round, setRound] = useState(0);

  if (id === 'mum') return <OldSheet />;
  if (id === 'code') return <Player active={active} />;
  if (id === 'draw') return <SketchPad />;
  if (id === 'now') {
    return (
      <div className="snapshot">
        <img
          src="/story/nametag.webp"
          alt="A white NMU uniform with shoulder boards and a name tag reading E. F. NAGA."
          width="737"
          height="840"
          loading="lazy"
        />
      </div>
    );
  }

  const house = id === 'house';
  return (
    <button
      type="button"
      className={`scenery${night ? ' is-night' : ''}`}
      aria-label={
        house
          ? `A child\u2019s drawing of a house, ${night ? 'at night. Bring back the sun' : 'with the sun out. Switch to night'}`
          : 'An exercise book labelled Naga. Write the name again'
      }
      onClick={() => (house ? setNight((v) => !v) : setRound((v) => v + 1))}
    >
      <StoryDrawing key={`${round}-${seen}`} id={id} night={night} className={seen ? 'is-drawn' : ''} />
    </button>
  );
}

const reducedQuery = '(prefers-reduced-motion: reduce)';
function subscribeMotion(onChange) {
  const query = window.matchMedia(reducedQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/**
 * A walk through the chapters. Readers who prefer less motion, the one-page layout
 * and visitors without JavaScript get the same chapters as an ordinary list.
 */
export default function Story({ paged, open }) {
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(reducedQuery).matches, () => false);
  const [reading, setReading] = useState(false);
  const canWalk = paged && !reduced;

  if (canWalk && !reading) {
    return <Walk chapters={CHAPTERS} open={open} onRead={() => setReading(true)} renderArt={(id, state) => <Art id={id} {...state} />} />;
  }

  return (
    <div className="story">
      {canWalk && (
        <button type="button" className="pencil-btn story-back" onClick={() => setReading(false)}>
          Walk it instead
        </button>
      )}
      <ol className="story-chapters">
        {CHAPTERS.map((c) => (
          <li key={c.id} className="chapter">
            <div className="chapter-art">
              <Art id={c.id} active={open} seen />
            </div>
            <div className="chapter-text">
              <h3>{c.title}</h3>
              {c.lines.map((line) => (
                <p key={line}>{line}</p>
              ))}
              {c.hint && <p className="chapter-hint">{c.hint}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
