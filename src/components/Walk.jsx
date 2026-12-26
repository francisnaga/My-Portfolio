import { useCallback, useEffect, useRef, useState } from 'react';
import Walker from './Walker';

/** How much page scroll it takes to walk from one place to the next, in stage heights. */
const STRIDE = 0.9;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
// Slow down near each place so it is easy to stop there, without ever feeling stuck.
const linger = (v) => {
  const i = Math.floor(v);
  const f = v - i;
  return i + 0.35 * f + 0.65 * f * f * (3 - 2 * f);
};

export default function Walk({ chapters, open, onRead, renderArt }) {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const walker = useRef(null);
  const goal = useRef(0);
  const at = useRef(0);
  const frame = useRef(0);
  const hold = useRef(0);
  const swipe = useRef(null);
  const [near, setNear] = useState(0);
  const [seen, setSeen] = useState(1);
  const [onStage, setOnStage] = useState(true);
  const last = chapters.length - 1;

  const stride = () => (stageRef.current?.clientHeight || window.innerHeight) * STRIDE;
  // Page scroll position at which the stage first sticks under the header.
  const startY = () => {
    const top = parseFloat(getComputedStyle(stageRef.current).top) || 0;
    return trackRef.current.getBoundingClientRect().top + window.scrollY - top;
  };

  useEffect(() => {
    if (!open) return undefined;
    const stage = stageRef.current;

    const paint = () => {
      const diff = goal.current - at.current;
      const moving = Math.abs(diff) > 0.002;
      at.current = moving ? at.current + diff * 0.16 : goal.current;
      const p = at.current;
      stage.style.setProperty('--p', p.toFixed(4));
      // You grow up on the way.
      const i = Math.floor(p);
      const next = chapters[Math.min(last, i + 1)].size;
      walker.current.style.setProperty('--size', (chapters[i].size + (next - chapters[i].size) * (p - i)).toFixed(3));
      stage.classList.toggle('is-walking', moving);
      if (moving) stage.classList.toggle('is-back', diff < 0);
      setNear(Math.round(p));
      setSeen((s) => Math.max(s, Math.floor(p + 0.6) + 1));
      frame.current = moving ? window.requestAnimationFrame(paint) : 0;
    };

    const read = () => {
      const from = window.scrollY - startY();
      goal.current = linger(clamp(from / stride(), 0, last));
      setOnStage(from < last * stride() + window.innerHeight * 0.5);
      frame.current ||= window.requestAnimationFrame(paint);
    };

    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => {
      window.removeEventListener('scroll', read);
      window.removeEventListener('resize', read);
      window.cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [open, chapters, last]);

  const walkTo = useCallback(
    (i) => {
      window.scrollTo({ top: startY() + clamp(i, 0, last) * stride(), behavior: 'smooth' });
    },
    [last]
  );

  // Holding a button keeps walking; a tap or the keyboard goes to the next place.
  const release = () => {
    window.cancelAnimationFrame(hold.current);
    hold.current = 0;
  };
  useEffect(() => release, []);
  const held = useRef(false);
  const press = (dir) => (e) => {
    if (e.button !== 0) return;
    held.current = false;
    const began = performance.now();
    let then = began;
    const step = (now) => {
      if (now - began > 220) {
        held.current = true;
        window.scrollBy({ top: dir * (now - then) * 0.9, behavior: 'instant' });
      }
      then = now;
      hold.current = window.requestAnimationFrame(step);
    };
    release();
    hold.current = window.requestAnimationFrame(step);
  };
  const click = (dir) => (e) => {
    // detail is 0 for keyboard activation, which never follows a hold.
    if (e.detail === 0 || !held.current) walkTo(near + dir);
    held.current = false;
  };
  const walkButton = (dir) => ({
    onPointerDown: press(dir),
    onPointerUp: release,
    onPointerLeave: release,
    onPointerCancel: release,
    onClick: click(dir),
    onContextMenu: (e) => e.preventDefault(),
  });

  useEffect(() => {
    if (!open || !onStage) return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
      if (e.target.closest?.('input, textarea')) return;
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      walkTo(Math.round(goal.current) + dir);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onStage, walkTo]);

  // Sideways swipes walk too.
  const onPointerDown = (e) => {
    swipe.current = e.pointerType === 'mouse' || e.target.closest('input, canvas, button, a') ? null : [e.clientX, e.clientY];
  };
  const onPointerUp = (e) => {
    if (!swipe.current) return;
    const dx = e.clientX - swipe.current[0];
    const dy = e.clientY - swipe.current[1];
    swipe.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) walkTo(near + (dx < 0 ? 1 : -1));
  };

  return (
    <div ref={trackRef} className="walk" style={{ '--places': last, '--stride': STRIDE }}>
      <div ref={stageRef} className="stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <nav className="walk-map" aria-label="Places in the story">
          {chapters.map((c, i) => (
            <button key={c.id} type="button" aria-current={i === near ? 'step' : undefined} className={i < seen ? 'is-seen' : undefined} onClick={() => walkTo(i)}>
              <span>{c.short}</span>
            </button>
          ))}
        </nav>

        <div className="hills" aria-hidden="true" />

        <div className="world">
          {chapters.map((c, i) => (
            <section key={c.id} className={`place place-${c.id}${i === near ? ' is-here' : ''}${i < seen ? ' is-seen' : ''}`} style={{ '--i': i }} inert={i !== near}>
              <div className="say">
                <h3>{c.title}</h3>
                {c.lines.map((line, n) => (
                  <p key={line} style={{ '--n': n }}>
                    {line}
                  </p>
                ))}
                {c.hint && (
                  <p className="say-hint" style={{ '--n': c.lines.length }}>
                    {c.hint}
                  </p>
                )}
                {c.id === 'draw' && (
                  <p className="say-links" style={{ '--n': c.lines.length }}>
                    <a href="#drawings">See my drawings</a>
                    <a href="#contact">Write to me</a>
                  </p>
                )}
              </div>
              <div className="thing">{renderArt(c.id, { active: i === near && open && onStage, seen: i < seen })}</div>
              {c.id === 'mum' && (
                <svg className="birds" viewBox="0 0 120 50" aria-hidden="true">
                  <path d="M4 22 Q12 12 20 22 Q28 12 36 22" />
                  <path d="M52 36 Q58 28 64 36 Q70 28 76 36" />
                  <path d="M84 12 Q90 4 96 12 Q102 4 108 12" />
                </svg>
              )}
              {c.id === 'now' && (
                <svg className="boat" viewBox="0 0 160 74" aria-hidden="true">
                  <path d="M10 40 L150 40 L128 60 L36 60 Z M58 40 L58 20 L104 20 L104 40 M82 20 L82 4 L98 10 L82 14 M4 68 q10 -7 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" />
                </svg>
              )}
            </section>
          ))}
        </div>

        <div className="ground" aria-hidden="true" />
        <div ref={walker} className="walker">
          <Walker uniform={near >= 4} pencil={near >= last} />
        </div>

        <div className="walk-controls">
          <button type="button" className="walk-btn" aria-label="Walk back" disabled={near === 0} {...walkButton(-1)}>
            ←
          </button>
          <button type="button" className="walk-btn walk-forward" disabled={near === last} {...walkButton(1)}>
            Walk →
          </button>
          <span className="walk-tip">{near === 0 ? 'Scroll to walk' : ''}</span>
          <button type="button" className="pencil-btn" onClick={onRead}>
            Just read it
          </button>
        </div>

        <p className="sr-only" aria-live="polite">
          {chapters[near].title}
        </p>
      </div>
    </div>
  );
}
