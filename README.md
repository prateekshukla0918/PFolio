# PRATEEK.EXE

**[Explore the live studio](https://prateek-shukla-portfolio.vercel.app/)** · [Recruiter view](https://prateek-shukla-portfolio.vercel.app/recruiter) · [Download résumé](https://prateek-shukla-portfolio.vercel.app/Prateek-Shukla.pdf)

Prateek Shukla’s interactive engineering studio and portfolio. Explore a Three.js workstation or open the lightweight recruiter view for case studies, achievements, skills and contact details.

![Nighttime engineering studio with interactive workstation](public/studio-preview.jpg)

## Features

- **Studio tour** — scroll, swipe or use the arrow keys to visit ten camera positions. Explore mode adds drag controls, zoom and selectable objects.
- **PrateekOS** — select the monitor for a desktop with draggable windows, a project explorer, a résumé viewer and a simulated terminal. Type `help` for commands. Press Escape to return.
- **Engineering case studies** — trace an agent workflow in InferenceGrid, simulate a blue-green rollback in DeployForge and explore booking consistency in Medicare. Screenshots come from the original projects. Benchmark notes distinguish local experiments from hosted demos.
- **Lighting and accessibility** — four lighting presets, weather controls, optional audio, reduced motion and an HTML fallback when WebGL is unavailable.
- **Recruiter view** — visit `/recruiter` for the same content without loading the 3D engine.

## Screenshots

| Recruiter view | Mobile studio |
| --- | --- |
| <img src="docs/recruiter.jpg" alt="Recruiter page showing the three featured projects" width="660"> | <img src="docs/mobile.jpg" alt="Portrait phone view of the studio" width="160"> |

## Technology

Next.js 16 App Router, React 19, TypeScript, Three.js, CSS, Lucide and self-hosted Manrope and Space Grotesk fonts. Playwright drives Chrome for browser checks. Content lives in typed local files. The portfolio needs no database, backend, account or API key.

## Local setup

Use Node.js 24 LTS and npm.

```sh
git clone https://github.com/prateekshukla0918/PFolio.git
cd PFolio
npm ci
npm run dev
```

Open [the local studio](http://localhost:3000) or [the recruiter page](http://localhost:3000/recruiter).

## Build and test

```sh
npm run lint
npm run build
npx tsc --noEmit
npm start
```

With the server running, open a second terminal. The browser scripts use locally installed Google Chrome. Set `TEST_URL` to run against another origin.

```sh
npm test
node tests/responsive.mjs
node tests/view.mjs
node tests/links.mjs
```

The checks cover desktop interactions, keyboard navigation, theme persistence, downloads, WebGL fallback and five viewport sizes. Visual captures go to `/tmp`. The link diagnostic contacts external sites, some of which challenge automated requests.

## Project layout

- `src/app` contains the studio, recruiter route, metadata, sitemap and styles.
- `src/components` contains the shared portfolio, interactive diagrams and PrateekOS.
- `src/config` holds personal details, project evidence and site URL settings.
- `src/scene` contains the camera, object geometry, raycasting and procedural textures.
- `public` contains the résumé and optimized image assets. See [asset credits and limitations](ASSETS.md).

## Deployment

Vercel uses the repository root, Next.js preset, `npm ci` and `npm run build`. The GitHub integration deploys pushes to `main` to production. Metadata and sitemap URLs use Vercel’s production domain automatically. To use a custom domain, set `NEXT_PUBLIC_SITE_URL` to the HTTPS origin before building. Keep credentials and local Vercel settings outside Git.
