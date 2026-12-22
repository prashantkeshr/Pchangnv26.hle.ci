import { BLUE, FILL, GOLD, LINE } from './common';

export function Kumbha() {
  return (
    <g>
      <circle cx="21" cy="11" r="3.8" fill={FILL} />
      <path d="M17.5 8.5 C18 5 24 4.5 25 8" />
      <path d="M16 19 C18 17 24 17 27 19 L26 36 L17 36 Z" fill={FILL} />
      <path d="M17 36 L26 36 C29 44 30 51 31 58 L12 58 C13 51 15 44 17 36 Z" fill={FILL} />
      <path d="M21 38 C20 45 21 52 20 58 M16 44 C17 50 16 54 15 58" opacity="0.55" />
      <path d="M17 21 L26 34" opacity="0.6" />
      <path d="M27 20 C32 17 36 13 38 9" />
      <path d="M26 30 C31 31 36 29 40 27" />
      <g transform="translate(46 21) rotate(115)">
        <path d="M-3 -10 H3 C3 -8 2 -7 2 -6 C7 -4 9 0 9 4 C9 9 5 12 0 12 C-5 12 -9 9 -9 4 C-9 0 -7 -4 -2 -6 C-2 -7 -3 -8 -3 -10 Z" stroke={GOLD} fill={FILL} />
        <path d="M-5 -10 H5" stroke={GOLD} strokeWidth="1.8" />
        <path d="M-8 3 C-4 6 4 6 8 3" opacity="0.6" />
        <path d="M0 -16 C-3 -13 -1 -12 0 -10 C1 -12 3 -13 0 -16" stroke={GOLD} strokeWidth="1.2" />
      </g>
      <path d="M55 28 C59 31 59 41 56 49 C55 53 55 55 55 57" stroke={BLUE} />
      <path d="M53 29 C55 33 55 41 52 48" stroke={BLUE} opacity="0.55" strokeWidth="1" />
      <path d="M40 58 q3 -3 6 0 t6 0 t6 0 t6 0" stroke={BLUE} />
      <circle cx="19.5" cy="11.5" r="0.9" fill={LINE} stroke="none" />
    </g>
  );
}


