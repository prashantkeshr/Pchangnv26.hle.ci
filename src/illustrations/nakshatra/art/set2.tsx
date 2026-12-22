import { ACC, FILL, GOLD, lineProps } from './common';
import type { ArtProps } from './common';

/* 9 — Magha: royal throne */
export function Magha(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M19 22 Q19 9 32 5 Q45 9 45 22 V35 H19 Z" fill={FILL} />
      <path d="M24 23 Q24 14 32 11 Q40 14 40 23 V30 H24 Z" />
      <circle cx="32" cy="21" r="2.4" fill={ACC} stroke="none" />
      <path d="M12 35 H52 V41 H12 Z" fill={FILL} />
      <path d="M12 35 V26 Q12 24 15 24 H19 M52 35 V26 Q52 24 49 24 H45" />
      <path d="M16 41 V57 M48 41 V57 M16 50 H48 M12 57 H20 M44 57 H52" />
      <circle cx="32" cy="3.4" r="1.6" fill={GOLD} stroke="none" />
    </g>
  );
}

/* 10 — Purva Phalguni: front legs of a bed (footboard, turned posts) */
export function PurvaPhalguni(_: ArtProps) {
  const post = (x: number) => (
    <g>
      <path d={`M${x} 25 V58`} />
      <circle cx={x} cy="22" r="3" fill={FILL} />
      <ellipse cx={x} cy="47" rx="3.4" ry="4.5" fill={FILL} />
      <path d={`M${x - 4} 58 H${x + 4}`} />
    </g>
  );
  return (
    <g {...lineProps}>
      {post(13)}
      {post(51)}
      <path d="M16 32 Q16 18 32 18 Q48 18 48 32 Z" fill={FILL} />
      <path d="M10 32 H54 V38 H10 Z" fill={FILL} />
      <circle cx="32" cy="35" r="1.8" fill={ACC} stroke="none" />
      <path d="M22 18 Q32 14 42 18" strokeOpacity="0.6" />
    </g>
  );
}

/* 11 — Uttara Phalguni: back legs of a bed (headboard, tall posts) */
export function UttaraPhalguni(_: ArtProps) {
  const post = (x: number) => (
    <g>
      <path d={`M${x} 10 V58`} />
      <circle cx={x} cy="7.5" r="2.8" fill={FILL} />
      <ellipse cx={x} cy="53" rx="3.2" ry="3.6" fill={FILL} />
      <path d={`M${x - 4} 58 H${x + 4}`} />
    </g>
  );
  return (
    <g {...lineProps}>
      {post(12)}
      {post(52)}
      <path d="M12 24 Q32 4 52 24 V38 H12 Z" fill={FILL} />
      <path d="M19 28 Q32 14 45 28" strokeOpacity="0.6" />
      <circle cx="32" cy="24" r="2.3" fill={ACC} stroke="none" />
      <path d="M8 40 H56 V46 H8 Z" fill={FILL} />
    </g>
  );
}

/* 12 — Hasta: open hand */
export function Hasta(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path
        d="M24 57 L22 47 Q15 43 11 35 Q9 30 13 29 Q17 29 22 37 L22 23 Q22 15 25.5 15 Q29 15 29.5 23 L29.5 17 Q29.5 9 33 9 Q36.5 9 36.5 17 L36.5 16 Q36.5 13 40 13 Q43.5 13 43.5 17 L43.5 24 Q43.5 21 47 21 Q50.5 21 50.5 25 L50.5 40 Q51 51 42 57 Z"
        fill={FILL}
      />
      <path d="M29.5 27 V22 M36.5 27 V21 M43.5 27 V22" strokeOpacity="0.5" />
      <path d="M26 41 Q29 50 36 53" stroke={ACC} />
      <path d="M23 59 H43" stroke={GOLD} strokeWidth="2" />
    </g>
  );
}

