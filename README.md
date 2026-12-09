# Surya Sports Media

A highly animated, dependency-free static site. `npm run build` renders every page from `src/` into `dist/`.

## Run locally

Node.js 18+ and Python 3.

```sh
npm run dev
```

Open http://localhost:4173. Re-run `npm run build` after editing and refresh.

## Where things live

- `src/content/services.mjs` — every service: name, copy, deliverables, FAQ, example.
- `src/layout.mjs` — head, header, full-screen menu, footer, preloader, and text-split helpers.
- `src/pages/home.mjs` — homepage scenes (hero, zoom, marquees, manifesto, services track, timeline, clients).
- `src/pages/sections.mjs` — Services, Approach, About, Clients, Contact, and the 404 page.
- `src/pages/service.mjs` — template for each service page.
- `src/pages/shared.mjs` — reusable blocks (page hero, stacking cards, fixture timeline, client list).
- `src/styles/main.css` — design system and all animation states.
- `src/scripts/main.js` — the motion engine: preloader, page-transition curtain, smooth wheel scroll,
  custom cursor, magnetic buttons, tilt cards, scroll-driven scenes, velocity marquees, menu,
  and the downloadable project brief.
- `src/assets/` — logo and photography.

Motion respects `prefers-reduced-motion`, and all content stays readable without JavaScript.

## Deploy

Netlify builds with `netlify.toml` (publishes `dist/`). GitHub Pages builds with
`.github/workflows/pages.yml`, which sets `SITE_BASE_PATH` so links work under the repo path.
