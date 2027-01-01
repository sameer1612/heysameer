# CLAUDE.md

Personal site and blog for Sameer Kumar, deployed to Firebase Hosting at https://heysameer.web.app. Astro 7, Tailwind 4, Bun.

## Commands

```bash
bun run dev       # astro dev on port 3000
bun run build     # static build into dist/
bun run preview
bun fmt           # format with bunfig.toml's [fmt] settings
```

Bun only: scripts run Astro on the Bun runtime (`bun --bun`), CI installs no Node, and formatting is `bun fmt` (no Prettier or ESLint). `bun fmt` doesn't format `.astro` files, so keep those tidy by hand. There is no test or lint script. Verify changes with `bun run build`. Don't start the dev server unless asked. It caches rendered posts, so after a Markdown or Shiki config change trust the build, not the dev server.

## Layout

- `src/pages/`: routes. `src/layouts/Layout.astro` wraps every page (head, header, footer).
- `src/content/blog/<slug>/index.md`: blog posts, images in the post's `assets/`, schema in `src/content.config.ts`.
- `src/lib/`: post helpers (sorting, dates, emoji-free titles) and the blog's topics (`lines.ts`).
- `old-site/`: all that hi-sameer.web.app still serves (Google's ownership file). Its other URLs redirect to heysameer.web.app, set in `firebase.json`. The Firebase project is still called `hi-sameer`.
- `src/data/`: journey, testimonial and project data. Project pictures are in `src/assets/projects/`. `src/styles/theme.css` holds the colour variables, `global.css` the rest.

## Conventions

- Read `DESIGN.md` before changing how anything looks, or writing copy or covers. Update it when a design decision changes.
- Colours come from CSS variables (`alpha`, `beta`, `gamma`, `delta`, `rule`, `sheet`, `accent`, `marker`, `code` and their variants) defined in `theme.css`. `action` and `topic-*` are fixed colours in the same file. Use the Tailwind tokens, not raw colours. The one exception is the code colour overrides in `global.css`.
- Every post needs a `line` in its frontmatter (`Backend`, `Web`, `Rails` or `Craft`, from `src/lib/lines.ts`).
- Light only. There is no dark mode, theme script or toggle, by choice.
- The code theme is set in `astro.config.mjs`, its colours are applied in `global.css`.

## Git

- Work on `main`. Pushing it deploys the live site.
- Commit after each self-contained change without waiting to be asked.
- Match the existing log: a sentence-case imperative subject ("Add a sitemap"), no type prefix, with a short body when the why isn't obvious.
- Check with the user before pushing or doing anything history-changing (rebase, amend, force-push, reset).
