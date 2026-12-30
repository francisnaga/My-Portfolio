import { useCallback, useEffect, useRef, useState } from 'react';

const BRUSH = 30;

/** One drawing. Shown by default; when covered, rub it (mouse or finger) or press the button. */
function Drawing({ item, covered, theme, onReveal, onOpen }) {
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const last = useRef(null);
  const moves = useRef(0);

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
    ctx.font = "600 15px 'Instrument Sans Variable', sans-serif";
    ctx.textAlign = 'center';
    ctx.fillText('Rub to reveal', w / 2, h / 2);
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
    if (clear / total > 0.45) onReveal(item.src);
  };
  const lift = () => {
    last.current = null;
  };

  return (
    <figure className="drawing" style={{ '--ratio': item.width / item.height }}>
      <div ref={frameRef} className="drawing-frame">
        <img
          src={item.src}
          alt={`${item.title}, a ${item.medium.toLowerCase()} drawing by Naga`}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
        />
        {covered && (
          <canvas
            ref={canvasRef}
            className="drawing-cover"
            aria-hidden="true"
            onPointerMove={rub}
            onPointerDown={lift}
            onPointerUp={lift}
            onPointerLeave={lift}
            onPointerCancel={lift}
          />
        )}
      </div>
      <figcaption>
        <span>{item.title}</span>
        <button type="button" className="text-btn" onClick={() => (covered ? onReveal(item.src) : onOpen(item))}>
          {covered ? 'Show me' : 'View larger'}
          <span className="sr-only">: {item.title}</span>
        </button>
      </figcaption>
    </figure>
  );
}

export default function Drawings({ items, theme, onOpen, onPencil }) {
  const [hidden, setHidden] = useState(false);
  const [found, setFound] = useState([]);

  if (!items.length) return null;

  const toggle = () => {
    setFound([]);
    setHidden((v) => !v);
  };

  return (
    <section id="drawings" className="section drawings container" aria-labelledby="drawings-title">
      <div className="drawings-intro">
        <h2 id="drawings-title" className="section-title">Drawings</h2>
        <p>
          Biro on lined paper. The first things I remember drawing are Ben 10 and the house we lived in. I stopped for a
          while in secondary school, and I&rsquo;m drawing again. Some of these are fan art.
        </p>
        <div className="drawings-actions">
          <button type="button" className="text-btn" onClick={onPencil}>
            Draw on this page
          </button>
          <button type="button" className="text-btn" onClick={toggle} aria-pressed={hidden}>
            {hidden ? 'Uncover them' : 'Cover them and rub to reveal'}
          </button>
        </div>
      </div>
      <div className="drawings-row">
        {items.map((item) => (
          <Drawing
            key={item.src}
            item={item}
            theme={theme}
            covered={hidden && !found.includes(item.src)}
            onReveal={(src) => setFound((all) => [...all, src])}
            onOpen={(d) =>
              onOpen({ label: d.title, images: [{ src: d.src, alt: d.title, width: d.width, height: d.height }] })
            }
          />
        ))}
      </div>
    </section>
  );
}
