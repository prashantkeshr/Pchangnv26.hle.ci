import { useId } from 'react';
import type { IllustrationProps } from '@/illustrations/types';
import { ART } from './art';
import { visualForFestival } from './festivalVisuals';

export interface FestivalIllustrationProps extends IllustrationProps {
  id: string;
  category?: string;
}

export function FestivalArt({ id, category, size = 160, className, title }: FestivalIllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const vis = visualForFestival(id, category);
  const def = ART[vis.art] ?? ART.generic!;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      style={{ display: 'block', overflow: 'visible' }}
    >
      {title && <title>{title}</title>}
      <circle cx="60" cy="60" r="57" fill={vis.accent} fillOpacity="0.07" />
      <circle cx="60" cy="60" r="57" fill="none" stroke="var(--ill-line, #1C2238)" strokeOpacity="0.16" strokeWidth="1" />
      {def.art({ uid, accent: vis.accent })}
    </svg>
  );
}
