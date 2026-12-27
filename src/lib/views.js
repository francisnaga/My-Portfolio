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

/** Switch view, turning to it like a page. */
function go(hash) {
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
  root.classList.add('turning');
  document.startViewTransition(apply).finished.finally(() => root.classList.remove('turning'));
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
    // Before hydration finishes, leave the class that index.html set.
    if (!hydrated) return undefined;
    const root = document.documentElement;
    root.classList.add('hydrated');
    root.removeAttribute('data-start');
    root.classList.toggle('views', paged);
    // A direct link such as /#about has already made the browser scroll down the long page.
    const toTop = () => window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    if (paged && window.location.hash in VIEWS) {
      toTop();
      if (document.readyState !== 'complete') window.addEventListener('load', toTop, { once: true });
    }
    return () => {
      window.removeEventListener('load', toTop);
      root.classList.remove('views');
    };
  }, [hydrated, paged]);

  useEffect(() => {
    if (!paged) return undefined;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      const href = link?.getAttribute('href');
      if (!link || !(href in VIEWS)) return;
      e.preventDefault();
      go(href);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [paged]);

  return { view: VIEWS[hash] ?? 'home', paged, onePage, setOnePage };
}
