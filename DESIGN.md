# Design

How this site looks and why. Exact colours live in `src/styles/theme.css`, component styles in `src/styles/global.css`. If this file and the code disagree, the code is right: fix this file.

## The idea

A calm sheet of paper that happens to belong to an engineer. The words and the cartoon covers carry the personality, the page stays quiet around them. When in doubt, take something away.

The starting point was a [third-party analysis of Basecamp's site](https://github.com/VoltAgent/awesome-design-md/blob/main/design-md/basecamp/DESIGN.md). We borrowed the tinted paper, white cards, single blue and yellow marker. The rest is our own, so don't "correct" it back to Basecamp.

## Colour

- **Light only.** The soft colours are the point, and they only work with the lights on.
- **Paper:** each page has its own near-white tint. Mint is the default (Home), peach is About, lilac is Projects, sky is the blog and its posts, rose is Contact.
- **Ink:** `delta` for text, `gamma` for quieter details such as dates. Never pure black.
- **Blue means clickable.** `accent` for links, `action` for buttons and the selected filter. Never use blue as decoration.
- **Marker:** yellow. Only for the few words that matter: the tagline, one phrase in each testimonial, and the 404 punchline. Not blue, because that reads as a link.
- **Topics:** each blog topic has a fixed colour, shown only as a small dot.
- **Purple gradient:** 404 page only. It's a joke, keep it there.
- Text needs a contrast of at least 4.5:1, code included.

## Type

- Inter for everything, JetBrains Mono for code. No serifs.
- Headings are semibold with tight letter spacing, and page titles wrap into balanced lines.
- Body text is 18px, posts included, and 17px on phones. Page intros are one step bigger. Code is 14px at regular weight, with italic comments.
- Text is left-aligned. Only image captions are centred.

## Layout

- Pages are at most 1400px wide, with the same side padding everywhere. Not full screen.
- Content sits on white `.sheet` cards with a soft shadow and a faint edge. No heavy borders.
- Post cards go three per row on desktop, two on tablets, one on phones. Always cards with covers, never a plain list.
- A post is a set of cards with equal gaps: heading and cover on top, "In this post" beside the article, "Read next" below. On phones they stack and the contents list starts closed.
- Posts without a contents list cap their text at 47rem. Code and images may use the full card.
- Projects use the same cards: one big one on top, then the rest from A to Z, three per row. Their text lives in `src/data/projects.ts`.
- Each job on About is its own card, one per row.
- Testimonials: four featured cards of equal size in a 2×2 grid, where opening one never resizes the others. The rest open below as a two-column masonry. Very long ones fold after the highlighted sentence, with a “Read more”. Never trim someone’s words.
- On phones the header is just the name and a Menu button that opens the links in a card (Home repeats them under its button, so nothing stays hidden), and the About photo is a small circle beside the heading.
- Nothing scrolls sideways on a phone except code inside its own box.

## Covers

- 16:9, ideally 1600x900, saved as `assets/cover.webp` in the post's folder. Keep important things away from the edges.
- New ones are flat cartoons: thick dark outlines, a soft sky, hills, a short hand-lettered title with one word in red.
- They show on the cards, beside the post's title and in link previews, so don't repeat one in the post's text.
- Project pictures are 16:9 too, in `src/assets/projects`: a cartoon, or a screenshot in a cartoon window.
- Other pages share `public/images/share.png` (1200x630) as their link preview.

## Code blocks

`github-light` on a pale grey card. `global.css` strengthens the few colours that were too faint to read. Those are the only raw colours outside `theme.css`.

## Words

- Short, plain and a little playful. Labels say what they do: "Read 8 more", "Copy address".
- No em dashes. Use a colon, a comma or a new sentence.
- No walls of text. Work history is one summary line and a few bullets.

## Motion

A quick fade between pages, switched off for people who ask for reduced motion. Nothing else moves.

## Tried and dropped

- An Indian railway station theme: fun, but overwhelming.
- A newspaper theme: another costume, and it clashed with the covers.
- Dark mode: it worked, but it hid the paper tints and soft colours.
- One background for every page, full-screen width, four cards per row, oversized post titles, and Victor Mono.
