# AGENTS

Read `SPEC.md` before you change the site.
`SPEC.md` holds the requirements. This file holds the procedure.

## Commands

| task | command |
| --- | --- |
| install | `npm install` |
| develop | `npm run dev` |
| build | `npm run build` |
| check | `npm run check` |
| preview the build | `npm run preview` |

Run `npm run check` before you report a change.
Do not report a change until the command exits with code 0.

## Invariants

These rules hold for every change. A change that breaks one is wrong, even if it looks better.

1. Allow only the Vercel Web Analytics bootstrap and its same-origin script. `dist/` holds no `.js` file.
2. Load no webfont. Use the system sans-serif stack.
3. Make no third-party request. The page contacts no other host.
4. Keep the page dark. Do not add a theme toggle or a light theme.
5. Keep the site to the home page, the projects index, the project pages, and the error page. Do not add a page without a change to `SPEC.md`.
6. Keep the HTML under 14 KB and the CSS under 4 KB.
7. Keep every link underlined and give every focus state a visible ring.

## File map

| path | holds |
| --- | --- |
| `src/data/site.ts` | name, biography, portrait path, contact URLs |
| `src/data/projects.ts` | the ordered project list |
| `src/layouts/Page.astro` | document head, body shell, slots |
| `src/pages/index.astro` | the home page |
| `src/pages/projects/index.astro` | the project index |
| `src/pages/projects/[slug].astro` | one page for each project |
| `src/pages/404.astro` | the error page |
| `src/styles/global.css` | every style rule |
| `scripts/check-size.mjs` | the build budget check |
| `vercel.json` | Vercel routing for the route URLs |
| `public/` | static files, copied as they are |

## Procedure

1. Read the task and find the affected file in the file map.
2. Change the smallest number of files that completes the task.
3. Update `SPEC.md`, and update `AGENTS.md`, when a decision changes them.
4. Update `ROADMAP.md` when a change adds a phase.
5. Update `PRODUCT.md` when a change alters product facts.
6. Run `npm run check`.
7. Repair every finding. Run the check again.
8. Report the files you changed and the check result.

## Content rules

- Write the copy in English.
- Keep the biography at three sentences or fewer.
- Use a plain verb where a noun phrase would do. Write "build the page", not "perform a build of the page".
- Do not use a semicolon. Write two sentences.
- Do not add a marketing adjective. State the measurement instead.

## Prompt language

Use the `asd-ste100` skill for every English text you write in this project.
This text includes your replies, commit messages, code comments, and documents.
Use Strict mode for an instruction, an error message, or a tool description.
Use STE-flavored mode for prose, such as a README or a pull-request note.
When the user asks you to write a prompt, apply Strict mode to that prompt.
Load the skill before you write the text.
The skill is in `.agents/skills/asd-ste100`.

## When a change needs a new dependency

Ask before you add one.
Most tasks need no dependency. The site uses Astro, TypeScript, and nothing else.
