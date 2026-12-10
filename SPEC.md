# SPEC

## 1. Overview

This repository holds the personal portfolio of Yuri Brunetto.
The site is a small set of static pages.
The site uses Astro 7. Vercel Web Analytics is the only client JavaScript.
The site deploys to Vercel.

## 2. Design intent

The site uses a system sans-serif font and a warm charcoal background.
The visual reference is Grok's product pages: large headings, muted copy, generous spacing, and thin rules.
The home page places text on the left and a round portrait on the right on desktop.
On narrow screens, the portrait appears above the text and actions.
Links remain underlined. Primary contact links can use a rounded white container.
The page has no shadow, gradient, animation, or theme toggle.

## 3. Routes

The build produces these routes:

- `/` holds the home page.
- `/projects` holds the project index.
- `/projects/<slug>` holds one page for each project.
- `/404` holds the error page.
- `/robots.txt` comes from `public/`.
- `/favicon.svg` comes from `public/`.

There is no sitemap.
There is no feed, because the site has no articles.
The canonical URL holds no trailing slash.

## 4. Page content

Every page has a header with Home, Projects, and Email links, followed by one main landmark.
The footer shows © 2026 and holds GitHub, LinkedIn, and CV links. The CV opens in a new tab.

The home page groups the name, role, biography, location, availability, and actions in the left column.
The biography has three sentences or fewer. Email and Projects actions follow the text.
The portrait occupies the right column. It has an empty alt attribute and keeps its circular shape.
On narrow screens, the portrait appears above the text and actions in one column.
The home page has no work history or project list.

The project index has one heading and an ordered project list.
Each entry holds the linked name, summary, and year when present.
Entries use two columns on desktop and one column on narrow screens.

Project details show the name, optional year and stack, overview, and optional Repository and Live site links.
They also provide an All projects link. Empty optional fields produce no empty blocks.

The error page shows one heading, one explanation, and Home and Projects links.

## 5. Data model

`src/data/site.ts` exports the constant `site`:

| field | type | meaning |
| --- | --- | --- |
| `name` | `string` | the full name |
| `role` | `string` | the role shown on the home page and in its title tag |
| `bio` | `string` | the biography, plain text |
| `location` | `string` | where the person works from, one line |
| `availability` | `string` | the role the person is open to, one line |
| `portrait` | `string` | path from the site root to the portrait file, or an empty string |
| `email` | `string` | address for the `mailto` link |
| `github` | `string` | absolute profile URL |
| `linkedin` | `string` | absolute profile URL |
| `cv` | `string` | path from the site root to the CV file |

`src/data/projects.ts` exports the array `projects`. Each entry has these fields:

| field | type | meaning |
| --- | --- | --- |
| `slug` | `string` | URL segment for the project page |
| `name` | `string` | project name, also the link text |
| `summary` | `string` | one line for the project index, plain text |
| `paragraph` | `string` | the overview on the project page, plain text |
| `year` | `string` | year of the work, or an empty string |
| `stack` | `string` | comma-separated stack, or an empty string |
| `repo` | `string` | absolute URL of the repository, or an empty string |
| `live` | `string` | absolute URL of the live site, or an empty string |

The pages show the array in the written order.
A project page shows no meta line and no links when the matching fields are empty.

## 6. Design tokens

Define these tokens on `:root`:

- `--bg: #131211`
- `--fg: #ededed`
- `--fg-strong: #ffffff`
- `--muted: #aaa7a4`
- `--rule: #393633`
- `--link: #ededed`
- `--visited: #c6c2be`
- `--focus: #ffffff`

The stylesheet inlines into the document head at build time.

## 7. Typography and layout

Use `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`. Load no webfont.
Body text is 18px with a line-height of 1.65. Metadata is 14px.
Headings scale from 40px to 68px with a line-height of 1.05 and tracking of -0.035em.
The shell is at most 1120px wide, excluding outer padding.
Biography text has a maximum width of 62 characters.
The desktop portrait is 224px wide. The mobile portrait is 128px wide.
At or below 48rem, the opening and project list use one column.

## 8. Interaction

Production builds include the Vercel Web Analytics bootstrap and the deferred script at `/_vercel/insights/script.js` on every page.
Development pages include no analytics script.
The script and analytics requests use the site origin. No npm dependency is required.
The page has no transition, no animation, and no hover color change.
A link stays underlined in all states.
A focus ring is always visible and it uses the `--focus` color.
The CV link, the GitHub link, the LinkedIn link, the repository link, and the live-site link open in a new tab.

## 9. Accessibility floor

Measure body text, muted text, and every link state against the actual background.
Normal text must reach 4.5:1 contrast. Large text must reach 3:1.
Primary links use dark text on a white background.

Rules:

- Keep one `h1` per page.
- Keep the document language as `en`.
- Keep a visible focus ring. Do not remove the outline.
- Give every link text that makes sense without context.
- Give the portrait an empty `alt` attribute. The name already appears in the introduction.

## 10. Non-goals

- No light theme.
- No theme toggle.
- No image except the one portrait.
- No tracker except Vercel Web Analytics. No cookie.
- No comment system.
- No content management system.
- No client-side framework or island.

## 11. Verification

`npm run check` runs `npm test`, `astro check`, and `scripts/check-size.mjs`.
`npm test` uses Node's built-in test runner and temporary fixtures to test the script rules.
The tests accept the approved Vercel scripts and reject extra scripts, missing analytics, and scripts from another host.
The script fails the run when any of these conditions is true:

1. `dist/` holds a `.js` file.
2. The built HTML file is larger than 14 KB.
3. The output holds a `<link rel="stylesheet">` element.
4. The HTML links to a host other than the site, GitHub, or LinkedIn.
5. A page has a script other than the Vercel Web Analytics bootstrap and loader, or either script is missing.

## 12. Deploy

Vercel settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22 or newer

Add `yuribrunetto.com.br` as the custom domain.
Point the DNS record at Vercel before the first deploy.
`vercel.json` sets `trailingSlash` to `false`. A route URL carries no trailing slash.

Enable Web Analytics in the Vercel project dashboard before deployment.
Deploy the change after you enable Web Analytics. Vercel then serves the analytics routes.
Check for page views in the dashboard after a visit to the deployed site.
See the [Vercel Web Analytics guide](https://vercel.com/docs/analytics/quickstart).
