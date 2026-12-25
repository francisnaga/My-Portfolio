import React from 'react';

export default function Drawings({ items }) {
  if (!items.length) return null;
  return (
    <section id="drawings" className="section container" aria-labelledby="drawings-title">
      <header className="section-head">
        <h2 id="drawings-title" className="section-title">Drawings</h2>
      </header>
      <div className="drawings-grid">
        {items.map((d) => (
          <figure key={d.src} className="drawing">
            <img
              src={d.src}
              alt={`${d.title}, ${d.medium.toLowerCase()} drawing`}
              width={d.width}
              height={d.height}
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              <span>{d.title}</span>
              <span>{d.medium} · {d.year}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
