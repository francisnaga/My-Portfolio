import { useCallback, useEffect, useId, useRef, useState } from 'react';

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- The first script: fix the capital letters in a sheet ---------- */
const START = ['ada obi', 'emeka eze', 'tari dokubo'];
const titleCase = (text) => text.replace(/(^|[\s'-])(\p{L})/gu, (_, gap, letter) => gap + letter.toUpperCase());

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

/* ---------- A stand-in for the music player: two tiny loops made in the browser ---------- */
const STEP = 0.24;
const TRACKS = [
  { name: 'attempt_one', notes: [392, 0, 523, 494, 392, 0, 330, 392, 440, 0, 587, 523, 440, 392, 330, 0] },
  { name: 'attempt_two', notes: [262, 330, 392, 330, 294, 370, 440, 370, 247, 294, 392, 294, 262, 330, 523, 0] },
];

export function Player({ active }) {
  const [track, setTrack] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);
  const timer = useRef(0);
  const nodes = useRef([]);

  const silence = useCallback(() => {
    window.clearTimeout(timer.current);
    nodes.current.forEach((node) => node.stop());
    nodes.current = [];
  }, []);

  const loop = useCallback(function play(index) {
    const ctx = audio.current;
    nodes.current = [];
    TRACKS[index].notes.forEach((frequency, i) => {
      if (!frequency) return;
      const at = ctx.currentTime + 0.05 + i * STEP;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = frequency;
      gain.gain.setValueAtTime(0.045, at);
      gain.gain.exponentialRampToValueAtTime(0.001, at + STEP * 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(at);
      osc.stop(at + STEP);
      nodes.current.push(osc);
    });
    timer.current = window.setTimeout(() => play(index), TRACKS[index].notes.length * STEP * 1000);
  }, []);

  const start = (index) => {
    silence();
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    audio.current ||= new Context();
    audio.current.resume();
    loop(index);
    setPlaying(true);
  };
  const stop = useCallback(() => {
    silence();
    setPlaying(false);
  }, [silence]);

  // Turning the page or leaving the story stops the music.
  if (!active && playing) setPlaying(false);
  useEffect(() => {
    if (!active) silence();
  }, [active, silence]);
  useEffect(() => silence, [silence]);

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
