import { useCallback, useEffect, useRef, useState } from 'react';

const BRUSH = 30;

/** A drawing hidden under shading. Rub it (mouse or finger) or press the button to see it. */
import Heading from './Heading';

function Drawing({ item, paged, theme, onOpen, bare }) {
  // The first one is left uncovered, so visitors can see what is under the others.
  const [revealed, setRevealed] = useState(bare);
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const last = useRef(null);
  const moves = useRef(0);
  const covered = paged && !revealed;

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    const frame = frameRef.current;
    if (!canvas || !frame || !frame.clientWidth) return;
    const { clientWidth: w, clientHeight: h } = frame;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const styles = getComputedStyle(canvas);
    ctx.fillStyle = styles.getPropertyValue('--paper').trim();
    ctx.fillRect(0, 0, w, h);
    const graphite = styles.getPropertyValue('--graphite').trim();
    ctx.strokeStyle = graphite;
    ctx.lineWidth = 1;
    for (let x = -h; x < w; x += 7) {
      ctx.globalAlpha = 0.25 + Math.abs(Math.sin(x)) * 0.3;
      ctx.beginPath();
      ctx.moveTo(x, h);
      ctx.lineTo(x + h, 0);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = graphite;
    ctx.font = '600 15px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Rub side to side', w / 2, h / 2);
  }, []);

  useEffect(() => {
    if (!covered || !('ResizeObserver' in window)) return undefined;
    let size = '';
    const observer = new ResizeObserver(() => {
      const el = frameRef.current;
      const next = `${el.clientWidth}x${el.clientHeight}`;
      if (next !== size) {
        size = next;
        paint();
      }
    });
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, [covered, theme, paint]);

  const rub = (e) => {
    const canvas = canvasRef.current;
    const box = canvas.getBoundingClientRect();
    const to = [e.clientX - box.left, e.clientY - box.top];
    const from = last.current || to;
    last.current = to;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = BRUSH * 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(...from);
    ctx.lineTo(to[0] + 0.1, to[1]);
    ctx.stroke();

    moves.current += 1;
    if (moves.current % 8) return;
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 4 * 23) {
      total += 1;
      if (data[i] === 0) clear += 1;
    }
    if (clear / total > 0.45) setRevealed(true);
  };
  const lift = () => {
    last.current = null;
  };

  return (
    <figure className="drawing" style={{ '--ratio': item.width / item.height }}>
      <div ref={frameRef} className={`drawing-frame${revealed ? ' is-revealed' : ''}`}>
        <img
          src={item.src}
          alt={`${item.title}, a ${item.medium.toLowerCase()} drawing by Naga`}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
        />
        {paged && (
          <canvas
            ref={canvasRef}
            className="drawing-cover"
            aria-hidden="true"
            onPointerMove={covered ? rub : undefined}
            onPointerDown={lift}
            onPointerUp={lift}
            onPointerLeave={lift}
            onPointerCancel={lift}
          />
        )}
      </div>
      <figcaption>
        <span>{item.title}</span>
        <span>
          {item.medium}
          {item.year ? `, ${item.year}` : ''}
        </span>
      </figcaption>
      {paged && (
        <button type="button" className="drawing-btn" onClick={() => (revealed ? onOpen(item) : setRevealed(true))}>
          {revealed ? 'View larger' : 'Show me'}
          <span className="sr-only">: {item.title}</span>
        </button>
      )}
    </figure>
  );
}

export default function Drawings({ items, paged, main, theme, className = '' }) {
  const [open, setOpen] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (open && !dialogRef.current.open) dialogRef.current.showModal();
  }, [open]);

  if (!items.length) return null;
  return (
    <section id="drawings" data-view="drawings" className={`section container${className}`} aria-labelledby="drawings-title">
      <header className="section-head">
        <Heading main={main} id="drawings-title" className="section-title">Drawings</Heading>
        <p className="section-note">Biro on lined paper. Some of it is fan art.</p>
      </header>
      <div className="drawings-row">
        {items.map((d) => (
          <Drawing key={d.src} bare={d === items[0]} item={d} paged={paged} theme={theme} onOpen={setOpen} />
        ))}
      </div>
      <dialog ref={dialogRef} className="lightbox" aria-label={open?.title} onClose={() => setOpen(null)}>
        {open && (
          <form method="dialog">
            <img src={open.src} alt={open.title} width={open.width} height={open.height} />
            <button type="submit" className="btn btn-ghost">Close</button>
          </form>
        )}
      </dialog>
    </section>
  );
}
