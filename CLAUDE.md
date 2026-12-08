# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Bilingual (de/en) marketing site for venturelabs.team: React 18 + React Router 7 + Vite 6 + Tailwind 4, prerendered to static HTML and hosted on Netlify. Originally generated from Figma Make.

## Commands

Needs Node and pnpm (`brew install node && npm install -g pnpm`). No credentials or external services are needed.

```bash
pnpm install     # native build scripts are pre-approved in pnpm-workspace.yaml
pnpm dev         # generate content, then Vite on http://localhost:5173
pnpm build       # generate content, client + SSR build, prerender, check-meta, i18n parity
```

`pnpm dev` regenerates content only at startup, so restart it after editing `content/`. Drafts (`draft: true`) are shown with `SHOW_DRAFTS=1 pnpm dev` (and automatically on Netlify previews and branch deploys).

There is no linter, no typecheck (no tsconfig) and no `test` script. Verification is the build plus the following.

**Tests** (`node:test`; each file's header gives its run command):
```bash
node --test tests/links/no-anchor-ctas.test.mjs           # a single plain test file
pnpm exec tsx --test tests/build/check-meta.test.mjs      # files that import TS
```
Some `tests/build/` files read `dist/`, so build first.

**Guard scripts:**
```bash
pnpm check:meta          # needs dist/
pnpm check:i18n          # needs dist/
pnpm check:analytics     # needs dist/
pnpm check:naming
pnpm check:area-pages
pnpm check:unprefixed    # runs against the live site by default
```

**E2E:** Playwright is deliberately not a dependency. Run `pnpm build`, then `pnpm exec vite preview --port 4173`, then:
```bash
pnpm dlx --package @playwright/test playwright test --config tests/e2e/playwright.config.ts [spec-name]
```

Don't add dependencies just to get testing or tooling; the guard scripts exist for that reason.

## Architecture

### Content pipeline
`content/**/*.md` (all data in YAML frontmatter, no markdown bodies) → `scripts/generate-content.ts` → `src/data/{de,en}/*.ts` → locale-aware hooks in `src/data/content.ts`.

- `src/data/{de,en}/` is generated **and committed**: never hand-edit it, and commit the regenerated files together with the content change.
- A new frontmatter field must be passed through `generate-content.ts`, or it never reaches the app.
- Every content file needs its counterpart (`x.md` + `x.en.md`), each with the matching `language`.
- Files that back a route carry `seoTitle` (50–60 chars) and `seoDescription` (120–160 chars), used verbatim as the head tags.
- UI chrome strings are separate: `src/locales/{de,en}.json` (i18next), with identical key sets.

### Rendering and routing
- `AppRoutes` in `src/app/App.tsx` is the single route tree, shared by the browser and `src/entry-server.tsx` (build-time SSR). All pages live under `/:lang` inside `LangGuard`.
- `scripts/prerender.ts` keeps its **own route list** to write per-route HTML, head tags, JSON-LD, sitemap and redirects. A new page or content type needs both a `<Route>` and an entry there.
- Prerendered pages are hydrated, so the first client render must match the server render: no `window`-, time- or random-dependent output during render (see `src/main.tsx` for how locale is handled).
- `/:lang/leistungen/:slug` resolves to an SEO landing page (`content/landing/`) if one has that slug, otherwise to a service detail page.
- Blog posts and knowledge-hub articles (`/wissen`) both live in `content/blog/`; `src/data/postKind.ts` tells them apart.
- The homepage is `src/app/pages/StartNeu.tsx`.

### Hosting
Redirects and the real 404 come from `public/_redirects` (it has a marker that `prerender.ts` fills with the unprefixed-URL redirects); headers are in `netlify.toml`. Retired routes are redirected in `App.tsx`.

Forms are Netlify Forms: React components POST to `/` with `fetch()`, and each form and field must also be declared in the hidden forms in `index.html`.

### Analytics
Cookieless Plausible, injected by a plugin in `vite.config.ts` into production builds only. Every booking, contact, mail, phone or quiz CTA must call `trackEvent()` with constants from `src/app/analytics.ts` (`EVENTS`, `PLACEMENTS`, `CTAS`); **the build fails** on an untracked one. Add new placement ids to `docs/analytics-events.md`.

## SEO
Keyword clusters, priorities and content plan are in `docs/seo-strategie.md`. Check it before changing titles, headings or articles.

## Conventions the checks enforce
- The booking URL exists only in `src/app/links.ts` (`BOOKING_URL`).
- No CTA targets the `#kontakt` or `#projekte` anchors.
- No prices on the site. "Pulse Score" is the free quiz and "Pulse Check" the paid service; don't mix them up (`pnpm check:naming`).
- English pages must not contain German running text. German pages may use English brand claims.

## Build config constraints
- Keep both the React and Tailwind plugins in `vite.config.ts` (required by Figma Make).
- Never add `.css`, `.ts` or `.tsx` to `assetsInclude`.
- `figma:asset/<file>` imports resolve to `src/assets/`; `@` resolves to `src/`.
- Keep the `current` entries under `supportedArchitectures` in `pnpm-workspace.yaml`.
