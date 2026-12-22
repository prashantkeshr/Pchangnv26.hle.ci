import { useId } from 'react';
import { FILL, LINE } from './common';

export type RibbonPiece = [d: string, width: number];

/** Outlined, softly filled stroke-ribbon whose pieces may taper in width. */
export function Ribbon({ pieces }: { pieces: RibbonPiece[] }) {
  const id = `rb-${useId().replace(/:/g, '')}`;
  return (
    <g>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          {pieces.map(([d, w], i) => (
            <path key={`o${i}`} d={d} stroke="#fff" strokeWidth={w + 3} />
          ))}
          {pieces.map(([d, w], i) => (
            <path key={`i${i}`} d={d} stroke="#000" strokeWidth={w} />
          ))}
        </mask>
      </defs>
      {pieces.map(([d, w], i) => (
        <path key={`f${i}`} d={d} stroke={FILL} strokeWidth={w} />
      ))}
      <rect x="0" y="0" width="64" height="64" fill={LINE} stroke="none" mask={`url(#${id})`} />
    </g>
  );
}

