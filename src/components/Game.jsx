import { useCallback, useEffect, useRef, useState } from 'react';
import GameScenery from './GameScenery';
import { OldSheet, SketchPad } from './Toys';
import { useTune } from '../lib/useTune';
import { END_X, ITEMS, KEYS, MIN_X, NAMES, PLACES, SPACING, START_X, clamp, jump, limit, placeAt, pressed, sizeAt, step, touches } from '../lib/game';

const START = { x: START_X, y: 0, vy: 0 };
const NONE = Array(PLACES).fill(false);

export default function Game({ chapters, open, onRead }) {
  const worldRef = useRef(null);
  const svgRef = useRef(null);
  const figureRef = useRef(null);
  const limbs = useRef({});
  const cloudsRef = useRef(null);
  const body = useRef(START);
  const facing = useRef(1);
  const keys = useRef({ left: false, right: false });
  const goal = useRef(null);
  const view = useRef({ vw: 600, vh: 300, floor: 34 });
  const frame = useRef(0);
  const then = useRef(0);
  const stride = useRef(0);

  const [place, setPlace] = useState(0);
  const [done, setDone] = useState(NONE);
  const [got, setGot] = useState(() => new Set());
  const [named, setNamed] = useState(0);
  const [night, setNight] = useState(false);
  const [panel, setPanel] = useState(null);
  const [blocked, setBlocked] = useState(false);
  const { playing, start, stop, prime } = useTune(open && place === 3);

  // The loop reads the latest state through refs, so it never has to restart.
  const live = useRef({});
  useEffect(() => {
    live.current = { done, got, playing, place };
  });

  const finish = useCallback((i) => setDone((d) => (d[i] ? d : d.map((v, k) => k === i || v))), []);

  const draw = useCallback((moving) => {
    const svg = svgRef.current;
    if (!svg) return;
    const b = body.current;
    const { vw, vh, floor } = view.current;
    const size = sizeAt(b.x);
    const camera = clamp(b.x - vw * 0.36, MIN_X - 60, Math.max(MIN_X - 60, END_X + 90 - vw));
    svg.setAttribute('viewBox', `${camera.toFixed(1)} ${(floor - vh).toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
    cloudsRef.current?.setAttribute('transform', `translate(${(camera * 0.6).toFixed(1)} ${Math.max(floor - vh, -270).toFixed(1)})`);
    figureRef.current?.setAttribute('transform', `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) scale(${(size * facing.current).toFixed(3)} ${size.toFixed(3)})`);
    const air = b.y < 0;
    const swing = moving && !air ? Math.sin(stride.current / 13) * 26 : 0;
    const { legA, legB, armA, armB } = limbs.current;
    legA?.setAttribute('transform', `rotate(${air ? 34 : swing} 0 -38)`);
    legB?.setAttribute('transform', `rotate(${air ? -34 : -swing} 0 -38)`);
    armA?.setAttribute('transform', `rotate(${air ? 120 : -swing} 0 -66)`);
    armB?.setAttribute('transform', `rotate(${air ? -120 : swing} 0 -66)`);
  }, []);

  const collect = useCallback(
    (item) => {
      live.current.got = new Set(live.current.got).add(item.id);
      setGot((g) => {
        if (g.has(item.id)) return g;
        const next = new Set(g).add(item.id);
        if (ITEMS.filter((i) => i.place === item.place).every((i) => next.has(i.id))) finish(item.place);
        return next;
      });
    },
    [finish]
  );

  const press = useCallback(
    (key) => {
      if (key.id === 'enter') {
        finish(1);
        setNamed((n) => (n >= NAMES.length ? 0 : n));
        NAMES.forEach((_, i) => window.setTimeout(() => setNamed(i + 1), 300 * (i + 1)));
      } else {
        finish(3);
        if (live.current.playing) stop();
        else start(0);
      }
    },
    [finish, start, stop]
  );

  const tick = useCallback(
    function loop(now) {
      // Keep real time on slow phones, in small steps so nothing is jumped through.
      let left = Math.min(0.1, Math.max(0, (now - then.current) / 1000));
      then.current = now;
      const before = body.current;
      let next = before;
      let stopped = false;
      do {
        const dt = Math.min(left, 1 / 60);
        left -= dt;
        let dir = (keys.current.right ? 1 : 0) - (keys.current.left ? 1 : 0);
        const target = goal.current;
        if (!dir && target) {
          const gap = target.x - next.x;
          if (Math.abs(gap) > 4) dir = Math.sign(gap);
          else {
            if (target.jump) next = jump(next);
            goal.current = null;
          }
        }
        if (dir) facing.current = dir;
        next = step(next, dir, dt, limit(live.current.done));
        if (next.blocked) {
          stopped = true;
          goal.current = null;
        }
        ITEMS.forEach((item) => {
          if (!live.current.got.has(item.id) && touches(next, item)) collect(item);
        });
        KEYS.forEach((key) => {
          if (pressed(next, key)) press(key);
        });
      } while (left > 0.0001);
      stride.current += Math.abs(next.x - before.x);
      body.current = next;
      setBlocked(stopped);

      setPlace(placeAt(next.x));
      const moving = Math.abs(next.x - before.x) > 0.01;
      draw(moving);
      // A held key or button keeps the loop alive even when this frame moved nothing.
      const busy = moving || next.y < 0 || next.vy < 0 || goal.current || keys.current.left || keys.current.right;
      frame.current = busy ? window.requestAnimationFrame(loop) : 0;
      if (!busy) draw(false);
    },
    [collect, press, draw]
  );

  const wake = useCallback(() => {
    if (frame.current) return;
    // A frame's timestamp can be earlier than now, so start one frame back.
    then.current = performance.now() - 16;
    frame.current = window.requestAnimationFrame(tick);
  }, [tick]);

  const hop = useCallback(() => {
    if (live.current.place === 3) prime();
    body.current = jump(body.current);
    wake();
  }, [wake, prime]);

  const hold = useCallback(
    (side, on) => {
      keys.current[side] = on;
      if (on) goal.current = null;
      wake();
    },
    [wake]
  );

  const teleport = (i) => {
    goal.current = null;
    setDone((d) => d.map((v, k) => v || k < i));
    body.current = { ...START, x: i === 0 ? START_X : i * SPACING - 130 };
    facing.current = 1;
    setPlace(i);
    setPanel(null);
    setBlocked(false);
    draw(false);
  };

  // Fit the world to whatever room the screen leaves for it.
  useEffect(() => {
    const el = worldRef.current;
    const fit = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const short = h < 280;
      let vh = short ? 215 : 300;
      let vw = (vh * w) / h;
      if (vw < 300) {
        vw = 300;
        vh = (vw * h) / w;
      }
      view.current = { vw, vh, floor: short ? 32 : 34 };
      draw(false);
    };
    fit();
    if (!('ResizeObserver' in window)) return undefined;
    const observer = new ResizeObserver(fit);
    observer.observe(el);
    return () => observer.disconnect();
  }, [draw]);

  // Redraw after anything that changes what the figure wears or where it can go.
  useEffect(() => {
    draw(Boolean(frame.current));
  });

  useEffect(
    () => () => {
      window.cancelAnimationFrame(frame.current);
      frame.current = 0;
    },
    []
  );

  useEffect(() => {
    const release = () => {
      keys.current = { left: false, right: false };
    };
    if (!open) {
      release();
      return undefined;
    }
    const onScreen = () => {
      const box = worldRef.current?.getBoundingClientRect();
      return box && box.top < window.innerHeight * 0.6 && box.bottom > window.innerHeight * 0.3;
    };
    const down = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
      if (e.key === 'Escape') setPanel(null);
      if (e.target.closest?.('input, textarea') || !onScreen()) return;
      const onControl = e.target.closest?.('button, a');
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        hold(e.key === 'ArrowLeft' ? 'left' : 'right', true);
      } else if (e.key === 'ArrowUp' || (e.key === ' ' && !onControl)) {
        e.preventDefault();
        if (!e.repeat) hop();
      }
    };
    const up = (e) => {
      if (e.key === 'ArrowLeft') keys.current.left = false;
      if (e.key === 'ArrowRight') keys.current.right = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', release);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', release);
    };
  }, [open, hold, hop]);

  // Tap the world to walk there; tap a thing to go and jump for it.
  const pointer = useRef(null);
  const onPointerDown = (e) => {
    pointer.current = [e.clientX, e.clientY];
  };
  const onPointerUp = (e) => {
    const from = pointer.current;
    pointer.current = null;
    if (!from || Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 12) return;
    const thing = e.target.closest('[data-go]');
    if (e.target.closest('[data-action="house"]') && done[0]) return;
    const box = svgRef.current.getBoundingClientRect();
    const [left] = svgRef.current.getAttribute('viewBox').split(' ').map(Number);
    const x = thing ? Number(thing.dataset.go) : left + ((e.clientX - box.left) / box.width) * view.current.vw;
    if (place === 3) prime();
    goal.current = { x, jump: Boolean(thing?.dataset.jump) };
    wake();
  };

  const pad = (side) => ({
    onPointerDown: (e) => {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      hold(side, true);
    },
    onPointerUp: () => hold(side, false),
    onPointerCancel: () => hold(side, false),
    onLostPointerCapture: () => hold(side, false),
    // Keyboard "click" has no pointer, so give it a short stroll.
    onClick: (e) => {
      if (e.detail !== 0) return;
      goal.current = { x: body.current.x + (side === 'left' ? -90 : 90) };
      wake();
    },
    onContextMenu: (e) => e.preventDefault(),
  });

  const chapter = chapters[place];
  const complete = done[place];
  const count = done.filter(Boolean).length;

  return (
    <div className="game">
      <nav className="game-map" aria-label="Places in the story">
        {chapters.map((c, i) => (
          <button key={c.id} type="button" aria-current={i === place ? 'step' : undefined} className={done[i] ? 'is-done' : undefined} onClick={() => teleport(i)}>
            <span>{c.short}</span>
          </button>
        ))}
      </nav>

      <div className="game-say" aria-live="polite">
        <h2>{chapter.title}</h2>
        <div className="game-lines">
          {chapter.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
        <p className={`game-task${blocked && !complete ? ' is-nudge' : ''}`}>
          <span>{complete ? chapter.after : chapter.task}</span>
          {!complete && (
            <button type="button" onClick={() => finish(place)}>
              Skip
            </button>
          )}
          {complete && chapter.id === 'mum' && (
            <button type="button" onClick={() => setPanel('sheet')}>
              Type your own
            </button>
          )}
          {complete && chapter.id === 'draw' && (
            <>
              <button type="button" onClick={() => setPanel('pad')}>
                Draw
              </button>
              <a href="#drawings">See mine</a>
              <a href="#contact">Write to me</a>
            </>
          )}
        </p>
      </div>

      <div ref={worldRef} className="game-world" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
        <svg ref={svgRef} viewBox="-260 -266 600 300" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <g ref={cloudsRef} className="g-clouds">
            {[40, 420, 830, 1260].map((x) => (
              <path key={x} d={`M${x} 46 q10 -16 28 -8 q12 -18 34 -4 q22 -4 22 12 q-42 6 -84 0 z`} />
            ))}
          </g>
          <path className="g-line" d={`M${MIN_X - 400} 0 L${END_X + 900} 0`} />
          <path className="g-ticks" d={`M${MIN_X - 400} 8 L${END_X + 900} 8`} />
          <GameScenery done={done} got={got} named={named} night={night} playing={playing} onHouse={() => done[0] && setNight((v) => !v)} />
          <g ref={figureRef} className="g-figure">
            <circle cx="0" cy="-91" r="13" />
            <path d="M0 -78 L0 -38" />
            <path ref={(el) => (limbs.current.armA = el)} d="M0 -66 L-15 -42" />
            <g ref={(el) => (limbs.current.armB = el)}>
              <path d="M0 -66 L15 -42" />
              {got.has('pencil') && <path className="thin" d="M11 -34 L23 -58 L26 -62 L27 -57 L15 -33 Z" />}
            </g>
            <path ref={(el) => (limbs.current.legA = el)} d="M0 -38 L-11 0 L-17 0" />
            <path ref={(el) => (limbs.current.legB = el)} d="M0 -38 L11 0 L17 0" />
            {done[4] && place >= 4 && <path className="thin" d="M-9 -68 L-3 -71 M3 -71 L9 -68 M-4 -56 L4 -56" />}
          </g>
        </svg>

        {panel && (
          <div className="game-panel" role="group" aria-label={panel === 'sheet' ? 'The names sheet' : 'A blank page'} onPointerDown={(e) => e.stopPropagation()} onPointerUp={(e) => e.stopPropagation()}>
            <button type="button" className="game-close" onClick={() => setPanel(null)}>
              Close
            </button>
            {panel === 'sheet' ? <OldSheet /> : <SketchPad />}
          </div>
        )}
      </div>

      <div className="game-controls">
        <button type="button" className="game-btn" aria-label="Walk left" {...pad('left')}>
          ←
        </button>
        <button type="button" className="game-btn" aria-label="Walk right" {...pad('right')}>
          →
        </button>
        <span className="game-info">
          <span>{count} of {PLACES}</span>
          <span className="game-keys">arrows to walk, space to jump</span>
          <button type="button" onClick={onRead}>
            Just read it
          </button>
        </span>
        <button
          type="button"
          className="game-btn game-jump"
          onPointerDown={(e) => {
            if (e.button === 0) hop();
          }}
          onClick={(e) => {
            if (e.detail === 0) hop();
          }}
        >
          Jump
        </button>
      </div>
    </div>
  );
}
