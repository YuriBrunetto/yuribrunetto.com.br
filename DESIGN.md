---
name: Yuri Brunetto
description: A dark personal portfolio with a circular portrait and a short biography.
colors:
  primary: "#ffffff"
  background: "#131211"
  text: "#ededed"
  muted: "#aaa7a4"
  divider: "#393633"
  link: "#ededed"
  visited: "#c6c2be"
  focus: "#ffffff"
typography:
  display:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "68px"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  display-minimum:
    fontSize: "40px"
  project-title:
    fontSize: 'clamp(22px, 2.5vw, 32px)'
    fontWeight: 500
  project-entry-details:
    fontSize: 'clamp(16px, 1.7vw, 22px)'
    lineHeight: 1.4
  page-title:
    fontSize: "44px"
    fontWeight: 600
  page-title-narrow:
    fontSize: "28px"
    fontWeight: 600
  role:
    fontSize: "28px"
  overview:
    fontSize: "36px"
  overview-narrow:
    fontSize: "22px"
  details:
    fontSize: "24px"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontSize: "14px"
spacing:
  shell-gutter: "48px"
  shell-gutter-narrow: "24px"
  main-top: "88px"
  main-bottom: "96px"
  editorial-main-top: "56px"
  editorial-main-bottom: "48px"
  main-top-narrow: "56px"
  main-bottom-narrow: "64px"
  portrait-gap: "32px"
  portrait-gap-narrow: "16px"
  paragraph-gap: "24px"
components:
  action-link:
    textColor: "{colors.link}"
    typography: "{typography.details}"
    padding: "10px 0"
  site-navigation:
    textColor: "{colors.link}"
    typography: "{typography.label}"
    padding: "24px 0"
  portrait:
    backgroundColor: "{colors.divider}"
    size: "160px"
  portrait-narrow:
    backgroundColor: "{colors.divider}"
    size: "80px"
  project-entry:
    textColor: "{colors.link}"
    typography: "{typography.project-title}"
    padding: "24px 0"
  site-footer:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "24px 0 32px"
---

# Design System: Yuri Brunetto

## Overview

**Creative North Star: "A personal portfolio on warm charcoal"**

Frank Chimero's personal site informs the home page. The portrait and name introduce the biography.
The biography uses the largest text after the name on desktop.

**Key Characteristics:**

- Warm charcoal background and white headings.
- One system sans-serif stack across the site.
- A circular portrait and two text links below the biography and details.
- Underlined links and visible keyboard focus.

## Colors

### Primary

- **White** (`primary`). Use it for page headings and the current navigation link.

### Neutral

- **Warm charcoal** (`background`). Use it for the page and the skip link background.
- **Soft white** (`text`, `link`). Use it for the biography, project overviews, body text, and default links.
- **Warm gray** (`muted`). Use it for the role, location, availability, project summaries, project metadata, and footer copyright.
- **Charcoal gray** (`divider`). Use it for rules and the empty portrait circle.
- **Light warm gray** (`visited`). Use it for visited links.
- **White** (`focus`). Use it for the 2px focus outline with a 5px offset.

## Typography

Use the same system sans-serif stack for all text.
The error page heading uses `clamp(40px, 5.5vw, 68px)` with balanced wrapping.

| Style | Use |
| --- | --- |
| `display` | Error page heading. |
| `page-title`, `page-title-narrow` | Name on the home page and heading on a project page. |
| `project-title` | Linked project names in the index. Sizes range from 22px to 32px. |
| `project-entry-details` | Year and summary in the index. Sizes range from 16px to 22px. |
| `role` | Role beneath the name on the home page. Use 16px at or below 48rem. |
| `overview`, `overview-narrow` | Biography on the home page and overview on each project page. |
| `details` | Location, availability, project detail metadata, and action links. |
| `body` | Body text on the error page. |
| `label` | Navigation and footer at or below 48rem and on the error page. |

## Layout

Center the shell. Cap its total width at 1216px, including 48px of padding on each side.
Limit the biography and project overview to `44ch`. Limit other paragraphs to `62ch`.

The home page, project index, and project detail pages share the same header, footer, and page padding.
The project list uses one column at each screen size.

Above 48rem, the 160px portrait sits 32px to the left of the name and role.
The biography and overview scale from 22px to 36px. Details and action links scale from 16px to 24px.
On the home and project pages, navigation and footer text scale from 16px to 22px.
The header and footer use 12px of vertical padding on those pages.
The main content has 56px of top padding and 48px of bottom padding on those pages.

At or below 48rem, the 80px portrait sits 16px to the left of the name and role.
The footer puts its copyright above its links.

In print, the page body uses black text on white. The print layout adds the URL after each external link.

## Elevation & Depth

The screen background is flat. Thin rules mark the header, footer, and project entries.
Type size and spacing establish the reading order.

## Shapes

Crop the square portrait to a circle with a 50% radius. Project entries use a straight 1px top rule.

## Components

### Links

Keep links underlined with a 4px offset. Thicken the underline to 2px on hover. Use white for active links.

### Navigation

Place Home and Projects at the left and Email at the right. Highlight the current section with white text and a 2px underline. Use `aria-current="page"` for an exact route match. Show the skip link on focus.

### Project entries

Place the underlined name below the top rule. Put the year at the right when present.
Put the summary below the name. Use muted text for the year and summary.

### Project details

Place the muted year and stack below the heading. Allow long words in the stack to wrap.
Set the overview in the same style as the home page biography.
Group All projects and the available external links beneath the overview.

### Footer

Put © 2026 at the left and the GitHub, LinkedIn, and CV links at the right. Let links wrap in narrow layouts.

## Do's and Don'ts

- Do use the system sans-serif stack.
- Do keep links underlined and keyboard focus visible.
- Do preserve the reading order from the name to the biography and action links.
- Don't load a webfont or add a screen theme toggle.
- Don't add shadows, gradients, or animations.
