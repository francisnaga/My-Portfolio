import StoryDrawing from './StoryDrawings';
import { DRAWINGS } from '../data/drawings';

/** The four things on the desk. Each one opens into its own view. */
export default function Doors() {
  return (
    <nav className="doors" aria-label="Open a section">
      <a className="door" href="#about">
        <span className="door-peek door-paper" aria-hidden="true">
          <StoryDrawing id="house" label="" />
        </span>
        <span className="door-title">The story</span>
        <span className="door-note">Seven pages, from Primary 2</span>
      </a>
      <a className="door" href="#work">
        <span className="door-peek door-phone" aria-hidden="true">
          <img src="/projects/notes/notes-landing.webp" alt="" />
        </span>
        <span className="door-title">The work</span>
        <span className="door-note">Things you can poke at</span>
      </a>
      {DRAWINGS.length > 0 && (
        <a className="door" href="#drawings">
          <span className="door-peek door-art" aria-hidden="true">
            <img src={DRAWINGS[0].src} alt="" />
          </span>
          <span className="door-title">Drawings</span>
          <span className="door-note">Rub them into view</span>
        </a>
      )}
      <a className="door" href="#contact">
        <span className="door-peek door-letter" aria-hidden="true">
          <svg viewBox="0 0 120 80" fill="none">
            <path d="M8 12 L112 10 L113 70 L9 72 Z" />
            <path className="door-flap" d="M8 12 L61 46 L112 10" />
          </svg>
        </span>
        <span className="door-title">Say hello</span>
        <span className="door-note">Write to me</span>
      </a>
    </nav>
  );
}
