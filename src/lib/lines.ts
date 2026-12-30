/** Blog topics, in the order the blog's filter shows them. */
export const lines = ['Backend', 'Web', 'Rails', 'Craft'] as const;

export type Line = (typeof lines)[number];

export const lineColor: Record<Line, string> = {
  Backend: 'bg-topic-backend',
  Web: 'bg-topic-web',
  Rails: 'bg-topic-rails',
  Craft: 'bg-topic-craft',
};
