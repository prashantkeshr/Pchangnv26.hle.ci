import { ACC, FILL, GOLD, LINE } from './common';

export function Mithuna() {
  return (
    <g>
      <circle cx="22" cy="12" r="3.8" fill={FILL} />
      <path d="M18.5 9.5 L20 5.5 L22 7.8 L24 5.5 L25.5 9.5" stroke={GOLD} />
      <path d="M16 20 C19 18 25 18 28 20 L27 34 L17 34 Z" fill={FILL} />
      <path d="M17.5 21 L26.5 33" opacity="0.6" />
      <path d="M17 34 L27 34 C29 42 30 50 30 56 L14 56 C14 50 15 42 17 34 Z" fill={FILL} />
      <path d="M22 36 C21 44 22 50 21 56" opacity="0.55" />
      <circle cx="44" cy="12" r="3.8" fill={FILL} />
      <path d="M40.5 10 C42 6.5 46.5 6.5 47.5 10" />
      <circle cx="46.5" cy="6.2" r="1.4" fill={ACC} stroke="none" />
      <path d="M38 20 C41 18 47 18 50 20 L48 33 L40 33 Z" fill={FILL} />
      <path d="M50 20 C55 27 55 36 51 43" opacity="0.7" />
      <path d="M40 33 L48 33 C51 42 53 50 54 56 L33 56 C34 50 37 42 40 33 Z" fill={FILL} />
      <path d="M40 36 C39 44 38 50 37 56 M45 36 C46 44 48 50 49 56" opacity="0.5" />
      <path d="M28 22 L32 31" />
      <path d="M38 22 L32 31" />
      <circle cx="32" cy="31.5" r="1.5" fill={LINE} stroke="none" />
      <path d="M17 23 L11 30" />
      <path d="M10 13 V50" stroke={ACC} strokeWidth="1.8" />
      <circle cx="10" cy="11" r="3" stroke={ACC} fill={FILL} />
      <path d="M49 23 L56 29" />
      <path d="M58 13 C61 22 61 36 57 44" stroke={GOLD} />
      <ellipse cx="57" cy="47" rx="3" ry="4.5" stroke={GOLD} fill={FILL} />
    </g>
  );
}


