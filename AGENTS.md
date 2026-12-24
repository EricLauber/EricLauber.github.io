# Agent instructions

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Project-specific conventions (ericlauber.dev)

These are conventions and known failure modes specific to this repo, learned the hard way. The generic Next.js guidance above still applies — this section adds to it, not replaces it.

### Color tokens — read this before touching any `bg-accent*` class

`--color-accent` and `--color-accent-solid` are NOT interchangeable, even though they're both "the accent color."

- `--color-accent`: for **text** — links, active nav state, taglines. Tuned per theme (bright in dark mode, for legibility against near-black).
- `--color-accent-solid`: for **solid-fill backgrounds behind white text** — active toggle buttons, badges ("Current"), active filter pills. Constant across both themes.

Using `bg-accent` for a solid fill will pass light mode and silently fail WCAG contrast in dark mode (bright blue background + white text ≈ 2.75:1, needs 4.5:1). This exact bug has been reintroduced multiple times in this project. If you're adding a new solid-fill button or badge, use `bg-accent-solid`, not `bg-accent`.

`--color-text-muted` must satisfy contrast against BOTH `--color-surface` and `--color-surface-muted` — they're different luminance values, and a value that passes against one can fail against the other. Check both before considering a text-muted change "done."

### Component patterns to follow

- **Section pattern** (Home, /experience, /about): an H2 rendered with `SectionHeading` (`src/components/SectionHeading.tsx`) lives OUTSIDE any card background, THEN a separate `bg-surface-muted rounded-2xl p-5` wrapper for content. `SectionHeading` draws the accent rule as a bottom border on a fit-content heading, so the rule spans the heading text (and the column when a heading wraps). Don't hand-roll H2s with a separate underline div. MDX `##` headings in blog posts use it automatically via the `h2` override in `src/app/writing/[slug]/page.tsx`, so don't add underlines inside `.mdx` files.
- **Blog body text** is regular weight (400) with bold at 700, so emphasis stands out. Other pages keep medium (500) body text. Inter loads its real italic, so `<em>` and `*text*` use true italics rather than a faked slant.
- **LogoBadge** (`src/components/LogoBadge.tsx`) is the shared component for any image-or-initials badge. Don't hand-roll inline badge markup — this happened once (PostCard) and became tech debt that had to be fixed later.
- **Tag** (`src/components/Tag.tsx`) and any badge/pill component needs a visible `border`, not just a background fill — a fill-only pill can disappear against certain backgrounds when reused in a new context.
- Page files define their own typed data arrays using `Omit<ComponentProps, 'excludedProp'>` rather than a hand-maintained duplicate interface — duplicate interfaces drift out of sync silently.

### Known recurring bugs (all confirmed, all have bitten this project)

- Tailwind class typos silently no-op — no error, no visual effect. Common one: `rounded-2x1` (digit one) vs `rounded-2xl` (letter L).
- `next/image` requires `public/` at the **project root**, not inside `src/`.
- PNG assets can have a transparency bug from indexed/palette color mode with 1-bit alpha. Fix: `convert file.png -type TrueColorAlpha PNG32:out.png`, or ensure the export tool uses true 32-bit RGBA, not "auto-detect" bit depth.
- `lucide-react` v1 has NO brand/logo icons (GitHub, LinkedIn, etc.) — use `react-icons/fa` for those specifically. `lucide-react` is fine for generic icons only.
- `jsdom` has a known incompatibility with this Vitest version — `happy-dom` is the working substitute (already configured).
- Hydration mismatches: never branch in JS on client-only state (`document`/`localStorage`) for what renders. `ThemeToggle` renders BOTH icons always and uses pure CSS (`dark:hidden` / `hidden dark:block`) to pick the visible one — follow this pattern for anything else that depends on client-only state.
- Stale `.next` cache can serve old CSS after a `globals.css` edit that "doesn't seem to apply." Fix: `rm -rf .next && npm run dev` (PowerShell: `Remove-Item -Recurse -Force .next`).
- Filenames that differ only by case collide on Windows and macOS. This repo once tracked both `Marathon.png` and `marathon.png`, so one always showed as modified. Use lowercase filenames for new assets.
- Apostrophes in JSX **text content** need `&apos;` (or double-quote the string) — this is JSX-text-specific and does NOT apply to plain string values inside `.ts`/`.tsx` data objects.

