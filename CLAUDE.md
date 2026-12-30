# CLAUDE.md

Personal site and blog for Sameer Kumar, deployed to Firebase Hosting at https://hi-sameer.web.app. Astro 7, Tailwind 4, Bun.

## Commands

```bash
bun run dev       # astro dev on port 3000
bun run build     # static build into dist/
bun run preview
bun fmt           # format with bunfig.toml's [fmt] settings
```

Bun only: scripts run Astro on the Bun runtime (`bun --bun`), CI installs no Node, and formatting is `bun fmt` (no Prettier or ESLint). `bun fmt` doesn't format `.astro` files, so keep those tidy by hand. There is no test or lint script. Verify changes with `bun run build`. Don't start the dev server unless asked. It caches rendered posts, so after a Markdown or Shiki config change trust the build, not the dev server.

## Layout

- `src/pages/`: routes. `src/layouts/Layout.astro` wraps every page (head, theme script, header, footer).
- `src/content/blog/<slug>/index.md`: blog posts, images in the post's `assets/`, schema in `src/content.config.ts`.
- `src/lib/`: post helpers (sorting, dates, emoji-free titles) and the blog's topics (`lines.ts`).
- `src/data/`: journey and testimonial data. `src/styles/theme.css` holds the colour variables, `global.css` the rest.

## Conventions

- The look is inspired by Basecamp's site and should stay calm: tinted paper (mint by default, `paper-*` body classes for the other tints), white `.sheet` cards, one blue for anything clickable, and a yellow `.marker` for the few words that matter, mostly in testimonials. No decoration beyond that. The purple gradient lives on the 404 page only (`.purple-gradient`), as a joke. Keep labels plain.
- Colours come from CSS variables (`alpha`, `beta`, `gamma`, `delta`, `rule`, `sheet`, `accent`, `marker`, `code` and their variants) defined per theme in `theme.css`. `action` and `topic-*` are fixed colours in the same file. Use the Tailwind tokens, not raw colours. The one exception is the code colours below.
- Every post needs a `line` in its frontmatter (`Backend`, `Web`, `Rails` or `Craft`, from `src/lib/lines.ts`).
- Post covers are 16:9 (`assets/cover.webp`, ideally 1600x900) with nothing important near the edges. They show on the cards, beside the post's title and in link previews, so don't repeat one in the post's text. Other pages use `public/images/share.png` (1200x630) for link previews.
- No em dashes in titles, posts or page copy. Use a colon, a comma or a new sentence.
- Theme follows the browser's `prefers-color-scheme`. The footer toggle is kept in `sessionStorage` (`theme-override`) with a 5 minute expiry, after which the browser setting wins again. A change to the browser setting clears it. Never use localStorage or cookies for it.
- Code blocks follow the page theme: `github-light` and `github-dark`, set in `astro.config.mjs` and picked in `global.css`, which also strengthens the few colours that were too faint to read.

## Git

- Work on `main`. Pushing it deploys the live site.
- Commit after each self-contained change without waiting to be asked.
- Match the existing log: a sentence-case imperative subject ("Add a sitemap"), no type prefix, with a short body when the why isn't obvious.
- Check with the user before pushing or doing anything history-changing (rebase, amend, force-push, reset).
