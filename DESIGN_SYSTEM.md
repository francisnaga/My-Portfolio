# Naga Portfolio: Design System & Site Spec

> **Brand name:** Naga (shown as "Naga" in the header and hero; "Francis Naga" stays in SEO metadata). Company: **Builditt Limited** (CTO, Product & Frontend).
> **Production URL:** https://www.francisnaga.site/
> **Repository:** https://github.com/francisnaga/My-Portfolio
> **Last updated:** December 2026

This document describes the site as it is built today. If the code and this file disagree, the code wins; fix the file.

---

## 1. Identity

- **Voice:** calm, direct, practical. Focused tools and products, no buzzwords, no template talk.
- **Look:** minimal, warm neutrals, generous whitespace, soft rounded cards and pill buttons. Content first; no decorative effects beyond subtle hover and reveal states.
- **Themes:** dark and light, both supported. The first visit follows the OS setting (`prefers-color-scheme`); the toggle (or the `T` key) saves the choice in `localStorage`. An inline script in `index.html` sets `data-theme` on `<html>` before paint to avoid a flash.

### Logo
`src/components/Logo.jsx`: the "interlocking keels" mark on a 100x100 viewBox. Props: `size`, `className`, `variant` (`mono` uses `currentColor`; `duotone` uses `--fg` and `--muted`).

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" role="img" aria-label="Naga logo">
  <path d="M16 16H38V48L58 74L42 84H16V16Z" fill="currentColor" />
  <path d="M84 84H62V52L42 26L58 16H84V84Z" fill="currentColor" />
</svg>
```

Static assets in `public/`: `favicon.svg`, `logo.svg`, `logo-white.svg`, `og-image.png` (1200x630).

---

## 2. Design tokens (`src/index.css`)

| Token | Dark | Light | Use |
| :--- | :--- | :--- | :--- |
| `--bg` | `#121211` | `#faf9f6` | Page background |
| `--bg-raised` | `#1a1a19` | `#ffffff` | Cards |
| `--fg` | `#f5f4f1` | `#151514` | Text |
| `--muted` | `#a4a29d` | `#64625d` | Secondary text |
| `--faint` | `#8e8c87` | `#6e6b66` | Meta text |
| `--line` / `--line-strong` | `#262624` / `#3a3936` | `#e8e6e1` / `#d3d0ca` | Borders |
| `--btn-bg` / `--btn-fg` | `#f5f4f1` / `#121211` | `#151514` / `#faf9f6` | Solid buttons |

- **Fonts:** Inter (400, 500, 600, 700) for text; JetBrains Mono (400, 500) via `--mono` for small technical labels. Loaded from Google Fonts with `display=swap`.
- **Layout:** `.container` max width `68rem`; reading text max `40rem`; sticky header `64px` (`58px` under 680px).
- **Shape:** cards `14px` radius, buttons and tags are pills (`999px`), card images `12px`.
- **Motion:** easing `cubic-bezier(0.22, 1, 0.36, 1)`; short hover lifts; everything is switched off under `prefers-reduced-motion`.
- **Breakpoints:** 860px (grids collapse to one column) and 680px (hamburger nav, full-width buttons).

---

## 3. Page structure (`src/App.jsx`)

One page, sections in this order:

1. **Header:** logo + name, nav (Work, About, Builditt, Capabilities, Contact, Resume), command menu trigger (`Cmd/Ctrl+K`), theme toggle, mobile menu.
2. **Hero:** availability status, headline, lead, three actions.
3. **Work (`#work`):** four featured projects (Notes, Jetty, Inkto, CemGuard) with phone screens (`IPhone.jsx`), "See more projects" expander for the rest. Data: `src/data/projects.js`.
4. **About (`#about`):** bio, "Right now" list (role, building, studying, certified, open to), core stack.
5. **Builditt (`#builditt`):** tagline, services, business card front/back, WhatsApp and call buttons. Data: `src/data/builditt.js`; images in `public/builditt/`.
6. **Capabilities (`#capabilities`):** four delivery cards from `CAPABILITIES`.
7. **Contact (`#contact`):** email with copy button + live toast feedback, WhatsApp, GitHub, LinkedIn, Google Play.
8. **Project pages (`/work/notes`, `/work/jetty`, `/work/inkto`, `/work/cemguard`):** one pre-rendered page per featured project (`src/pages/ProjectPage.jsx`) with breadcrumbs, audience, what was built, stack, interactive screen focus switcher, UI & system decisions, links, and a Builditt call to action. Content comes from `FEATURED_PROJECTS` in `src/data/projects.js`; add a project there and it gets a page, a sitemap entry needs adding by hand.
9. **Footer & Quick Navigation:** copyright, shortcuts, back to top, floating "back to top" button, and shared `CommandMenu` (`Cmd/Ctrl+K` or `/`) + `Toast` live status feedback.

**Keyboard shortcuts:** `Cmd/Ctrl+K` or `/` command menu, `T` theme, `W` work, `A` about, `C` contact, `R` resume.

**Single source of truth for rendered contact buttons:** `src/lib/contact.js` (WhatsApp, call line, email, link builders). When a contact value changes, also update the literal copies in `index.html` (JSON-LD `email` and `telephone`) and `public/llms.txt` (Company section).

---

## 4. SEO & discoverability

- **Pre-rendering:** `npm run build` runs `vite build`, then `scripts/prerender.mjs` renders the whole app to HTML (`src/entry-server.jsx`) and injects it into `dist/index.html`. Crawlers, link previews and no-JS visitors see full content; the browser then hydrates it (`src/main.jsx`). Anything that touches `window` or `document` must stay inside effects or `useSyncExternalStore`, otherwise the build fails or hydration warns.
- **Routing:** there is no client-side router. `src/routes.js` maps a path to a page; `scripts/prerender.mjs` writes one HTML file per path (`dist/index.html`, `dist/work/<id>/index.html`) with its own title, description, canonical URL and JSON-LD (`src/seo.js`). Links to project pages are normal links.
- **Structured data** (`index.html`, JSON-LD): `Person` (Francis Naga, also known as Naga / Naga Labs, works for Builditt Limited), `Organization` + `ProfessionalService` (Builditt Limited, Delta State, Nigeria), `WebSite`; project pages add `MobileApplication` / `WebApplication` / `SoftwareSourceCode` and `BreadcrumbList`.
- **Other files:** `public/sitemap.xml` (update `lastmod` when content changes), `public/robots.txt`, `public/llms.txt`, `public/site.webmanifest`.
- **Naming:** the person is **Francis Naga** ("Naga"); the Google Play developer profile is **Naga Labs**; the company is **Builditt Limited** (short form Builditt).

---

## 5. Engineering

- **Stack:** React 19, Vite 8, plain CSS (no Tailwind, no animation library, no icon library).
- **Lint:** `npm run lint` (Oxlint). Keep it at zero warnings.
- **Build:** `npm run build` (includes pre-render). Output in `dist/`.
- **Deploy:** GitHub to Vercel (`vercel.json`: security headers, long cache for `/assets`, SPA rewrite).
- **Security rule:** the repo must contain no obfuscated or minified code in config files, no `.vscode` auto-run tasks, and no lifecycle scripts. Review any change to `package.json` scripts, `vite.config.js` and `postcss.config.*`.
