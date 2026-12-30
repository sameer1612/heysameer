import { getCollection } from 'astro:content';

/** Every post, newest first. */
export const getPosts = async () =>
  (await getCollection('blog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

/** "4 Oct 2026", or "4 October 2026" with a long month. */
export const formatDate = (date: Date, month: 'short' | 'long' = 'short') => {
  // The month comes from en-US because en-GB shortens September to "Sept".
  const name = date.toLocaleDateString('en-US', { month, timeZone: 'UTC' });
  return `${date.getUTCDate()} ${name} ${date.getUTCFullYear()}`;
};

/** A title without its emoji, for the signs and boards. */
export const signTitle = (title: string) =>
  title
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\u200d\ufe0f]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
