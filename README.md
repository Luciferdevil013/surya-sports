# Surya Sports Media

The editable website source is in `src/`. The build generates a static site in `dist/` with the homepage, five main section pages, and a dedicated page for each service.

## Run locally

Use Node.js 18 or newer. The preview command also needs Python 3.

```sh
npm run dev
```

Open http://localhost:4173. Run `npm run build` after editing, then refresh the browser. There are no npm dependencies to install.

## Edit the website

- `src/pages/home.mjs` contains the homepage.
- `src/pages/sections.mjs` contains the Services, Approach, About, Clients, and Contact pages, including the project brief form.
- `src/pages/service.mjs` contains the shared service page template.
- `src/services.mjs` contains service names, URLs, deliverables, and FAQs.
- `src/layout.mjs` contains shared navigation, footer, and metadata.
- `src/style.css` contains the responsive design.
- `src/site.js` handles the navigation menu and downloadable project brief.
- `src/assets/` contains the logo and campaign image.

Netlify builds from the repository root and publishes `dist/` using `netlify.toml`. The optional local hosting checkout under `surya-sports-media/` is ignored by this repository.
