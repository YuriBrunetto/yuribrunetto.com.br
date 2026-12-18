# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters, hiring managers, and other engineers. They arrive from a CV, a message, or a search. They scan the page on a phone or on a laptop. They want to know who this person is, what he builds, and how to make contact.

## Product Purpose

The page is the personal portfolio of Yuri Brunetto. It states who he is, what he builds, and how to reach him. Success means one clear reading and one contact.

## Positioning

A working engineer with a written history. The page shows the person, the biography, and the shipped projects. It asks for no sign-up.

## Operating Context

The site is a small set of static routes. It deploys to Vercel. The owner edits the data files and the documents in the repository. Vercel Web Analytics measures page views through the site origin. It is the only client JavaScript.

## Capabilities and Constraints

- Routes: `/`, `/projects`, `/projects/<slug>`, and `/404`.
- Astro 7 with the static output. Vercel builds it.
- Only Vercel Web Analytics can run client JavaScript. Load no webfont or resource from a third-party host.
- The site is dark at all times, with no theme toggle.
- One 576×576 portrait at `public/portrait.jpg`. It appears as a circle to the left of the name and role.
- The HTML budget is 14 KB for each page. The CSS budget is 4 KB.

## Brand Commitments

The name "Yuri Brunetto" and the address `yuribrunetto.com.br` are fixed.
The copy is English and plain. The page is for a person, not for a company.
The home page uses a warm charcoal background and system sans-serif type.
The portrait and name introduce the biography.

## Evidence on Hand

- The biography, the location line, and the availability line in `src/data/site.ts`.
- Availability for software engineering and software architecture roles.
- The portrait at `public/portrait.jpg`.
- Five project entries in `src/data/projects.ts`. Mycroft appears first and links to its [live site](https://mycroft-gules-nu.vercel.app/).
- The Mycroft repository is private. The other four entries link to GitHub. The BuildSquire entry uses the public repository facts.
- The CV at `public/cv-yuri-brunetto.pdf`.
- No testimonials, logos, or case studies. Future work must not invent them.

## Product Principles

1. State the facts. Add no claim the work does not support.
2. Keep the reading path short and clear.
3. Keep the site fast. Allow only the analytics script and its bootstrap. Load no webfont.
4. Let the person lead. The portrait, the name, and the biography come first.
5. Keep the contact one step away.
