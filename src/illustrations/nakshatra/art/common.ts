export const LINE = 'var(--ill-line, currentColor)';
export const FILL = 'var(--ill-fill, rgba(143,106,39,0.14))';
export const ACC = 'var(--ill-accent, #A92D1D)';
export const GOLD = 'var(--ill-gold, #B8914A)';

export const lineProps = {
  fill: 'none',
  stroke: LINE,
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export interface ArtProps {
  uid: string;
}
