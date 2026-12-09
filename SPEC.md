# SPEC

## 1. Overview

This repository holds the personal portfolio of Yuri Brunetto.
The site is one static page.
The site uses Astro 7 and it ships no client JavaScript.
The site deploys to Cloudflare Pages.

## 2. Design intent

The typography copies a web page from 2001.
The rasterizer stays modern, because browsers cannot reproduce GDI bitmap hinting.
So the reference is the set of typographic decisions from that period:

- small Arial at a tight leading
- one hairline color for rules
- no border radius, no shadow, no gradient, no animation
- native underline on links

The palette is dark. The page is dark at all times, with no toggle.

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

1. The name, as an `h1`.
2. The biography, as one `p`. It has three sentences or fewer.
3. The location line, as one `p` with the class `meta`.
4. The heading `Projects`, as an `h2`.
5. The project list, as an `ol`. Each item holds a project name as a link and a one-line summary.
6. The heading `Work`, as an `h2`.
7. The work history, as an `ol`. Each item holds a role, a company, and a period.
8. The availability line, as one `p` with the class `closing`. It holds one sentence and one `mailto` link.
9. Three contact links, inside `footer`.

The page has no navigation. One page needs no navigation.

## 5. Data model

`src/data/site.ts` exports the constant `site`:

| field | type | meaning |
| --- | --- | --- |
| `name` | `string` | the full name |
| `role` | `string` | one line for the title tag |
| `bio` | `string` | the biography, plain text |
| `location` | `string` | where the person works from, one line |
| `availability` | `string` | the role the person is open to, one line |
| `email` | `string` | address for the `mailto` link |
| `github` | `string` | absolute profile URL |
| `linkedin` | `string` | absolute profile URL |

`src/data/work.ts` exports the array `work`. Each entry has these fields:

| field | type | meaning |
| --- | --- | --- |
| `company` | `string` | employer name |
| `role` | `string` | job title |
| `start` | `string` | year, four digits |
| `end` | `string` | year, or the string `now` |
| `note` | `string` | optional, one line, omitted by default |

The page shows the array in the written order. Put the newest job first.

`src/data/projects.ts` exports the array `projects`. Each entry has these fields:

| field | type | meaning |
| --- | --- | --- |
| `name` | `string` | project name, also the link text |
| `summary` | `string` | one line, plain text |
| `href` | `string` | absolute URL, on GitHub |

The page shows the array in the written order.

## 6. Design tokens

Define these tokens on `:root`:

- `--bg: #212121`
- `--fg: #ededed`
- `--fg-strong: #ffffff`
- `--muted: #9e9e9e`
- `--rule: #383838`
- `--link: #8ab4f8`
- `--visited: #c58af9`
- `--focus: #ffffff`

The stylesheet inlines into the document head at build time.

## 7. Typography

| element | size | weight | other |
| --- | --- | --- | --- |
| body | 14px | 400 | line-height 1.45, letter-spacing 0 |
| `h1` | 18px | 700 | margin-bottom 6px |
| `h2` | 14px | 700 | margin-top 40px |
| meta, dates and summaries | 13px | 400 | color `--muted` |
| measure | — | — | `max-width: 34rem` |

The font stack is `Arial, "Helvetica Neue", Helvetica, sans-serif`.
The build loads no webfont.

## 8. Interaction

The page has no client JavaScript.
The page has no transition, no animation, and no hover color change.
A link stays underlined in all states.
A focus ring is always visible and it uses the `--focus` color.

## 9. Accessibility floor

Measure each pair against the `#212121` background:

| pair | ratio | AA normal text |
| --- | --- | --- |
| `--fg` | 13.9:1 | pass |
| `--muted` | 6.1:1 | pass |
| `--link` | 7.7:1 | pass |
| `--visited` | 6.5:1 | pass |

Rules:

- Keep one `h1` per page.
- Keep the document language as `en`.
- Keep a visible focus ring. Do not remove the outline.
- Give every link text that makes sense without context.

## 10. Non-goals

- No light theme.
- No theme toggle.
- No image, avatar, or logo.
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

Cloudflare Pages settings:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 22 or newer

Add `yuribrunetto.com.br` as the custom domain.
Point the DNS record at Cloudflare before the first deploy.
