/** The lines blog posts run on, in the order the timetable's filter shows them. */
export const lines = ['Backend', 'Web', 'Rails', 'Craft'] as const;

export type Line = (typeof lines)[number];

export const lineColor: Record<Line, string> = {
  Backend: 'bg-line-backend',
  Web: 'bg-line-web',
  Rails: 'bg-line-rails',
  Craft: 'bg-line-craft',
};
