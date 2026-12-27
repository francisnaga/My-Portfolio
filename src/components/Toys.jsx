import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { TRACKS, useTune } from '../lib/useTune';
import { titleCase } from '../lib/titleCase';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- The first script: fix the capital letters in a sheet ---------- */
const START = ['ada obi', 'emeka eze', 'tari dokubo'];

export function OldSheet() {
  const [cells, setCells] = useState(START);
  const [status, setStatus] = useState('Type any names in lower case, then run it.');
  const timers = useRef([]);
  const id = useId();

  const stop = () => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  };
  useEffect(() => stop, []);

  const run = () => {
    stop();
    const target = cells.map(titleCase);
    const changed = target.filter((t, i) => t !== cells[i]).length;
    const done = () => setStatus(changed ? `Done. ${changed} ${changed === 1 ? 'name' : 'names'} fixed.` : 'Nothing to fix.');
    if (calm()) {
      setCells(target);
      done();
      return;
    }
    setStatus('Running…');
    target.forEach((value, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setCells((now) => now.map((cell, k) => (k === i ? value : cell)));
          if (i === target.length - 1) done();
        }, 350 * (i + 1))
      );
    });
  };

  return (
    <div className="pc">
      <div className="pc-bar">
        <span>names.xls</span>
        <span aria-hidden="true">_ □ ×</span>
      </div>
      {cells.map((value, i) => (
        <div className="pc-row" key={i}>
          <span aria-hidden="true">{i + 1}</span>
          <input
            aria-label={`Name ${i + 1}`}
            value={value}
            maxLength={30}
            autoComplete="off"
            autoCapitalize="off"
            spellCheck="false"
            onChange={(e) => {
              stop();
              setCells((now) => now.map((cell, k) => (k === i ? e.target.value : cell)));
              setStatus('Ready.');
            }}
          />
        </div>
      ))}
      <code className="pc-code">name = name.title()</code>
      <div className="pc-actions">
        <button type="button" onClick={run}>
          Run script
        </button>
        <button
          type="button"
          onClick={() => {
            stop();
            setCells(START);
            setStatus('Back to how it was.');
          }}
        >
          Reset
        </button>
      </div>
      <p className="pc-status" id={id} aria-live="polite">
        {status}
      </p>
    </div>
  );
}

/* ---------- A stand-in for the music player ---------- */
export function Player({ active }) {
  const [track, setTrack] = useState(0);
  const { playing, start, stop } = useTune(active);

  const change = () => {
    const next = (track + 1) % TRACKS.length;
    setTrack(next);
    if (playing) start(next);
  };

  return (
    <div className={`player${playing ? ' is-playing' : ''}`}>
      <p className="player-name">{TRACKS[track].name}</p>
      <div className="player-bars" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} style={{ '--i': i }} />
        ))}
      </div>
      <div className="player-actions">
        <button type="button" onClick={() => (playing ? stop() : start(track))}>
          {playing ? 'Stop' : 'Play'}
        </button>
        <button type="button" onClick={change}>
          Next
        </button>
      </div>
    </div>
  );
}

/* ---------- A blank page to draw on ---------- */
export function SketchPad() {
  const canvasRef = useRef(null);
  const strokes = useRef([]);
  const current = useRef(null);
  const [used, setUsed] = useState(false);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    const ctx = canvas.getContext('2d');
    ctx.scale(ratio, ratio);
    ctx.strokeStyle = getComputedStyle(canvas).color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    strokes.current.forEach((points) => {
      ctx.beginPath();
      points.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x * w, y * h));
      ctx.lineTo(points[points.length - 1][0] * w + 0.1, points[points.length - 1][1] * h);
      ctx.stroke();
    });
  }, []);

  useEffect(() => {
    if (!('ResizeObserver' in window)) return undefined;
    const observer = new ResizeObserver(draw);
    observer.observe(canvasRef.current);
    const themes = new MutationObserver(draw);
    themes.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      observer.disconnect();
      themes.disconnect();
    };
  }, [draw]);

  const point = (e) => {
    const box = canvasRef.current.getBoundingClientRect();
    return [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height];
  };
  const down = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    current.current = [point(e)];
    strokes.current.push(current.current);
    setUsed(true);
    draw();
  };
  const move = (e) => {
    if (!current.current) return;
    current.current.push(point(e));
    draw();
  };
  const up = () => {
    current.current = null;
  };

  return (
    <div className="pad">
      <canvas ref={canvasRef} aria-label="A blank page to draw on" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
      {!used && <span className="pad-hint" aria-hidden="true">your turn</span>}
      <button
        type="button"
        onClick={() => {
          strokes.current = [];
          setUsed(false);
          draw();
        }}
      >
        Rub out
      </button>
    </div>
  );
}
