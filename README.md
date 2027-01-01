# heysameer

My personal site and blog, live at **https://heysameer.web.app**.

Plain paper, short sentences and a yellow marker, after Basecamp's site: Home, About, Contact, and a blog with posts going back to 2021, some of them originally published on Medium and dev.to and now living here as the canonical copy.

## Stack

- [Astro](https://astro.build) 7, fully static
- [Tailwind CSS](https://tailwindcss.com) 4
- [Bun](https://bun.sh) 1.5.0 as the package manager and runtime
- Firebase Hosting

## Running it

```bash
bun install
bun run dev       # http://localhost:3000
bun run build     # static build into dist/
bun run preview   # serve the build
bun run format    # bun fmt
```

There are no tests. If `bun run build` passes, the site is fine.

## Where things live

How the site looks and why is in [`DESIGN.md`](DESIGN.md).

| Path                               | What                                                  |
| ---------------------------------- | ----------------------------------------------------- |
| `src/pages/`                       | Routes, including `blog/[slug].astro` and the sitemap |
| `src/layouts/Layout.astro`         | Wraps every page: head, header, footer                |
| `src/content/blog/<slug>/index.md` | One folder per post, images in `assets/`              |
| `src/content.config.ts`            | Blog frontmatter schema                               |
| `src/lib/`                         | Post helpers and the blog's topics                    |
| `src/data/`                        | Career journey, testimonials and projects             |
| `src/styles/theme.css`             | Colour variables                                      |
| `src/styles/global.css`            | Everything else, including article text               |
| `public/`                          | Favicon, images, résumé, `robots.txt`                 |
| `old-site/`                        | Google check file for the old address (see Deploying) |

## Writing a post

Create `src/content/blog/<slug>/index.md`:

```md
---
title: 'Post title'
date: 2026-11-13
summary: 'Shown on the blog list and at the top of the post.'
description: 'Search and link-preview text, about 120–155 characters.'
tags: ['go', 'databases']
line: 'Backend' # Backend, Web, Rails or Craft
readingTime: 8
cover: './assets/cover.webp' # optional
originalUrl: 'https://...' # optional, for posts first published elsewhere
---
```

Only `title`, `date`, `summary`, `line` and `readingTime` are required. Posts are hand-written, so `bun fmt` leaves them alone.

## Deploying

GitHub Actions builds and deploys to Firebase Hosting:

- every push to `main` goes live
- every pull request gets a preview channel

The Firebase project has two sites: `heysameer` serves the site, and `hi-sameer`, the old address, forwards every page to it.

## License

The code is [MIT](LICENSE). The blog posts, photos and résumé are © Sameer Kumar, all rights reserved. Feel free to borrow the code, but please don't republish the writing.
