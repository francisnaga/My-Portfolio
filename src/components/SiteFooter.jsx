const CURRENT_YEAR = new Date().getFullYear();

export default function SiteFooter({ shortcutLabel, home = false }) {
  return (
    <footer className="site-footer container">
      <span suppressHydrationWarning>&copy; {CURRENT_YEAR} Francis Efobi (Naga)</span>
      <span className="footer-hint" aria-hidden="true">
        Press <kbd>{shortcutLabel}</kbd> for the menu
      </span>
      {home ? <a href="#top">Back to top</a> : <a href="/">Back to the home page</a>}
    </footer>
  );
}
