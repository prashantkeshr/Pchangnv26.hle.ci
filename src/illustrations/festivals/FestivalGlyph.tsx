import { useId } from 'react';
import { ART } from './art';
import { visualForFestival } from './festivalVisuals';
import type { FestivalIllustrationProps } from './FestivalArt';

export function FestivalGlyph({ id, category, size = 20, className, title }: FestivalIllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const vis = visualForFestival(id, category);
  const def = ART[vis.art] ?? ART.generic!;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ display: 'block', flexShrink: 0 }}
    >
      {title && <title>{title}</title>}
      {def.glyph({ uid, accent: vis.accent })}
    </svg>
  );
}
