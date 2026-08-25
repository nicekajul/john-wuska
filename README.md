# John Wuska, Author — Official Website

Single-page marketing site for author John Wuska. Built with React 18, Vite, TypeScript, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Dev server runs at `http://localhost:5173` (or the next free port).

## Build

```bash
npm run build    # type-checks (tsc -b) then builds to dist/
npm run preview  # serve the production build locally
npm run lint     # oxlint
```

## Deploying

`npm run build` outputs a static `dist/` folder — deploy it as-is to Netlify, Vercel, GitHub Pages, or any static host. No backend is required for v1.

## Project structure

```
src/
  components/   One file per section/UI piece (Header, Hero, FeaturedBooks, BookCard, BookModal,
                 AboutAuthor, Media, Contact, Footer, Button, SocialIcon)
  data/         Content as data — books.ts, site.ts (nav, social links, site config)
  hooks/        useActiveSection.ts — scroll-spy for the nav's active-link underline
  index.css     Tailwind v4 theme tokens (colors, fonts) via the `@theme` block
public/images/  Static images referenced by meta tags (favicon, future OG image)
docs/design-reference/  Approved mockup, kept for reference only — not shipped in the app
```

Tailwind v4 uses CSS-first configuration — there is no `tailwind.config.js`. Theme tokens (colors, fonts) live in `src/index.css` under `@theme` and are consumed as ordinary utility classes (`bg-navy`, `text-cream`, `font-sans`, etc.).

## Updating content

- **Book links & copy**: edit `src/data/books.ts`. Each book has `title`, `tagline`, `shortDescription` (card blurb), `description` (modal synopsis), `cover`, `amazonUrl`, and `published`. The Oops! Amazon URL is marked `// TODO: replace with new edition link once published`.
- **Nav, social links, site name**: edit `src/data/site.ts`. `socialLinks` currently point to placeholder profile URLs — swap in the real ones before launch.
- **Placeholder copy**: search for `PLACEHOLDER` across `src/` — the Hero welcome text, book blurbs/synopses, and the About bio are all marked and need the author's real copy.
- **Contact form endpoint**: `src/components/Contact.tsx` has a `CONTACT_ENDPOINT` constant (currently empty, stubbed to log locally). Set it to a deployed Google Apps Script Web App URL to go live — the form already POSTs as `text/plain` to avoid a CORS preflight.

## Status / remaining work

This build covers the full page structure (Hero, Featured Books, About, Media placeholder, Contact, Footer) matching the approved mockup. Not yet done: full SEO pass (Open Graph/Twitter meta, JSON-LD, sitemap.xml/robots.txt), a generated favicon, and a final responsive QA pass across breakpoints.
