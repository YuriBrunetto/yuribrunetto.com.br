# SPEC

## 1. Overview

This repository holds the personal portfolio of Yuri Brunetto.
The site is a small set of static pages.
The site uses Astro 7. Vercel Web Analytics is the only client JavaScript.
The site deploys to Vercel.

## 2. Design intent

The typography is a technical monospace.
The reference is a terminal session and a printed CV.
The page holds these decisions:

- one monospace family at 16px with a relaxed leading
- one hairline color for rules
- one round portrait beside the name and the biography
- no border radius except the portrait, no shadow, no gradient, no animation
- native underline on links

The palette is dark. The page is dark at all times, with no toggle.
The background is `#000`.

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

The `/` page shows these items in this order:

1. One `header` element with the class `intro`. It holds the portrait and the text column.
2. The portrait, as the first child of the header. It is a round block of 96px. It holds the `img` element when `site.portrait` has a path, and a plain color block when it does not.
3. The name, as an `h1`.
4. The biography, as one `p` with the class `bio`. It has three sentences or fewer.
5. The location line, as one `p` with the class `meta`.
6. The availability line, as one `p` with the class `closing`. It holds one sentence and one `mailto` link.
7. Five contact links, inside `footer`: Email, GitHub, LinkedIn, CV, and Projects.

The page has no header navigation. The footer holds the links.
The CV link points to `/cv-yuri-brunetto.pdf` and opens in a new tab.

The `/projects` page shows these items in this order:

1. The heading `Projects`, as an `h1`.
2. The project list, as an `ol` with the class `projects`. Each item holds a project name as a link to `/projects/<slug>`, and a one-line summary on the next line.
3. One `Home` link, inside `footer`.

The `/projects/<slug>` page shows these items in this order:

1. The project name, as an `h1`.
2. One `p` with the class `meta`. It holds the year and the stack, when the data has them.
3. One `p` with the project overview.
4. One `p` with the class `links`. It holds the `Repository` link and the `Live site` link, when the data has them.
5. The `All projects` link and the `Home` link, inside `footer`.

The `/404` page shows one `h1`, one sentence, and the `Home` and `Projects` links inside `footer`.

The home page has no work history.

## 5. Data model

`src/data/site.ts` exports the constant `site`:

| field | type | meaning |
| --- | --- | --- |
| `name` | `string` | the full name |
| `role` | `string` | one line for the title tag |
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

- `--bg: #000`
- `--fg: #ededed`
- `--fg-strong: #ffffff`
- `--muted: #9e9e9e`
- `--rule: #2f2f2f`
- `--link: #8ab4f8`
- `--visited: #c58af9`
- `--focus: #ffffff`

The stylesheet inlines into the document head at build time.

## 7. Typography

| element | size | weight | other |
| --- | --- | --- | --- |
| body | 16px | 400 | line-height 1.55, letter-spacing 0 |
| `h1` | 24px | 700 | line-height 1.2, letter-spacing −0.01em, margin-bottom 12px |
| bio | 16px | 400 | line-height 1.55, letter-spacing 0 |
| project name on the index | 16px | 700 | — |
| meta and summaries | 13px | 400 | color `--muted` |
| portrait | 96px | — | round, 72px below 30rem |
| measure | — | — | `max-width: 38rem` |

The font stack is `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.
The build loads no webfont.

## 8. Interaction

Production builds include the Vercel Web Analytics bootstrap and the deferred script at `/_vercel/insights/script.js` on every page.
Development pages include no analytics script.
The script and analytics requests use the site origin. No npm dependency is required.
The page has no transition, no animation, and no hover color change.
A link stays underlined in all states.
A focus ring is always visible and it uses the `--focus` color.
The CV link, the GitHub link, the LinkedIn link, the repository link, and the live-site link open in a new tab.

## 9. Accessibility floor

Measure each pair against the `#000` background:

| pair | ratio | AA normal text |
| --- | --- | --- |
| `--fg` | 17.9:1 | pass |
| `--muted` | 7.8:1 | pass |
| `--link` | 10.0:1 | pass |
| `--visited` | 8.4:1 | pass |

Rules:

- Keep one `h1` per page.
- Keep the document language as `en`.
- Keep a visible focus ring. Do not remove the outline.
- Give every link text that makes sense without context.
- Give the portrait an empty `alt` attribute. The name already sits beside it.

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
