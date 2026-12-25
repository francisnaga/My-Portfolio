import { useCallback, useEffect, useRef } from 'react';

/**
 * A pencil for the whole page. Strokes are stored relative to the page (x from its centre),
 * so they stay put while scrolling and survive a window resize.
 */
export default function Pencil({ active, onPutDown, theme }) {
  const canvasRef = useRef(null);
  const strokes = useRef([]);
  const current = useRef(null);
  const frame = useRef(0);

  const draw = useCallback(() => {
    frame.current = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const ratio = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = getComputedStyle(canvas).color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const dx = width / 2 - window.scrollX;
    const dy = -window.scrollY;
    strokes.current.forEach((points) => {
      // Two thin, slightly offset passes read more like graphite than one flat line.
      [
        { offset: 0, alpha: 0.85, size: 1.5 },
        { offset: 0.9, alpha: 0.35, size: 1.1 },
      ].forEach(({ offset, alpha, size }) => {
        ctx.globalAlpha = alpha;
        ctx.lineWidth = size;
        ctx.beginPath();
        points.forEach(([x, y], i) => {
          if (i === 0) ctx.moveTo(x + dx + offset, y + dy + offset);
          ctx.lineTo(x + dx + offset, y + dy + offset);
        });
        ctx.stroke();
      });
    });
    ctx.globalAlpha = 1;
  }, []);

  const schedule = useCallback(() => {
    if (!frame.current) frame.current = window.requestAnimationFrame(draw);
  }, [draw]);

  useEffect(() => {
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [schedule]);

  useEffect(() => {
    schedule();
  }, [theme, active, schedule]);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onPutDown();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, onPutDown]);

  const point = (e) => [
    e.clientX + window.scrollX - document.documentElement.clientWidth / 2,
    e.clientY + window.scrollY,
  ];

  const start = (e) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    current.current = [point(e)];
    strokes.current.push(current.current);
    schedule();
  };
  const move = (e) => {
    if (!current.current) return;
    current.current.push(point(e));
    schedule();
  };
  const end = () => {
    current.current = null;
  };
  const rubOut = () => {
    strokes.current = [];
    schedule();
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className={`pencil-canvas${active ? ' is-active' : ''}`}
        aria-hidden="true"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      />
      {active && (
        <div className="pencil-bar" role="toolbar" aria-label="Pencil">
          <span>Draw anywhere. It&rsquo;s your copy of the page.</span>
          <button type="button" onClick={rubOut}>Rub out</button>
          <button type="button" onClick={onPutDown}>Put it down</button>
        </div>
      )}
    </>
  );
}
