import { useEffect, useState } from 'react';

/** A small bar in thumb reach on phones, shown between the opening screen and the contact section. */
export default function Dock() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const ends = ['top', 'contact'].map((id) => document.getElementById(id)).filter(Boolean);
    const seen = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setShow(seen.size === 0);
      // A sliver of the opening screen left under the header does not count as being on it.
    }, { rootMargin: '-40% 0px 0px 0px' });
    ends.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`dock${show ? ' is-shown' : ''}`} aria-label="Quick links">
      <a href="#work">Work</a>
      <a href="#about">About</a>
      <a href="#contact" className="dock-cta">Start a project</a>
    </nav>
  );
}
