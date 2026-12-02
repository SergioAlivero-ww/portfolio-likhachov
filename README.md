# Likhachov / Pathway · Portfolio v2

Portfolio of Serhii Likhachov: AI automations, n8n and API integrations.
Texts come from `content.md`. Rules for the project are in `CLAUDE.md`.

## Stack
Astro 7 · Tailwind CSS 4 · MDX · React (only for the Radar card, the part that moves) · TypeScript.
Fonts: IBM Plex Sans and IBM Plex Mono, hosted locally (@fontsource).

## Commands
```
npm install       # once
npm run dev       # local server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # preview the build
npx astro check   # type check
```

Live at https://portfolio-likhachov.pages.dev. Cloudflare Pages builds with `npm run build`
and publishes `dist/`. `netlify.toml` is only kept so the old Netlify address redirects
to the new one (Cloudflare ignores that file).

## Structure
```
src/
  styles/global.css        design tokens (colours, fonts, sizes, 8 px grid) + base styles
  layouts/BaseLayout.astro <head>, meta tags, fonts, navigation, footer
  pages/index.astro        home page § 00–§ 05
  pages/work/[slug].astro  one page per project, shared header
  content.config.ts        the "work" collection (fields of a project)
  content/work/*.mdx       projects: front matter = register data (+ "sheet" for JS
                           projects), body = case study or, for JS projects, the drawings
  components/              Nav, SectionHead, Button, Figure, StatBar, SpecTable,
                           Register, Footer, EmailCopy, RadarReportCard (React)
  components/case/         blocks for case studies (CaseSection, Decision, …)
  components/sheet/        shared template of the JS project pages (ProjectSheet) + its blocks
  components/figures/      technical drawings (SVG): FlowFigure, TreeFigure, CodeFigure
                           take their labels from MDX; the Radar drawings are drawn by hand
public/cv/                 CV files (EN and PL)
```

## Adding a project
1. Create `src/content/work/my-project.mdx`.
2. Fill the front matter: `number` (next free one, e.g. "006"), `title`, `stack`,
   `description`, optional `hardPart`, `live`, `code`, `meta`.
3. Write the case study below the front matter with `<CaseSection label="…">`.
   Or, for a small project, use the shared template: add `lead`, `stats` and `sheet`
   (summary, why, features, hardParts, audit or knownIssue, learned) to the front matter
   and put only the architecture drawings in the body (see `journalist.mdx`).
   No page needed? Add `page: false`.
   Shown in § 01 Selected work? Add `featured: true` (Radar has it). The register then
   shows only a short row with "Featured above." and a link up to § 01.

The project appears in the register on the home page automatically, sorted by number,
and gets its own page at `/work/my-project/`.
