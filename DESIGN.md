---
name: Yuri Brunetto
description: A dark personal portfolio with large headings and a circular portrait.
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
    fontSize: "26px"
    fontWeight: 500
    lineHeight: 1.3
  role:
    fontSize: "22px"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  body-small:
    fontSize: "16px"
  label:
    fontSize: "14px"
rounded:
  pill: "999px"
spacing:
  shell-gutter: "48px"
  shell-gutter-narrow: "24px"
  main-top: "88px"
  main-bottom: "96px"
  main-top-narrow: "56px"
  main-bottom-narrow: "64px"
  intro-gap: "80px"
  intro-gap-narrow: "40px"
  project-column-gap: "56px"
  paragraph-gap: "24px"
components:
  primary-link:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.background}"
    typography: "{typography.body-small}"
    rounded: "{rounded.pill}"
    padding: "10px 22px"
  secondary-link:
    textColor: "{colors.link}"
    typography: "{typography.body-small}"
    padding: "10px 0"
  site-navigation:
    textColor: "{colors.link}"
    typography: "{typography.label}"
    padding: "24px 0"
  portrait:
    backgroundColor: "{colors.divider}"
    size: "224px"
  portrait-narrow:
    backgroundColor: "{colors.divider}"
    size: "128px"
  project-entry:
    textColor: "{colors.link}"
    typography: "{typography.project-title}"
    padding: "28px 0 40px"
  site-footer:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    padding: "24px 0 32px"
---

# Design System: Yuri Brunetto

## Overview

**Creative North Star: "A personal portfolio on warm charcoal"**

The portfolio takes its visual cues from Grok's product pages. Large headings, muted copy, and thin rules give the name and projects a clear reading order.

The portrait and biography lead the home page. A single white contact link stands out against the dark background.

**Key Characteristics:**

- Warm charcoal background and white headings.
- One system sans-serif stack across the site.
- A circular portrait and one pill-shaped contact link.
- Underlined links and visible keyboard focus.

## Colors

### Primary

- **White** (`primary`). Use it for page headings, the role line, the current navigation link, and the contact pill. Use `background` for the pill text.

### Neutral

- **Warm charcoal** (`background`). Use it for the page and the skip link background.
- **Soft white** (`text`, `link`). Use it for body text and default links.
- **Warm gray** (`muted`). Use it for the biography, project summaries, metadata, and the footer copyright.
- **Charcoal gray** (`divider`). Use it for rules and the empty portrait circle.
- **Light warm gray** (`visited`). Use it for visited links. The primary contact link retains its pill colors in every state.
- **White** (`focus`). Use it for the 2px focus outline with a 5px offset.

## Typography

Use the same system sans-serif stack for all text. Page headings use `clamp(40px, 5.5vw, 68px)` with balanced wrapping.

| Style | Use |
| --- | --- |
| `display` | Each page's main heading. The font size scales between the minimum and maximum values. |
| `project-title` | Linked project names in the project index. |
| `role` | Role beneath the name on the home page. |
| `body` | Introductory paragraphs and project details. |
| `body-small` | Project summaries, availability, and action links. |
| `label` | Navigation, location, project metadata, and the footer. |

## Layout

Center the shell. Cap its total width at 1216px, including 48px of padding on each side. Limit paragraphs to `62ch` and project details to 800px.

Above 48rem, the home page places text and actions in a flexible left column. The 224px portrait sits on the right, aligned to the top. The project index uses two equal columns.

At 48rem and below, the home page and project index each use one column. The 128px portrait appears above the text and actions. The footer puts its copyright above its links.

In print, the page body uses black text on white. The print layout adds the URL after each external link.

## Elevation & Depth

The screen background is flat. Thin rules mark the header, footer, and project entries. Type size, spacing, and the white contact pill establish emphasis.

## Shapes

Crop the square portrait to a circle with a 50% radius. Use the pill radius for the primary contact link. Project entries use a straight 1px top rule.

## Components

### Links

Keep links underlined with a 4px offset. Thicken the underline to 2px on hover. Use white for ordinary active links. Keep the contact pill colors fixed.

### Navigation

Place Home and Projects at the left and Email at the right. Highlight the current section with white text and a 2px underline. Use `aria-current="page"` for an exact route match. Show the skip link on focus.

### Project entries

Place the linked title below the top rule. Put the summary 16px below the title and the year, when present, 24px below the summary. Allow long words in project detail metadata to wrap.

### Footer

Put © 2026 at the left and the GitHub, LinkedIn, and CV links at the right. Let links wrap in narrow layouts.

## Do's and Don'ts

- Do use the system sans-serif stack.
- Do keep links underlined and keyboard focus visible.
- Do preserve the text reading order when the portrait moves above the text.
- Don't load a webfont or add a screen theme toggle.
- Don't add shadows, gradients, or animations.
