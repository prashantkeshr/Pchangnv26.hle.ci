import { ACC, FILL, GOLD, LINE } from './common';
import { Ribbon, type RibbonPiece } from './Ribbon';

const BODY: RibbonPiece[] = [
  ['M19 33 C27 40 37 40 44 34', 13],
  ['M44 34 C50 29 50 22 46 17', 6],
];

export function Makara() {
  return (
    <g>
      <Ribbon pieces={BODY} />
      <path d="M26 33 C28 36 31 36 33 33 M35 34 C37 37 40 36 42 33 M28 30 C28 27 31 27 31 30 M35 31 C35 28 38 28 38 31" stroke={GOLD} strokeWidth="1.1" />
      <path d="M46 17 C42 13 40 9 41 4 C46 7 48 12 47 17 Z" stroke={GOLD} fill={FILL} />
      <path d="M47 17 C52 14 55 10 55 4 C50 5 47 11 46 17 Z" stroke={GOLD} fill={FILL} />
      <path d="M34 41 C36 45 40 46 43 44 C40 43 38 42 38 40" stroke={GOLD} fill={FILL} />
      <path d="M21 32 C16 28 13 23 14 18" />
      <path d="M6 20 C5 16 8 12 13 11 C17 11 19 14 18 18 C16 22 12 24 9 24 C7 24 6 22 6 20 Z" fill={FILL} />
      <path d="M14 11 C17 4 25 2 30 7" stroke={ACC} strokeWidth="1.8" />
      <path d="M16 12 C19 7 24 6 27 8" stroke={ACC} strokeWidth="0.9" opacity="0.65" />
      <circle cx="11" cy="16" r="1" fill={LINE} stroke="none" />
      <path d="M9 24 L8 29" />
      <path d="M20 35 L13 41 L13 47 L11 49" />
      <path d="M24 37 L19 44 L19 49" opacity="0.7" />
    </g>
  );
}

