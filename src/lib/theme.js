import { useCallback, useSyncExternalStore } from 'react';

// The theme lives on <html data-theme>. The server render assumes 'dark'; the client re-syncs after hydration.
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  return () => observer.disconnect();
}
const getTheme = () => document.documentElement.getAttribute('data-theme') || 'dark';
const getServerTheme = () => 'dark';

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme, getServerTheme);
  const toggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be unavailable in private mode; the toggle still works.
    }
  }, [theme]);
  return { theme, toggleTheme };
}
