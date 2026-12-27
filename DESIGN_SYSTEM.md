# Naga Portfolio: Design System & Site Spec

> **Brand name:** Naga (shown as "Naga" in the header and hero; "Francis Naga" stays in SEO metadata). Company: **Builditt Limited** (CTO, Product & Frontend).
> **Production URL:** https://www.francisnaga.site/
> **Repository:** https://github.com/francisnaga/My-Portfolio
> **Last updated:** December 2026

This document describes the site as it is built today. If the code and this file disagree, the code wins; fix the file.

---

## 1. Identity

- **Voice:** reserved and concrete. Show the work; no selling, no self-praise. Focused tools and products, no buzzwords, no template talk.
- **Look:** paper and ink. Neutral black or off-white, no accent colour, no glows, near-square corners. The only colour is the red margin of an exercise book, plus status colours in demos.
- **Interaction first:** the story is a small game (`Game.jsx`, scenery in `GameScenery.jsx`, rules in `src/lib/game.js`): one world, six places. The visitor walks and jumps, finds something in each place, and that opens the gate to the next. It can be skipped at any point. Reduced motion, one-page and no-JavaScript visitors get the same chapters as a list.
- **Themes:** dark and light, both supported. The first visit follows the OS setting (`prefers-color-scheme`); the toggle (or the `T` key) saves the choice in `localStorage`. An inline script in `index.html` sets `data-theme` on `<html>` before paint to avoid a flash.

### Logo
`src/components/Logo.jsx`: the "interlocking keels" mark on a 100x100 viewBox. Props: `size`, `className`, `variant` (`mono` uses `currentColor`; `duotone` uses `--fg` and `--muted`).

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none" role="img" aria-label="Naga logo">
  <path d="M16 16H38V48L58 74L42 84H16V16Z" fill="currentColor" />
  <path d="M84 84H62V52L42 26L58 16H84V84Z" fill="currentColor" />
</svg>
```

Static assets in `public/`: `favicon.svg`, `logo.svg`, `logo-white.svg`, `share.png` (1200x630, link previews), `apple-touch-icon.png` (180x180).

---

## 2. Design tokens (`src/index.css`)

| Token | Dark | Light | Use |
| :--- | :--- | :--- | :--- |
| `--bg` | `#0d0d0d` | `#f5f5f2` | Page background |
| `--bg-raised` | `#151515` | `#ffffff` | Cards |
| `--fg` | `#ededea` | `#171716` | Text |
| `--muted` | `#a5a5a0` | `#555551` | Secondary text |
| `--faint` | `#8d8d87` | `#5f5f5a` | Meta text (kept at 4.5:1 or better) |
| `--line` / `--line-strong` | `#222221` / `#383836` | `#e2e2dd` / `#c6c6c0` | Borders |
| `--btn-bg` / `--btn-fg` | `#ededea` / `#0d0d0d` | `#171716` / `#f5f5f2` | Solid buttons |

- **Fonts:** Inter (400, 500, 600, 700) for text; JetBrains Mono (400, 500) via `--mono` for small technical labels. Loaded from Google Fonts with `display=swap`.
- **Layout:** `.container` max width `68rem`; reading text max `40rem`; sticky header `64px` (`58px` under 680px).
- **Shape:** cards `14px` radius, buttons and tags are pills (`999px`), card images `12px`.
- **Motion:** easing `cubic-bezier(0.22, 1, 0.36, 1)`; short hover lifts; everything is switched off under `prefers-reduced-motion`.
- **Breakpoints:** 860px (grids collapse to one column) and 860px also switches to the hamburger nav; 680px (full-width buttons); 520px tall and 560px wide (sideways phones).

---

## 3. Page structure (`src/App.jsx`)

One page, sections in this order:

1. **Header:** logo + name, nav (Work, Drawings, About, Contact, Resume), command menu, theme toggle, mobile menu.
2. **Hero:** headline, one-line lead, two actions.
3. **Work (`#work`):** featured projects show the problem and one decision; full detail lives on `/work/<id>`.
4. **Drawings (`#drawings`):** from `src/data/drawings.js`; hidden while the list is empty.
5. **Story (`#about`):** the story walk (`Story.jsx`, `StoryDrawings.jsx`), then "Right now" and tools. Only Francis’s own memories and true facts; nothing invented.

Each featured project has a small "try the decision" illustration (`TryIt.jsx`), labelled as such, using invented data. `Pencil.jsx` lets a visitor draw on their own copy of the page.
6. **Contact (`#contact`):** email, WhatsApp, GitHub, LinkedIn, Google Play. The only availability line.

**Keyboard shortcuts:** `Cmd/Ctrl+K` or `/` command menu, `T` theme, `W` work, `D` drawings, `A` story, `C` contact, `R` resume, `P` pencil (`Esc` puts it down).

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
- **Tests:** `npm test` after a build (`tests/`): game rules, every local link and image resolves, sitemap and manifest, no image over 200 KB. CI runs `scripts/guard.sh` first, then lint, build and tests.
- **Build:** `npm run build` (includes pre-render). Output in `dist/`.
- **Deploy:** GitHub to Vercel (`vercel.json`: security headers, long cache for `/assets`, one day for `/projects`, rewrites for `/work/<id>` and the SPA fallback).
- **Security rule:** the repo must contain no obfuscated or minified code in config files, no `.vscode` auto-run tasks, and no lifecycle scripts. Review any change to `package.json` scripts, `vite.config.js` and `postcss.config.*`.

## Views (`src/lib/views.js`, `src/views.css`)

The home page shows one view at a time: home (a contents page), `#work` (one project at a time), `#about` (the story, one page at a time), `#drawings` (rub to reveal) and `#contact`. Without JavaScript, in print, or via "Read it all on one page", everything is a single ordinary page. Add new sections with `data-view` and an entry in `VIEWS`.

Drawings live in `public/drawings/` and `src/data/drawings.js`. Publish only Francis's own work, with image metadata stripped.
