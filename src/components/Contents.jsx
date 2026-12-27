import { useState } from 'react';
import StoryDrawing from './StoryDrawings';
import { DRAWINGS } from '../data/drawings';
import { FEATURED_PROJECTS } from '../data/projects';

const ENTRIES = [
  { href: '#work', label: 'Work', note: 'things you can try', peek: 'work' },
  { href: '#about', label: 'Story', note: 'walk it with me', peek: 'story' },
  ...(DRAWINGS.length ? [{ href: '#drawings', label: 'Drawings', note: 'rub to see', peek: 'art' }] : []),
  { href: '#contact', label: 'Write to me', note: 'email or WhatsApp', peek: null },
];

/** The contents page of the book. Pointing at a line slips a picture of it out beside the list. */
export default function Contents() {
  const [peek, setPeek] = useState(null);
  const screen = FEATURED_PROJECTS[0].screens?.[0];
  return (
    <nav className="contents" aria-label="Contents" onPointerLeave={() => setPeek(null)}>
      <ul>
        {ENTRIES.map((e) => (
          <li key={e.href}>
            <a href={e.href} onPointerEnter={() => setPeek(e.peek)} onFocus={() => setPeek(e.peek)} onBlur={() => setPeek(null)}>
              <span className="contents-label">{e.label}</span>
              <span className="contents-dots" aria-hidden="true" />
              <span className="contents-note">{e.note}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="peek" aria-hidden="true">
        <div className={`peek-card${peek === 'work' ? ' is-up' : ''}`}>
          {screen && <img src={screen.src} width="472" height="1024" alt="" loading="lazy" />}
        </div>
        <div className={`peek-card peek-paper${peek === 'story' ? ' is-up' : ''}`}>
          <StoryDrawing id="house" />
        </div>
        {DRAWINGS.length > 0 && (
          <div className={`peek-card${peek === 'art' ? ' is-up' : ''}`}>
            <img src="/drawings/rider-peek.webp" width="360" height="624" alt="" loading="lazy" />
          </div>
        )}
      </div>
    </nav>
  );
}
