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

- **Landing (React)** — `index.html` loads the single-page app in `src/`. Sections: Hero, Positioning, Trusted By, What We Do, Why Choose Us, Selected Work, Case Studies, How We Work, Trust Signals, FAQ, CTA, Footer. Booking flow at `/book`.
- **Static pages** — `public/contact.html`, `public/services.html`, `public/projects.html`, and `public/404.html`.

## SEO & sharing

Open Graph and Twitter Card meta tags are set on the homepage and static pages. Share image: `public/og-image.png` (1200×630).

## Stack

- React 18 + Vite 7
- Tailwind CSS 3
- Framer Motion + GSAP

Typography: Instrument Serif (headings), DM Sans (body). Palette: platinum/cream backgrounds, charcoal text, sand/champagne accents.