/* 13 — Chitra: cut gem */
export function Chitra(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M19 20 H45 L57 31 L32 58 L7 31 Z" fill={FILL} />
      <path d="M7 31 H57" />
      <path d="M19 20 L26 31 L32 20 L38 31 L45 20" />
      <path d="M26 31 L32 58 L38 31" strokeOpacity="0.65" />
      <path d="M52 5 V12 M48.5 8.5 H55.5" stroke={GOLD} strokeWidth="1.6" />
      <path d="M12 9 V13 M10 11 H14" stroke={GOLD} strokeWidth="1.3" />
    </g>
  );
}

/* 14 — Swati: sprout swaying in the wind */
export function Swati(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M18 59 H46" strokeOpacity="0.55" />
      <path d="M30 59 Q29 42 36 30 Q40 22 35 11" />
      <path d="M30.5 47 Q15 46 11 33 Q27 32 30.5 47 Z" fill={FILL} />
      <path d="M34 33 Q47 33 53 21 Q39 19 34 33 Z" fill={FILL} />
      <path d="M35 11 Q42 6 47 9 Q42 15 35 11 Z" fill={ACC} stroke="none" />
      <path d="M5 16 Q13 12 21 16 Q26 19 23 23 M6 24 Q11 22 16 24" strokeOpacity="0.65" />
    </g>
  );
}

/* 15 — Vishakha: torana (triumphal arch) */
export function Vishakha(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M10 24 V58 M18 24 V58 M46 24 V58 M54 24 V58" />
      <path d="M8 58 H20 M44 58 H56" />
      <path d="M6 24 H58 V20 H6 Z" fill={FILL} />
      <path d="M8 20 V14 H56 V20" />
      <path d="M6 20 Q3 16 6 11 M58 20 Q61 16 58 11" />
      <path d="M32 14 V8" />
      <circle cx="32" cy="6" r="2.2" fill={ACC} stroke="none" />
      <path d="M18 24 Q22 33 26 24 M26 24 Q32 34 38 24 M38 24 Q42 33 46 24" fill={FILL} />
      <circle cx="22" cy="17" r="1.3" fill={GOLD} stroke="none" />
      <circle cx="32" cy="17" r="1.3" fill={GOLD} stroke="none" />
      <circle cx="42" cy="17" r="1.3" fill={GOLD} stroke="none" />
    </g>
  );
}

/* 16 — Anuradha: lotus */
export function Anuradha(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M32 49 Q6 52 3 33 Q21 33 32 49 Z" fill={FILL} />
      <path d="M32 49 Q58 52 61 33 Q43 33 32 49 Z" fill={FILL} />
      <path d="M32 49 Q13 45 11 25 Q27 26 32 49 Z" fill={FILL} />
      <path d="M32 49 Q51 45 53 25 Q37 26 32 49 Z" fill={FILL} />
      <path d="M32 10 Q43 29 32 49 Q21 29 32 10 Z" fill={FILL} />
      <path d="M32 18 V40" strokeOpacity="0.5" />
      <circle cx="32" cy="14" r="1.8" fill={ACC} stroke="none" />
      <path d="M12 56 Q22 60 32 56 Q42 60 52 56" strokeOpacity="0.7" />
    </g>
  );
}

/* 17 — Jyeshtha: parasol over a circular amulet */
export function Jyeshtha(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M32 11 V7" />
      <circle cx="32" cy="5.5" r="2" fill={GOLD} stroke="none" />
      <path
        d="M6 26 Q32 -6 58 26 Q51 31 45 26 Q38.5 31 32 26 Q25.5 31 19 26 Q13 31 6 26 Z"
        fill={FILL}
      />
      <path d="M32 11 V26 M19 18 Q18 22 19 26 M45 18 Q46 22 45 26" strokeOpacity="0.55" />
      <path d="M32 26 V32" />
      <circle cx="32" cy="34" r="1.7" fill={GOLD} stroke="none" />
      <circle cx="32" cy="46" r="12" fill={FILL} />
      <circle cx="32" cy="46" r="7.5" />
      <path d="M32 40.5 L36.5 46 L32 51.5 L27.5 46 Z" fill={ACC} stroke="none" />
    </g>
  );
}
