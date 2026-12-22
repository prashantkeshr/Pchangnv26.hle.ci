import { ACC, FILL, GOLD, LINE } from './common';

export function Dhanu() {
  return (
    <g>
      <path d="M39 38 C36 34 29 33 21 34 C12 35 7 39 7 45 C7 49 10 50 13 50 C20 49 30 49 37 48 Z" fill={FILL} />
      <path d="M7 42 C2 41 1 49 4 56" />
      <path d="M36 48 L38 58 M32 49 L29 54 L33 57" />
      <path d="M13 50 L9 54 L11 58 M19 49 L20 58" />
      <path d="M35 40 C33 32 36 27 41 25 C46 27 48 33 46 40 Z" fill={FILL} />
      <path d="M36 36 C40 34 44 34 47 36" opacity="0.5" />
      <circle cx="42.5" cy="17.5" r="4.2" fill={FILL} />
      <path d="M38.5 15.5 C39.5 11 45 10.5 46.5 14.5" />
      <path d="M43 27 L55 25.5" />
      <path d="M38 28 L47 26" />
      <path d="M50 10 C63 21 63 33 50 44" stroke={GOLD} strokeWidth="1.9" />
      <path d="M50 10 L46 26 L50 44" strokeWidth="0.9" opacity="0.8" />
      <path d="M46 26 L62 26" stroke={ACC} strokeWidth="1.6" />
      <path d="M62 26 L57.5 23.2 M62 26 L57.5 28.8" stroke={ACC} />
      <circle cx="41.5" cy="18" r="0.9" fill={LINE} stroke="none" />
    </g>
  );
}

