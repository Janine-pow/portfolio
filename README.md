# Janine's Portfolio

Janine Bauer's UX portfolio: a home page and four case studies. A static site built with
[Vite](https://vite.dev) and published on GitHub Pages.

## One-time setup on the Mac

1. Install [Node.js](https://nodejs.org) (the LTS version, 22 or newer). Git comes with the Xcode
   command line tools: `xcode-select --install`.
2. Create a GitHub account and a new, empty repository (no README, no licence), for example
   `portfolio`. On a free account the repository has to be public for GitHub Pages.
3. In the repository: **Settings → Pages → Source: GitHub Actions**.
4. In Terminal, inside this folder:

   ```sh
   npm install
   git init -b main
   git add .
   git commit -m "My portfolio"
   git remote add origin https://github.com/<user>/portfolio.git
   git push -u origin main
   ```

A few minutes later the site is at `https://<user>.github.io/portfolio/`. The **Actions** tab of
the repository shows the progress of each publication.

## Working on it

```sh
npm run dev      # the site at http://localhost:5173, reloads on every save
npm run build    # the finished site in dist/, also checks the TypeScript
```

To publish a change: `git add .`, `git commit -m "what changed"`, `git push`. Every push to `main`
goes live (`.github/workflows/deploy.yml`).

## What is where

- `index.html` is the home page; `archive.html`, `release.html`, `cloud.html` and `ai.html` are
  the case studies. A new page also has to be listed in `vite.config.ts`.
- `src/style.css` is shared by all pages; each case study has `src/<page>.css`, which imports it
  and adds its own rules.
- `src/img/` holds the images (WebP), `src/img/paintings/` the paintings on the home page.
- `src/zoom.ts` opens a screenshot or a painting large on click.
- `src/fonts/` holds the fonts: Satoshi (headings) and General Sans (text) from Fontshare (ITF Free
  Font License), plus IBM Plex Mono, Anton and Mr Dafoe (SIL Open Font License). The site serves them
  itself: no request leaves for Google or Fontshare.

## Worth keeping

- **Not for search engines.** Every page has `<meta name="robots" content="noindex, nofollow">` in
  its head: the site is for people who were sent the link. Add the line to every new page.
- **The case studies never name the employer in text.** The screenshots (logo, internal tool
  names) were cleared with the employer.
- **Check a wide and a narrow window** (1920 and 390 px) after a change: nothing should scroll
  sideways.
- **Links and image paths are relative** (`archive.html`, `./src/img/...`, never starting with
  `/`), so the site works under `/portfolio/` on GitHub Pages.
