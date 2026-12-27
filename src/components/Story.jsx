import { useState, useSyncExternalStore } from 'react';
import StoryDrawing from './StoryDrawings';
import { OldSheet, Player, SketchPad } from './Toys';
import Game from './Game';

const CHAPTERS = [
  {
    id: 'house',
    task: 'Jump and grab the crayon.',
    after: 'Your house draws itself. Tap it for night.',
    title: 'Primary 2',
    short: 'Primary 2',
    lines: ['Come on. It starts here.', 'The first drawings I remember making were Ben 10 and the house we were living in.'],
    hint: 'Tap the house.',
  },
  {
    id: 'mum',
    task: 'Jump on the enter key to run the script.',
    after: 'Names fixed.',
    title: 'Mum\u2019s computer',
    short: 'Mum\u2019s PC',
    lines: ['An old PC for her civil service work. I watched Nature Wild on it, a lot.', 'Then I built my first thing: a small Python script for her Excel sheets.'],
    hint: 'The idea, rebuilt. Run it.',
  },
  {
    id: 'name',
    task: 'Jump for the four letters.',
    after: 'That\u2019s the name.',
    title: 'A new name',
    short: 'Naga',
    lines: ['Secondary school is where I became Naga.', 'Official papers still say Francis Chibundo Efobi.'],
    hint: 'Tap the book to write it again.',
  },
  {
    id: 'code',
    task: 'Jump on the play key. It has sound.',
    after: 'Jump on it again to stop.',
    title: 'My own computer',
    short: 'My PC',
    lines: ['Senior secondary. My parents got me one.', 'CodePen, then ChatGPT, then fighting the code until I understood it.', 'My first coding-lesson project was a music player. It died with that machine.'],
    hint: 'This one is a small stand-in.',
  },
  {
    id: 'now',
    task: 'Jump for your name tag.',
    after: 'Uniform on.',
    title: 'Nigeria Maritime University',
    short: 'NMU',
    lines: ['Marine Engineering, with software alongside it. CTO at Builditt Limited.', 'Even the uniform says Naga.'],
  },
  {
    id: 'draw',
    task: 'Pick up the pencil.',
    after: 'Your turn.',
    title: 'I draw',
    short: 'I draw',
    lines: ['Biro, mostly, on whatever is lined.'],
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
    return <Game chapters={CHAPTERS} open={open} onRead={() => setReading(true)} />;
  }

  return (
    <div className="story">
      {canWalk && (
        <button type="button" className="pencil-btn story-back" onClick={() => setReading(false)}>
          Play it instead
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
