# Mira Nitro — Motion & Brand Portfolio

A portfolio site for Mira Nitro: video editor, motion designer and brand designer.
Bold editorial layout, one accent colour, real photography, full English / Arabic (RTL) support and a light / dark theme.

Live: **https://mira-motion.vercel.app**

![Hero](docs/screens/01-hero.png)

| Services | Works |
| --- | --- |
| ![Services](docs/screens/02-services.png) | ![Works](docs/screens/03-works.png) |

| Concept work | Mobile (390px) |
| --- | --- |
| ![Concepts](docs/screens/04-concepts.png) | ![Mobile](docs/screens/05-mobile.png) |

| Mobile menu | Assistant | Arabic (RTL) |
| --- | --- | --- |
| ![Menu](docs/screens/06-mobile-menu.png) | ![Assistant](docs/screens/07-assistant.png) | ![Arabic](docs/screens/08-arabic.png) |

## Stack

- React 18 + Vite 5 (static build, no backend)
- Hand-written CSS (design tokens in `src/styles.css`)
- Fraunces (display serif) + Inter + JetBrains Mono, El Messiri for Arabic
- PWA: web manifest + service worker (`public/sw.js`) with offline fallback
- No external JS libraries, no trackers

## Sections

The page follows the structure of the reference site the client approved:
hero → showreel → about (with tools) → why work with me → selected collaborations →
services → numbers → work → testimonials → contact (details + brief form) → footer.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the build
```

## Editing content

All copy lives in `src/data.js`:

- `content.en` / `content.ar` — every string on the page, keyed by section
- `CONTACT` — email, location and response line used in the contact block and footer
- `projects` — title, subtitle, tags, year, image, description per project
- `services`, `tools`, `stats`, `clients`, `credits`

Images live in `public/media/` (WebP, optimised). Replace a file and keep the same
name to swap a project image; update `credits` if the licence changes.

## Before this goes live for clients

Placeholders that must be replaced with real information:

1. **Contact email** — `hello@miranitro.studio` is a placeholder. Set the real address in
   `CONTACT.email` (used by the mailto links and the brief form).
2. **Project names, numbers and testimonials** — NOVA, PULSE, AXIOM, Maison d'Or, HALO,
   SIDRA, Nightdrive and the counters (140 projects, 60M views, 45 brands) are demo
   content. Swap in Mira's real work, real numbers and real quotes.
3. **Project imagery** — licensed Pexels photography standing in for real frames. Replace
   with stills from the actual edits when available (the credits page lists every source).

## Photo credits

Project imagery is licensed stock photography from Pexels, used under the
[Pexels licence](https://www.pexels.com/license/) (free for commercial use, attribution not
required). The credits dialog in the footer lists each photo with its source URL. The
portrait of Mira was supplied by the client.

## Deploy

Static site — any host works. Vercel:

```bash
npm run build
npx vercel deploy --prod
```

or GitHub Pages / Netlify with `dist/` as the output directory.
