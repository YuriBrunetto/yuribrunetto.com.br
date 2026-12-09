# ROADMAP

Each phase ends with a check. Do not start a phase before the previous check passes.

## Phase 1 — Documents

- [x] Write `SPEC.md`.
- [x] Write `ROADMAP.md`.
- [x] Write `AGENTS.md`.

Check: the three files exist and the content matches the decisions in `SPEC.md`.

## Phase 2 — Scaffold

- [x] Create `package.json` with Astro 7.
- [x] Create `astro.config.mjs`. Set `inlineStylesheets: 'always'`.
- [x] Create `tsconfig.json` with the strict preset.
- [x] Create `.gitignore`.
- [x] Install the dependencies.

Check: `npm run build` produces `dist/` without an error.

## Phase 3 — Shell and style

- [x] Write `src/styles/global.css` with the tokens from `SPEC.md`.
- [x] Write `src/layouts/Page.astro`.
- [x] Add `color-scheme: dark` and the theme color meta tag.
- [x] Add the print stylesheet.

Check: a blank page renders with the dark palette and the serif stack at 14px.

## Phase 4 — Content

- [x] Write `src/data/site.ts` with placeholder values.
- [x] Write `src/data/work.ts` with three placeholder jobs.
- [x] Write `src/pages/index.astro`.
- [x] Write `src/pages/404.astro`.
- [x] Write `public/robots.txt`.
- [x] Write `public/favicon.svg`.

Check: the page shows the name, the biography, the location line, the project list, the work list, and three links.

## Phase 5 — Verification

- [x] Write `scripts/check-size.mjs`.
- [x] Run `npm run check`.
- [x] Fix every finding.
- [x] Check the page at 375px wide.
- [x] Check the print output.

Check: `npm run check` exits with code 0.

## Phase 6 — Deploy

This phase runs by hand, outside the agent.

- [ ] Push the repository to GitHub.
- [ ] Create the Cloudflare Pages project.
- [ ] Add the custom domain.
- [ ] Check the DNS record.

Check: the production URL answers with the page and no redirect loop.

## Later

These items stay out of scope until the first deploy passes.

- Replace the placeholder biography and jobs with real data.
- Add an Open Graph image, if the page needs a preview card.
- Add a second page, if the site gains articles.
