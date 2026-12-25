import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import { EMAIL } from './contact';

const subscribeNoop = () => () => {};
const getClientShortcut = () =>
  /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '') ? '⌘K' : 'Ctrl K';
const getServerShortcut = () => 'Ctrl K';

/** Shared chrome state: Cmd/Ctrl+K palette, keyboard shortcuts, clipboard copy, and live toast. */
export function usePortfolioChrome({ theme, toggleTheme, isProjectPage = false, onPencil }) {
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState('');
  const shortcutLabel = useSyncExternalStore(subscribeNoop, getClientShortcut, getServerShortcut);
  const toastTimerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2200);
  }, []);

  const handleToggleTheme = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    toggleTheme();
    showToast(`Switched to ${next} theme`);
  }, [theme, toggleTheme, showToast]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      showToast(`Copied ${EMAIL}`);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, [showToast]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen((v) => !v);
        return;
      }

      if (isCmdOpen) return;

      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || document.activeElement?.isContentEditable) {
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === '/') {
        e.preventDefault();
        setIsCmdOpen(true);
      } else if (key === 't') {
        e.preventDefault();
        handleToggleTheme();
      } else if (key === 'r') {
        e.preventDefault();
        window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
      } else if (!isProjectPage && key === 'w') {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
      } else if (!isProjectPage && key === 'd') {
        document.getElementById('drawings')?.scrollIntoView({ behavior: 'smooth' });
      } else if (!isProjectPage && key === 'a') {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      } else if (key === 'p' && onPencil) {
        e.preventDefault();
        onPencil();
      } else if (!isProjectPage && key === 'c') {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCmdOpen, handleToggleTheme, isProjectPage, onPencil]);

  return {
    isCmdOpen,
    setIsCmdOpen,
    copied,
    toast,
    shortcutLabel,
    handleToggleTheme,
    copyEmail,
  };
}