### Testing gotchas specific to this codebase

- `ExperienceContent`'s short/long accordion keeps BOTH states permanently mounted in the DOM — visibility is controlled purely by CSS (`grid-rows-[0fr]` + `overflow-hidden`), never by conditional rendering. This means:
  - In Vitest (`happy-dom`): `queryByText(...).not.toBeInTheDocument()` will NOT work to prove something is hidden — the element is still there. Assert on the collapsing container's className instead.
  - In Playwright: an element inside the collapsed long-mode section (e.g. a `ClientList` link) is NOT clickable until "Detailed" mode is clicked first — Playwright will find the locator but time out retrying the click, since the container has zero height. Click "Detailed" before interacting with anything inside it.
- `Nav`'s mobile drawer is also always-mounted, CSS-hidden via `hidden`/`translate-x-full`. Scope Testing Library queries to `within(screen.getByRole('navigation'))` to avoid matching the drawer's duplicate copy of every nav link.
- Two `ThemeToggle` instances exist simultaneously in the DOM (desktop row + mobile row) — tests should expect `getAllByLabelText(...)` with length 2, not a single match.

### Cross-platform notes (Windows, WSL, Linux CI)

- Development happens on both Windows and Linux. `.gitattributes` stores every text file with LF endings; don't rely on editor line-ending settings.
- `.nvmrc` pins the Node major version used locally.
- Tests must not assume `/` as the path separator. Use `path.basename` / `path.join`, never `split('/')` (this broke `posts.test.ts` on Windows).
- Node 25+ defines its own global `localStorage`, which hides happy-dom's. `tests/setup.ts` puts happy-dom's storage back; don't remove that.
- ESLint 10 runs `eslint-config-next` through `@eslint/compat`'s `fixupConfigRules`, because its bundled React, import and jsx-a11y plugins don't support ESLint 10 yet. Remove the shim once they do.
- Tailwind 4 doesn't give buttons a pointer cursor. `globals.css` restores it for all buttons in a base-layer rule, so new buttons need nothing extra.

### Markdown

- Don't hard-wrap Markdown. Each paragraph or list item is one line; readers rely on word wrap, and one-line paragraphs keep diffs to the sentence that changed.
- `npm run lint` also runs `markdownlint-cli2` on every `.md` file (config in `.markdownlint-cli2.jsonc`, line length rule off). Give every fenced code block a language, and keep table pipes in one consistent style.
- MDX posts aren't linted by markdownlint, because it can't parse their JSX.

### Before assuming an edit "took"

Files have, more than once in this project's history, been discussed and agreed upon but not actually saved to disk — the conversation moves on, but the file on disk still has the old content. Before reporting back that something is "still broken" after a fix was applied, `cat` the actual file and confirm the expected change is really there.

### Static export and GitHub Pages

- `next.config.ts` uses `output: 'export'`: `next build` writes plain files to `out/`, and GitHub Pages serves them. There is no Node server, so server-only features (API routes, middleware, on-demand rendering, the image optimizer, custom headers or redirects) are not available.
- `images: { unoptimized: true }` is required by the export. `next/image` still works; it just serves files as they are.
- Dynamic routes must list every page at build time. `writing/[slug]` sets `dynamicParams = false`, so an unknown slug is a 404.
- Site icons are static files in `src/app/` (`icon.svg`, `apple-icon.png`, `favicon.ico`). Don't switch back to code-generated `icon.tsx` routes: the export writes them as extensionless files that Pages may serve with the wrong type.
- `npm run start` serves `out/` with `serve` (clean URLs and `404.html`, like Pages). Playwright builds and serves the export the same way, so e2e tests run against exactly what gets deployed.
- `deploy.yml` reuses `ci.yml` through `workflow_call`, so lint, unit tests and e2e must pass before anything deploys.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
