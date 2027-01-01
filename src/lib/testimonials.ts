import type { Testimonial } from '../data/testimonials';

/** Fold only when it hides at least this many characters. Less isn't worth a click. */
const WORTH_FOLDING = 180;

/** Splits a long testimonial after the sentence with the highlight, so the best part always shows. */
export function foldTestimonial({ content, highlight }: Testimonial): { shown: string[]; folded: string[] } {
  const index = content.findIndex(text => text.includes(highlight));
  if (index < 0) return { shown: content, folded: [] };

  const text = content[index];
  const from = text.indexOf(highlight) + highlight.length - 1;
  const end = text.slice(from).search(/[.!?]\s/);
  const cut = end < 0 ? text.length : from + end + 1;
  const folded = [text.slice(cut).trim(), ...content.slice(index + 1)].filter(Boolean);
  if (folded.join('').length < WORTH_FOLDING) return { shown: content, folded: [] };
  return { shown: [...content.slice(0, index), text.slice(0, cut)], folded };
}
