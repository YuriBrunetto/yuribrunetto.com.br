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

- [x] Push the repository to GitHub.
- [x] Create the Vercel project.
- [x] Add the custom domain.
- [ ] Check the DNS record.

Check: the production URL answers with the page and no redirect loop.

## Later

These items stay out of scope until the first deploy passes.

- Replace the placeholder biography and jobs with real data.
- Add an Open Graph image, if the page needs a preview card.
- Add a second page, if the site gains articles.

## Phase 7 — Redesign

- [x] Change the type to the system monospace stack and raise the scale.
- [x] Set the background to `#111111` and adjust the rule color.
- [x] Add the portrait row and remove the Work section.
- [x] Update `SPEC.md`, `AGENTS.md`, and `PRODUCT.md`.
- [x] Resize the project summaries below the project name.
- [x] Run `npm run check` and view the page at 375px, 768px, and 1440px.

Check: the page shows the portrait row and no Work list. `npm run check` exits 0.

## Phase 8 — Projects pages

- [x] Remove the project list from the home page.
- [x] Add `/projects` and one page for each project.
- [x] Add the CV link to the footer.
- [x] Rewrite the biography and set the location to Brazil.
- [x] Set the body to 16px.
- [x] Update `SPEC.md`, `AGENTS.md`, `PRODUCT.md`, and `vercel.json`.
- [x] Run `npm run check` and view each page at 375px, 768px, and 1440px.

Check: the home page has no project list, each project page renders, and `npm run check` exits 0.

## Phase 9 — Grok-inspired design

- [x] Apply the warm charcoal palette, large headings, and system sans-serif type.
- [x] Place the text and actions before the portrait in the home page reading order.
- [x] Add shared navigation and update the project and error page layouts.
- [x] Update `SPEC.md`, `AGENTS.md`, and `PRODUCT.md`.
- [x] Record the design tokens and components in `DESIGN.md` and `.impeccable/design.json`.
- [x] Run the build and repository checks.
- [x] Inspect production screenshots for all seven pages.
- [x] Check all seven pages at 375px, 768px, 1280px, and 1440px.
- [x] Check keyboard focus and navigation.
- [x] Check reflow at the equivalent of 200% zoom.
- [x] Complete the independent visual review.

The phase ends when `npm run check` exits with code 0 and the visual review passes.
