# SPEC

## 1. Overview

This repository holds the personal portfolio of Yuri Brunetto.
The site is one static page.
The site uses Astro 7 and it ships no client JavaScript.
The site deploys to Vercel.

## 2. Design intent

The typography is a technical monospace.
The reference is a terminal session and a printed CV.
The page holds these decisions:

- one monospace family at 17px with a relaxed leading
- one hairline color for rules
- one round portrait beside the name and the biography
- no border radius except the portrait, no shadow, no gradient, no animation
- native underline on links

The palette is dark. The page is dark at all times, with no toggle.
The background is `#111111`.

## 3. Routes

The build produces three routes:

- `/` holds the only content.
- `/404` holds the error page.
- `/robots.txt` comes from `public/`.
- `/favicon.svg` comes from `public/`.

There is no sitemap, because one page does not need a sitemap.
There is no feed, because the site has no articles.

## 4. Page content

The `/` page shows these items in this order:

1. One `header` element with the class `intro`. It holds the portrait and the text column.
2. The portrait, as the first child of the header. It is a round block of 96px. It holds the `img` element when `site.portrait` has a path, and a plain color block when it does not.
3. The name, as an `h1`.
4. The biography, as one `p` with the class `bio`. It has three sentences or fewer.
5. The location line, as one `p` with the class `meta`.
6. The heading `Projects`, as an `h2`.
7. The project list, as an `ol`. Each item holds a project name as a link, and a one-line summary on the next line.
8. The availability line, as one `p` with the class `closing`. It holds one sentence and one `mailto` link.
9. Three contact links, inside `footer`.

The page has no navigation. One page needs no navigation.
The page has no work history.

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

`src/data/projects.ts` exports the array `projects`. Each entry has these fields:

| field | type | meaning |
| --- | --- | --- |
| `name` | `string` | project name, also the link text |
| `summary` | `string` | one line, plain text |
| `href` | `string` | absolute URL, on GitHub |

The page shows the array in the written order.

## 6. Design tokens

Define these tokens on `:root`:

- `--bg: #111111`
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
| body | 17px | 400 | line-height 1.55, letter-spacing 0 |
| `h1` | 30px | 700 | line-height 1.15, letter-spacing −0.02em, margin-bottom 12px |
| `h2` | 13px | 700 | uppercase, letter-spacing 0.08em, color `--muted`, margin-top 56px |
| bio | 21px | 400 | line-height 1.45, letter-spacing −0.01em |
| meta and summaries | 15px | 400 | color `--muted` |
| portrait | 96px | — | round, 72px below 30rem |
| measure | — | — | `max-width: 38rem` |

The font stack is `ui-monospace, "SF Mono", Menlo, Consolas, monospace`.
The build loads no webfont.

## 8. Interaction

The page has no client JavaScript.
The page has no transition, no animation, and no hover color change.
A link stays underlined in all states.
A focus ring is always visible and it uses the `--focus` color.

## 9. Accessibility floor

Measure each pair against the `#111111` background:

| pair | ratio | AA normal text |
| --- | --- | --- |
| `--fg` | 16.1:1 | pass |
| `--muted` | 7.1:1 | pass |
| `--link` | 9.0:1 | pass |
| `--visited` | 7.5:1 | pass |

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
- No analytics, tracker, or cookie.
- No comment system.
- No content management system.
- No client-side framework or island.

## 11. Verification

`npm run check` runs `astro check` and `scripts/check-size.mjs`.
The script fails the run when any of these conditions is true:

1. `dist/` holds a `.js` file.
2. The built HTML file is larger than 14 KB.
3. The output holds a `<link rel="stylesheet">` element.
4. The HTML links to a host other than the site, GitHub, or LinkedIn.

## 12. Deploy

Vercel settings:

- Framework preset: Astro
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22 or newer

Add `yuribrunetto.com.br` as the custom domain.
Point the DNS record at Vercel before the first deploy.
