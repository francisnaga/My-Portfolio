/** Scroll to a section of the home page (used by shortcuts and the command menu). */
export function openSection(id) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
}
