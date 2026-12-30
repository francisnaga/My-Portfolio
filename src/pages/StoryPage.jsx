import { useSyncExternalStore } from 'react';
import SiteHeader from '../components/SiteHeader';
import CommandMenu from '../components/CommandMenu';
import Toast from '../components/Toast';
import Story from '../components/Story';
import { useTheme } from '../lib/theme';
import { usePortfolioChrome } from '../lib/usePortfolioChrome';

const subscribeNoop = () => () => {};

/** /story: the longer, walkable version of the About section. A plain list without JavaScript. */
export default function StoryPage() {
  const { theme, toggleTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const { isCmdOpen, setIsCmdOpen, toast, shortcutLabel, handleToggleTheme, copyEmail } = usePortfolioChrome({
    theme,
    toggleTheme,
    isProjectPage: true,
  });

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onMenu={() => setIsCmdOpen(true)}
        shortcutLabel={shortcutLabel}
      />

      <main id="main" tabIndex={-1} className="story-page">
        <header className="story-head container">
          <h1>The longer story</h1>
          <a href="/#about" className="link">
            Back to About
          </a>
        </header>
        <Story paged={hydrated} open />
      </main>

      <CommandMenu
        isOpen={isCmdOpen}
        onClose={() => setIsCmdOpen(false)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onCopyEmail={copyEmail}
        isProjectPage
      />

      <Toast message={toast} />
    </>
  );
}
