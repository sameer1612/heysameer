import type { ImageMetadata } from 'astro';
import cloudy from '../assets/projects/cloudy.webp';
import cvMaker from '../assets/projects/cv-maker.webp';
import dotfiles from '../assets/projects/dotfiles.webp';
import qrBuddy from '../assets/projects/qr-buddy.webp';
import rubyconf from '../assets/projects/rubyconf.webp';
import samLauncher from '../assets/projects/sam-launcher.webp';
import shades from '../assets/projects/256-shades-of-gray.webp';
import tiersOfJoy from '../assets/projects/tiers-of-joy.webp';

export type Project = {
  name: string;
  /** What it is, in a few words. */
  tagline: string;
  /** Two or three sentences: what it does and why it exists. */
  description: string;
  /** 16:9, in src/assets/projects. */
  image: ImageMetadata;
  imageAlt: string;
  stack: string[];
  /** The first link is the main one. */
  links: { label: string; url: string }[];
  /** Shown big at the top. Only one. */
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: '.dotfiles',
    tagline: 'My whole Mac, in one repo',
    description:
      'The setup I actually work in: Neovim, tmux, kitty, tiling windows and far too many keyboard shortcuts. It’s my most starred repo, so apparently I’m not the only one avoiding the mouse.',
    image: dotfiles,
    imageAlt: 'A Mac desktop split into tiled terminal and editor windows',
    stack: ['Shell', 'Lua', 'Neovim'],
    links: [{ label: 'Code', url: 'https://github.com/sameer1612/.dotfiles' }],
    featured: true,
  },
  {
    name: 'Tiers of Joy',
    tagline: 'Rank anything, start arguments',
    description:
      'A tier list maker. Paste some image links, name your tiers, then drag everything to where it belongs. It comes loaded with web frameworks, so the first argument is free.',
    image: tiersOfJoy,
    imageAlt: 'Cartoon robot dragging a coffee cup into a tier list',
    stack: ['React', 'TypeScript'],
    links: [
      { label: 'Try it', url: 'https://tiers-of-joy.vercel.app' },
      { label: 'Code', url: 'https://github.com/sameer1612/tiers-of-joy' },
      { label: 'Video', url: 'https://www.youtube.com/watch?v=RL8CT78SHWk' },
    ],
  },
  {
    name: 'Cloudy',
    tagline: 'Any text, at a glance',
    description:
      'A word cloud generator for any text you throw at it: reviews, notes, speeches, song lyrics. Paste it in, play with the fonts, colours and shape, then copy the picture. The words that come up most get the biggest seats.',
    image: cloudy,
    imageAlt: 'The Cloudy app showing a word cloud beside its controls',
    stack: ['React', 'Canvas', 'Vite'],
    links: [
      { label: 'Try it', url: 'https://cloudy-blue.vercel.app' },
      { label: 'Code', url: 'https://github.com/sameer1612/cloudy' },
    ],
  },
  {
    name: 'QR Buddy',
    tagline: 'QR codes, but good looking',
    description:
      'Makes QR codes for links, Wi-Fi, contact cards, events and more. Pick the colours, patterns and corners, drop in a logo, and it test-scans the result so you don’t print a very pretty dud. It all runs in your browser, so your Wi-Fi password stays with you.',
    image: qrBuddy,
    imageAlt: 'The QR Buddy app showing a green and orange QR code beside its style options',
    stack: ['Svelte', 'JavaScript', 'Vite'],
    links: [
      { label: 'Try it', url: 'https://qr-buddy-seven.vercel.app' },
      { label: 'Code', url: 'https://github.com/sameer1612/qr-buddy' },
    ],
  },
  {
    name: 'Ruby DSLs',
    tagline: 'A talk at RubyConf India 2025',
    description:
      'Ruby lets you write code that reads like English and works like black magic. This talk covers how the trick is done, and how to stop before it becomes a syntactic war crime. The repo has the demo code.',
    image: rubyconf,
    imageAlt: 'Cartoon robot on a stage, conjuring a ruby out of a magician’s hat',
    stack: ['Ruby', 'Metaprogramming'],
    links: [
      { label: 'Watch it', url: 'https://www.youtube.com/watch?v=SJL9-nZIysA' },
      { label: 'Code', url: 'https://github.com/sameer1612/rubyconf' },
    ],
  },
  {
    name: '256 Shades of Gray',
    tagline: 'Maths you can look at',
    description:
      'Type a formula and every pixel works out its own shade from where it sits. Multiply x by y and you get a pattern that has no business being that pretty.',
    image: shades,
    imageAlt: 'A grey pattern drawn from the formula x times y, admired by a cartoon robot',
    stack: ['TypeScript', 'Canvas'],
    links: [
      { label: 'Try it', url: 'https://256-shades-of-gray.vercel.app' },
      { label: 'Code', url: 'https://github.com/sameer1612/256-shades-of-gray' },
    ],
  },
  {
    name: 'cv-maker',
    tagline: 'A résumé without the Word fights',
    description:
      'I write my résumé as plain YAML and this turns it into a neatly typeset PDF. Changing a job title no longer moves page two. The one on this site came straight out of it.',
    image: cvMaker,
    imageAlt: 'Cartoon of a machine turning a YAML file into a printed résumé',
    stack: ['Python', 'Typst', 'RenderCV'],
    links: [
      { label: 'See the result', url: '/resume.pdf' },
      { label: 'Code', url: 'https://github.com/sameer1612/cv-maker' },
    ],
  },
  {
    name: 'sam-launcher',
    tagline: 'Every app, one shortcut away',
    description:
      'A tiny Mac app that gives each of my apps its own global hotkey, so I never hunt through the Dock. Press once to jump to an app, press again to hide it, or pull up a cheat sheet when memory fails. It’s all one JSON file, and it reloads when you save.',
    image: samLauncher,
    imageAlt: 'Cartoon of a keyboard launching apps into the sky like small rockets',
    stack: ['Swift', 'AppKit', 'SwiftUI'],
    links: [{ label: 'Code', url: 'https://github.com/sameer1612/sam-launcher' }],
  },
];
