# ericlauber.com

[![CI](https://github.com/EricLauber/EricLauber.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/EricLauber/EricLauber.github.io/actions/workflows/ci.yml) [![Deploy](https://github.com/EricLauber/EricLauber.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/EricLauber/EricLauber.github.io/actions/workflows/deploy.yml)

This is the source for [ericlauber.com](https://www.ericlauber.com), Eric Lauber's personal site. Eric is a Professional Engineer working as a software engineering leader, writing about engineering discipline, leading people, AI-augmented work, and whatever he's currently learning in public.

Built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS 4.

## Local setup

Requires Node.js 26 (pinned in `.nvmrc`).

```bash
npm ci
npx playwright install chromium   # only needed for npm run test:e2e
npm run dev
```

The site is available at `http://localhost:3000`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Build the static site into `out/`. |
| `npm run start` | Serve `out/` locally the way GitHub Pages does (run `build` first). |
| `npm run lint` | Run ESLint, then lint the Markdown docs. |
| `npm run lint:md` | Lint the Markdown docs only (markdownlint). |
| `npm test` | Run the unit/component test suite (Vitest) once. |
| `npm run test:coverage` | Run the unit/component suite with a coverage report. |
| `npm run test:watch` | Run the unit/component suite in watch mode. |
| `npm run test:e2e` | Run the Playwright suite: real-browser navigation, stateful interactions, and accessibility (axe, every route, light + dark mode) against the static build. |

## Project structure

- `src/app/`: routes (App Router). `writing/[slug]/page.tsx` renders MDX posts. `icon.svg`, `apple-icon.png`, and `favicon.ico` are the site icons, all made from the EL mark in `public/images/el-mark.svg`.
- `src/components/`: shared UI. `experience/`, `mdx/` and `writing/` group components that are only used together.
- `src/lib/posts.ts`: reads and parses the `.mdx` files in `src/content/posts/`. It's the single source of truth for post metadata.
- `src/content/posts/`: blog posts, as `.mdx` files with frontmatter.
- `tests/`: Vitest unit and component tests, organized roughly like `src/`.
- `tests/e2e/`: Playwright specs. They run in a real browser against the static build and test behavior across pages, so they don't mirror `src/`.
- `.github/workflows/`: CI and the GitHub Pages deployment.

## Writing a new post

Create `src/content/posts/<slug>.mdx` with frontmatter:

```yaml
---
title: "Post Title"
date: "YYYY-MM-DD"
tags: ["engineering", "ai"]
excerpt: "One sentence shown in the post list."
---
```

Optional frontmatter:

- `external: { url, sourceName }`: for a post that's only a link to somewhere else. The card links out instead of to `/writing/[slug]`.
- `attribution: { name, logo }`: credits work done under another organization's name. Unlike `external`, the card still links to the post on this site.

Inside the post body, `<Figure src="..." alt="..." caption="..." />` and `<Preface label="...">...</Preface>` work as JSX without an import, because they're registered as MDX components in `writing/[slug]/page.tsx`. Markdown `##` headings get the site's accent underline automatically, so posts need no manual styling.

## CI/CD

The site is a static export (`output: 'export'` in `next.config.ts`), hosted on GitHub Pages.

- **Pull requests** run `ci.yml`: lint, the unit and component suite with coverage, and the full Playwright suite, as separate jobs.
- **Pushes to `main`** run `deploy.yml`: the same checks, then a static build uploaded and deployed to Pages. Nothing deploys unless every check passes.

## License

Not yet decided. No license is currently declared for this repository.

Regardless of any future code license, this repository's content (Eric Lauber's name, biography, photos, and original writing) is not available for reuse.
