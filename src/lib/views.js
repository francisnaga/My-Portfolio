import { useEffect, useState, useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

/**
 * The home page shows one view at a time: you open it, it is revealed.
 * Without JavaScript, or when the visitor asks for it, everything is one ordinary page.
 */
const VIEWS = { '': 'home', '#top': 'home', '#work': 'work', '#about': 'story', '#drawings': 'drawings', '#contact': 'contact' };
const EVENT = 'viewchange';

function subscribe(onChange) {
  const events = [EVENT, 'hashchange', 'popstate'];
  events.forEach((name) => window.addEventListener(name, onChange));
  return () => events.forEach((name) => window.removeEventListener(name, onChange));
}
const subscribeNoop = () => () => {};

/** Switch view, with a circle that opens from wherever the visitor clicked. */
function go(hash, origin) {
  const target = hash === '#top' ? '' : hash;
  if (target === window.location.hash) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const apply = () => {
    flushSync(() => {
      window.history.pushState(null, '', target || window.location.pathname);
      window.dispatchEvent(new Event(EVENT));
    });
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
  };
  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    apply();
    return;
  }
  const root = document.documentElement;
  root.style.setProperty('--ox', `${origin?.x ?? window.innerWidth / 2}px`);
  root.style.setProperty('--oy', `${origin?.y ?? window.innerHeight / 3}px`);
  root.classList.add('revealing');
  document.startViewTransition(apply).finished.finally(() => root.classList.remove('revealing'));
}

/** For shortcuts and the command menu: open the view, or scroll to it on the one-page layout. */
export function openSection(id) {
  if (document.documentElement.classList.contains('views')) go(`#${id}`);
  else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export function useViews() {
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const hash = useSyncExternalStore(subscribe, () => window.location.hash, () => '');
  const [onePage, setOnePage] = useState(false);
  const paged = hydrated && !onePage;

  useEffect(() => {
    document.documentElement.classList.toggle('views', paged);
    // A direct link such as /#about has already made the browser scroll down the long page.
    const toTop = () => window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    if (paged && window.location.hash in VIEWS) {
      toTop();
      if (document.readyState !== 'complete') window.addEventListener('load', toTop, { once: true });
    }
    return () => {
      window.removeEventListener('load', toTop);
      document.documentElement.classList.remove('views');
    };
  }, [paged]);

  useEffect(() => {
    if (!paged) return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      const href = link?.getAttribute('href');
      if (!link || !(href in VIEWS)) return;
      e.preventDefault();
      const box = link.getBoundingClientRect();
      go(href, { x: e.clientX || box.left + box.width / 2, y: e.clientY || box.top + box.height / 2 });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [paged]);

  return { view: VIEWS[hash] ?? 'home', paged, onePage, setOnePage };
}
