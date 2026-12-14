# Small Distillery (Template 4)

**Live demo:** https://distillery-phi.vercel.app

Next.js 16 storefront for PLAN-04-DISTILLERY.md (kept in the original monorepo, not in this repo)**. Forked from the shared storefront stack with themes **Heritage** (default), **Modern Craft**, and **Estate**. Dev server uses port **3005**. Default company slug: **`distillery`**.

## Quick start

```bash
cd distillery
npm install
cp .env.example .env.local
# Set NEXT_PUBLIC_API_URL and NEXT_PUBLIC_COMPANY_SLUG as needed
npm run dev
```

Open [http://localhost:3005](http://localhost:3005).

## Backend

Same django-crm API as other templates. Provision a company (slug `distillery` or your choice) via `/admin/setup`. First-party catalog products use blank `supplier_slug`; checkout uses `isCourierGuyCartItem` — see PLAN-04 pitfall section.

## Themes

`data-theme`: `heritage` (default), `modern-craft`, `estate`. Cookie / localStorage key: `site_theme`.

## Scripts

- `npm run dev` — dev server (port 3005)
- `npm run build` — production build
- `npm test` — Vitest

## Deployment and CI

- Deployed on Vercel (https://distillery-phi.vercel.app). `vercel.json` sets the build command to `npm run lint && npm run test && npm run build`, so lint and unit tests must pass for a deploy to succeed.
- GitHub Actions (`.github/workflows/test.yml`) runs `npm ci`, `npm run lint` and `npm run test` on pushes and pull requests to `main`.
- Cypress end-to-end specs live in `cypress/e2e` (`npm run test:e2e`, needs the backend running); see `TESTING.md`.

## Environment

Copy `env-template.txt` or `.env.example` to `.env.local`. Real `.env*` files are git-ignored; only the example files are committed. `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_COMPANY_SLUG` are the settings that matter for a normal run.
