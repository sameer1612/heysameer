---
title: "📞 I Redesigned My Website on a Voice Call"
date: 2026-12-30
summary: "No Figma, no mood board, no tickets. I picked a design guide from a GitHub repo, got on a call with Claudey, and complained about my own website until it looked good. It was live in under an hour."
description: "How I redesigned my website on a voice call with an AI: a design guide as shared vocabulary, one small complaint at a time, and my own DESIGN.md."
tags: ["ai", "design", "webdev", "productivity"]
line: "Craft"
readingTime: 6
cover: "./assets/cover.webp"
---

Hello hello, is this thing on? 🎙️

Some people take calls to discuss quarterly goals. I took one to tell an AI that my heading was “way too big.”

Last time, [Claudey and I rebuilt this website in a day](/blog/rebuilding-my-website-with-claudey). That one was all typing. This time I mostly just talked, looked at the screen, and talked some more. The new look went live in under an hour. Then I kept finding things, because of course I did.

> Disclaimer: I am not a designer. I am a person with opinions and a microphone. Please adjust your expectations.

## Where we started

![The old home page: near-black background, a big faint serif headline saying "Quietly engineering." and a small byline](./assets/before.webp)
_Before: dark, serif, very serious_

One calm column, a giant faint headline, and a mood somewhere between “thoughtful” and “the lights are off.” It did its job. Then I got the itch again.

_(There was a brief detour in between, involving trains. We don’t talk about the trains.)_

## “Make it nice” is not a requirement

Here’s the problem with asking for a design, from a human or a machine. You have a feeling. The other side needs instructions. “Clean but playful, you know?” No. Nobody knows.

So I went looking for better words and found [awesome-design-md](https://github.com/voltagent/awesome-design-md). It’s a repo full of design write-ups, one Markdown file per famous website. Colours, fonts, spacing, shadows, and the reasoning behind them. It had 134 of them when we looked.

I threw the link at Claudey and asked if anything in there would suit me. The shortlist:

1. **Basecamp**: tinted paper, white cards, a yellow marker. Puts the words first.
2. **PlanetScale**: looks like a plain-text manual. Calm, but long posts in monospace are a workout for the eyes.
3. **Svelte**: near-white paper with serif headlines. Lovely, but the least distinctive.
4. **Dell, from 1996**: black page frame and “NEW!” stickers. A joke entry. I respect it.

Funny thing, Claudey’s own vote was for none of these. It wanted a quieter version of what I already had. I went through the list, checked it out, and overruled the machine:

> try basecamp in a branch. go yolo, no test commit loops. I'll check.

Three minutes later there was a branch with a whole new website on it. That’s the power of a good reference. I didn’t have to explain “tinted paper” or “one blue for anything clickable.” The file did it for me. +10 points for reading the manual.

## The call

Then came the fun part. I had the site open on localhost, Claudey was on the other end, and I just said whatever I saw. No tickets. No “as a user, I want.” Just this:

- “In blog page, this whole list thing. I don’t like it.” → Cards.
- “Bring back the thumbnails as well.” → Cards with covers.
- “That’s way too big.” → Heading back to normal, dignity restored.
- “You got a bit too wall of text kind of thing here.” → My work history lost a lot of weight.
- “Four different backgrounds. Give me a score of harmony between them.” → 7 out of 10. The pink one was letting the team down, so we lightened it.

Each one is a tiny change. None deserves a ticket. Together they’re the difference between “looks like Basecamp” and “looks like mine.”

### The good stuff

- **Zero friction.** I see a thing, I say the thing, the thing changes.
- **My eyes stay on the page.** No switching to a text box to describe what I was just looking at.
- **It argues back.** I wondered if the yellow highlight should be blue in dark mode. Claudey said no, blue already means “click me” here. Fair. We dimmed the gold instead.

### The not-so-good stuff

- **Speech recognition has a sense of humour.** I asked for covers that are “16:9 safe.” It heard “69 safe.” Gruvbox became “Grubbox.” And I apparently once said “do comment and push all of that. Don’t push.” Somehow, Claudey committed and didn’t push. Give that robot a raise.
- **The call can’t see everything.** I dropped some screenshots in the chat, and the voice on the call couldn’t see them. The review had to come back as text.
- **Exact things still need typing.** Say an email address out loud and see what comes back. I’ll wait.

## A short history of me changing my mind

In the interest of transparency:

- **Page width:** “make it full screen.” Then, a minute later, “it has gone too wide, but okay, I’ll live with it.” I did not live with it. We capped it at 1400px.
- **Cards on the home page:** six, then four, then three.
- **The article card:** dropped it. Then I asked for a bento layout, which is, well, cards. It’s back.
- **Code font:** IBM Plex Mono, then Victor Mono for that fancy cursive, then Victor Mono but bolder, then JetBrains Mono. “This is better, honestly.”

On paper that looks like chaos. But every wrong turn cost me about a minute. When being wrong is that cheap, you stop debating and start trying. Half of these I could only judge once I saw them.

## Then I asked it to be mean

Once I was happy, I asked for a full review. Light mode, dark mode, phone, desktop. “Be critical this time.”

And it was. One old post scrolled sideways on phones because of a single long file path. Some lines ran to about 118 characters. A few colours in my code blocks were too faint to read. And the cover of my last redesign post was a screenshot of a design that no longer existed, sitting proudly on my home page. Ouch.

All fixed. The old covers got some love too: 20 out of 31 were the wrong shape, so they were extended or cropped to fit. You can finally read the whole Vim meme.

## Where we landed

![The new home page: pale mint background, a cartoon avatar, "Sameer Kumar, quietly engineering." with the last two words highlighted in yellow, and post cards peeking in at the bottom](./assets/after.webp)
_After: somebody opened the curtains_

By the end, we had drifted a fair bit from Basecamp. They have a dark mode with a purple highlighter. I ended up dropping dark mode completely, because the soft colours only work with the lights on. The text is bigger, the covers are cartoons, and the bento posts are ours.

So we did the obvious thing. We started with somebody else’s design file and ended by writing [our own](https://github.com/sameer1612/hi-sameer/blob/main/DESIGN.md). A small taste:

```md
- **Blue means clickable.** Never use blue as decoration.
- **Purple gradient:** 404 page only. It's a joke, keep it there.
- No walls of text.
```

It even has a “Tried and dropped” section, so that neither Claudey nor future me suggests full-screen width again. Future me is the bigger risk here.

## So, what did I learn?

- **Borrow a vocabulary first.** A good reference file beats an hour of adjectives.
- **Start with someone’s style, then complain until it’s yours.** The complaining is the design work.
- **Talk for feelings, type for facts.** “Too big” works great out loud. Emails and hex codes, not so much.
- **Make being wrong cheap.** Branch, try, look, undo.
- **Write down what you decided.** Including what you rejected.

## FAQs

1. Did you write any code?\
   I said words. Code happened.
2. Isn’t this just copying Basecamp?\
   We borrowed the paper and the marker pen, and we say so in the design file. What’s written on the paper is all mine.
3. Will you redesign it again?\
   No. This is the final one. _(Please don’t check my commit history.)_

That’s all, folks. If you need me, I’ll be on a call. 📞
