# CLAUDE.md

Personal site and blog for Sameer Kumar, deployed to Firebase Hosting at https://hi-sameer.web.app. Astro 7, Tailwind 4, Bun.

## Commands

```bash
bun run dev       # astro dev on port 3000
bun run build     # static build into dist/
bun run preview
bun fmt           # format with bunfig.toml's [fmt] settings
```

Bun only: scripts run Astro on the Bun runtime (`bun --bun`), CI installs no Node, and formatting is `bun fmt` (no Prettier or ESLint). `bun fmt` doesn't format `.astro` files, so keep those tidy by hand. There is no test or lint script. Verify changes with `bun run build`. Don't start the dev server unless asked.

## Layout

- `src/pages/`: routes. `src/layouts/Layout.astro` wraps every page (head, theme script, header, footer).
- `src/content/blog/<slug>/index.md`: blog posts, schema in `src/content.config.ts`.
- `src/lib/`: post helpers (sorting, dates, emoji-free titles) and the blog's railway lines.
- `src/data/`: journey and testimonial data. `src/styles/theme.css` holds the colour variables, `global.css` the rest.

## Conventions

- The site is themed as an Indian railway station: `Board` is a platform sign, `Flap` is split-flap text, `Stop` is a stop on the About page's route. The purple gradient lives on the 404 page only (`.sidings`), as a joke. Keep labels people navigate by plain (Topic, All posts, In this post); the theme is in the look.
- Colours come from CSS variables (`alpha`, `beta`, `gamma`, `delta`, `rule`, `accent`) defined per theme in `theme.css`. Station fittings (`sign`, `coal`, `chalk`, `ticket`, `line-*`, …) are fixed colours in the same file. Use the Tailwind tokens, not raw colours.
- Every post needs a `line` in its frontmatter (`Backend`, `Web`, `Rails` or `Craft`, from `src/lib/lines.ts`).
- The Devanagari font in `src/assets/fonts/` only contains the letters of the name on the home page. Re-subset it if that text changes.
- Theme follows the browser's `prefers-color-scheme`. The footer toggle is kept in `sessionStorage` (`theme-override`) with a 5 minute expiry, after which the browser setting wins again. A change to the browser setting clears it. Never use localStorage or cookies for it.
- Code blocks are dark in both themes: one shiki theme in `astro.config.mjs`, background in `global.css`.

## Git

- Commit after each self-contained change without waiting to be asked.
- Match the existing log: a sentence-case imperative subject ("Add a sitemap"), no type prefix, with a short body when the why isn't obvious.
- Check with the user before pushing or doing anything history-changing (rebase, amend, force-push, reset).
