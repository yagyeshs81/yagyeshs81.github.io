# Furkan00487.github.io

Official GitHub Pages site for **Modern Termux**: [https://furkan00487.github.io/](https://furkan00487.github.io/)

Hosts release downloads, SHA-256 verification links, repository overview, and Android App Links verification (`/.well-known/assetlinks.json`) for [`modern-termux-advanced`](https://github.com/Furkan00487/modern-termux-advanced) and [`modern-termux-tv`](https://github.com/Furkan00487/modern-termux-tv).

## Structure

- `index.html` — Static TR/EN landing page
- `src/input.css` — Tailwind CSS v4 source tokens and custom utility classes
- `assets/styles.min.css` — Compiled and minified stylesheet served directly by GitHub Pages
- `assets/app.js` — Vanilla JS for TR/EN switching, modal interactions, clipboard copy, and live GitHub API sync with static fallbacks
- `assets/fonts/` — Self-hosted `.woff2` fonts (`DM Sans`, `JetBrains Mono`, `Space Grotesk`, SIL OFL-1.1; `latin` + `latin-ext`)
- `assets/logo.png` — Application logo
- `assets/og-card.png` — 1200×630 Open Graph / social preview card
- `assets/avatar.png` — Self-hosted developer profile avatar
- `.well-known/assetlinks.json` — Android Digital Asset Links verification for `com.termux` (`V3.0`, `V3.2 Classical`, and `V3.2 PQC` release signing fingerprints)
- `.well-known/security.txt` — Security vulnerability disclosure contact metadata (RFC 9116)
- `.nojekyll` — Disables Jekyll processing on GitHub Pages
- `robots.txt`, `sitemap.xml` — Search engine indexing metadata

## Local CSS Build

Node.js is only required when editing `src/input.css` or `index.html` classes; GitHub Pages serves the committed `assets/styles.min.css` directly.

```bash
npm install
npm run build:css
```

For live rebuilding during edits:

```bash
npm run watch:css
```

## External Dependencies

### Build-Time (`devDependencies`)

- [`tailwindcss`](https://www.npmjs.com/package/tailwindcss) & [`@tailwindcss/cli`](https://www.npmjs.com/package/@tailwindcss/cli) (`^4.3.5`) — Compiles `src/input.css` into `assets/styles.min.css`. Not shipped to browsers.

### Runtime (Browser)

No JS frameworks or third-party JS/CSS CDNs are loaded at runtime. The page interacts only with:

- **GitHub REST API (`api.github.com`)** — Fetches latest release metadata, SHA-256 download links, release highlight banners, and repository descriptions (`sessionStorage`-cached, with static fallbacks embedded in `assets/app.js`).
- **GitHub Pages** — Static hosting from the `main` branch root.

## Maintenance Note

For the top announcement banner on the site to extract both Turkish and English release highlights automatically from `Furkan00487/modern-termux-advanced`, each GitHub Release body must include a Turkish highlight item at the top and a `* **Highlights (EN):**` section with an English item underneath.

## License

Modern Termux applications are distributed under GPLv3 (`https://github.com/Furkan00487/modern-termux-advanced/blob/master/LICENSE`).
