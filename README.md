# Project Pilot

Premium digital agency website — minimal, editorial, built with React and Tailwind.

**Live:** [projectpilot.co.in](https://projectpilot.co.in)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
```

Output is in `dist/`. Deploy the contents of `dist/` to your host. For a static host (e.g. Netlify, Vercel), set the publish directory to `dist`.

The build step generates `public/og-image.png` for social link previews. Regenerate it alone with `npm run og:image`.

## Structure

- **Landing (React)** — `index.html` loads the single-page app in `src/`. Sections: Hero, Positioning, Trusted By, What We Do, Why Choose Us, How We Work, Trust Signals, FAQ, CTA, Footer. Other pages: `/book`, `/contact`, `/work/<project>` (case studies) and `/portfolio` (founder).
- **Static pages** — none; every page is a React route (see `src/lib/router.js`), and `scripts/prerender.mjs` writes each one to its own HTML file (plus `404.html`, `sitemap.xml` and `robots.txt`) after the build.
- **Service pages** — `/services/<slug>`, written in `src/data/services.js`.

## SEO & sharing

Titles, descriptions and structured data for every page live in `src/lib/seo.js`. Share image: `public/og-image.png` (1200×630).

## Stack

- React 18 + Vite 7
- Tailwind CSS 3
- Framer Motion + GSAP
