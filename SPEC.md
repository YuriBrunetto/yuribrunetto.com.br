# SPEC

## 1. Overview

This repository holds the personal portfolio of Yuri Brunetto.
The site is a small set of static pages.
The site uses Astro 7. Vercel Web Analytics is the only client JavaScript.
The site deploys to Vercel.

## 2. Design intent

The site uses a system sans-serif font and a warm charcoal background.
The home page draws on Frank Chimero's personal site. The biography is the main text.
The circular portrait sits to the left of the name and role at each screen size.
Home and project page actions use underlined text links on the page background.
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

The home page begins with the portrait, name, and role. The biography follows this group.
The biography has three sentences or fewer. Location and availability form one group below it.
The Write to me and Explore projects links follow that group.
The portrait has an empty alt attribute and keeps its circular shape.
The home page has no work history or project list.

The project index has one heading and an ordered list in a single column.
A thin rule marks the top of each entry.
The linked name sits at the left. The year, when present, sits at the right.
The summary appears below the name.

Each project page shows the name and overview. The year and stack appear below the name when present.
The links below the overview include All projects and any available Repository or Live site links.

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
Mycroft appears first in the list of five projects.
Its repository is private. Its Live site link points to `https://mycroft-gules-nu.vercel.app/`.
The other four entries link to their GitHub repositories.
Omit the metadata line when the year and stack are empty.
Omit each external link when its field is empty.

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
The error page uses 18px body text with a line-height of 1.65.
Its heading scales from 40px to 68px, with a line-height of 1.05 and tracking of -0.035em.
The shell is at most 1120px wide, excluding outer padding.
The table specifies the home page sizes.

| Element | Above 48rem | At or below 48rem |
| --- | --- | --- |
| Portrait | 160px | 80px |
| Gap between portrait and text | 32px | 16px |
| Name, weight 600 | 44px | 28px |
| Role | 28px | 16px |
| Biography | 22px to 36px | 22px |
| Location and availability | 16px to 24px | 16px |
| Action links | 16px to 24px | 16px |
| Navigation and footer | 16px to 22px | 14px |

The biography has a maximum width of `44ch`.
Use muted text for the role, location, and availability.

Project pages use the same header, footer, and page padding as the home page.
Project entries use linked names at 22px to 32px with a weight of 500.
The year and summary use muted text at 16px to 22px.

Project headings use the same size and weight as the name on the home page.
The year and stack use muted text at 16px to 24px.
Use the biography style for the overview. Use the home page action style for the links.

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
4. The HTML links to a host other than the site, GitHub, or LinkedIn, except for the exact Mycroft URL below.
5. A page has a script other than the Vercel Web Analytics bootstrap and loader, or either script is missing.

Allow `https://mycroft-gules-nu.vercel.app/` only as the destination of an anchor link.
Load no resource from that URL.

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
