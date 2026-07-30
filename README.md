# Legacy Fire Protection — Astro Website

A complete responsive Astro 7 rebuild of Legacy Fire Protection’s archived website, enriched with service details, credentials, and authentic field photography from the company’s public Facebook profile export supplied for this project.

## What is included

- Modern responsive home page with strong service conversion paths
- Expanded service architecture for commercial kitchen suppression, inspection and maintenance, fire extinguishers, and emergency lighting
- CORE and TANK commercial kitchen system training callout
- Authentic installation, component, inspection, and post-discharge response photography
- New `/work` page with field gallery and response case note
- Netlify-ready service request form with service, timing, and property-location fields
- LocalBusiness structured data, social metadata, sitemap, robots file, and accessible navigation

## Run locally

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:4321`.

## Production build

```bash
pnpm build
pnpm preview
```

The deployable static site is generated in `dist/`.

## Deploy

This project works on Netlify, Cloudflare Pages, GitHub Pages, or any static host.

- Build command: `pnpm build`
- Publish directory: `dist`
- Node version: 22.12.0 (pinned in `.nvmrc`)
- pnpm version: 10.33.0 (pinned in `package.json`)

The contact form includes Netlify Forms markup. On another host, connect the form to the provider of your choice or replace it with a server endpoint.

## Main content settings

Company details, service summaries, capability labels, and field gallery data are centralized in:

`src/data/site.ts`

## Pages

- `/` — Home
- `/services` — Service details
- `/work` — Authentic field work and case note
- `/about` — Company story, capabilities, and values
- `/contact` — Service request form and business details
- `/404` — Custom not-found page

## Image sources

Authentic Legacy Fire Protection field images were extracted from the supplied Facebook profile PDF. Remaining environmental images are bundled locally and sourced under the Pexels license.

## Important launch checks

Before publishing, confirm the exact suite number, business hours, active licensing and certification language, service territory, and form handling. The Facebook profile supplied for this revision lists **Suite I**; an earlier site version used **Suite J**. This project currently follows the newer Facebook listing. The modern shield logo is a provisional original mark and can be replaced with the company’s official vector logo in `src/components/BrandMark.astro`.
