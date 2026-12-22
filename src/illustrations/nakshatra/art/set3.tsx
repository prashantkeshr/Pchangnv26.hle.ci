import { ACC, FILL, GOLD, LINE, lineProps } from './common';
import type { ArtProps } from './common';

/* 18 — Mula: tied bunch of roots */
export function Mula(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M27 24 L24 11 M32 24 V8 M37 24 L40 11" />
      <path d="M24 11 Q19 9 18 13 M40 11 Q45 9 46 13" fill={FILL} />
      <path d="M24 24 H40 V31 H24 Z" fill={FILL} />
      <path d="M24 27.5 H40" stroke={ACC} strokeWidth="2" />
      <path d="M27 31 Q17 38 20 48 Q21 55 13 59" />
      <path d="M29.5 31 Q25 42 28 51 Q29 56 25 60" />
      <path d="M32 31 V59" />
      <path d="M34.5 31 Q39 42 36 51 Q35 56 39 60" />
      <path d="M37 31 Q47 38 44 48 Q43 55 51 59" />
      <path d="M21 44 L15 43 M43 44 L49 43 M28 48 L23 50 M36 48 L41 50" strokeWidth="1.1" />
    </g>
  );
}

/* 19 — Purva Ashadha: winnowing fan */
export function PurvaAshadha(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M7 24 Q32 8 57 24 L51 52 Q32 60 13 52 Z" fill={FILL} />
      <path d="M12 32 Q32 18 52 32 M13 40 Q32 26 51 40 M14 48 Q32 34 50 48" strokeOpacity="0.6" />
      <path d="M32 21 V57 M22 24 L20 54 M42 24 L44 54" strokeOpacity="0.4" strokeWidth="1.1" />
      <circle cx="22" cy="9" r="1.5" fill={GOLD} stroke="none" />
      <circle cx="31" cy="5" r="1.5" fill={GOLD} stroke="none" />
      <circle cx="41" cy="8" r="1.5" fill={GOLD} stroke="none" />
      <circle cx="49" cy="13" r="1.3" fill={GOLD} stroke="none" />
      <circle cx="14" cy="14" r="1.3" fill={GOLD} stroke="none" />
      <path d="M7 24 Q32 8 57 24" stroke={ACC} />
    </g>
  );
}

/* 20 — Uttara Ashadha: pair of elephant tusks */
export function UttaraAshadha(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M10 6 H25 Q25 40 40 56 Q13 51 10 6 Z" fill={FILL} />
      <path d="M54 6 H39 Q39 40 24 56 Q51 51 54 6 Z" fill={FILL} />
      <path d="M10 13 H25 M54 13 H39" stroke={GOLD} strokeWidth="2" />
      <path d="M14 20 Q16 38 30 50 M50 20 Q48 38 34 50" strokeOpacity="0.5" strokeWidth="1.1" />
    </g>
  );
}

/* 21 — Shravana: ear */
export function Shravana(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path
        d="M27 55 Q20 44 18 30 Q18 7 36 7 Q55 7 52 26 Q50 36 43 40 Q38 44 40 51 Q39 59 31 58 Q28 58 27 55 Z"
        fill={FILL}
      />
      <path d="M26 30 Q26 15 36 15 Q46 15 44 25 Q42 32 36 32" />
      <path d="M35 31 Q30 35 32 43" />
      <path d="M31 35 Q28 38 30 40" strokeWidth="1.1" />
      <circle cx="35" cy="56" r="2.6" fill={GOLD} stroke={LINE} strokeWidth="1" />
    </g>
  );
}

/* 22 — Dhanishta: damaru drum */
export function Dhanishta(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M14 12 Q40 32 14 52 L50 52 Q24 32 50 12 Z" fill={FILL} stroke="none" />
      <path d="M14 12 Q40 32 14 52 M50 12 Q24 32 50 52" />
      <ellipse cx="32" cy="12" rx="18" ry="4.5" fill={FILL} />
      <ellipse cx="32" cy="52" rx="18" ry="4.5" fill={FILL} />
      <path d="M22 16 L27 28 M42 16 L37 28 M22 48 L27 36 M42 48 L37 36" strokeOpacity="0.55" strokeWidth="1.1" />
      <path d="M27 32 Q13 33 11 43" />
      <path d="M37 32 Q51 33 53 43" />
      <circle cx="11" cy="46" r="3.2" fill={ACC} />
      <circle cx="53" cy="46" r="3.2" fill={ACC} />
      <circle cx="32" cy="32" r="2.2" fill={GOLD} stroke="none" />
    </g>
  );
}

/* 23 — Shatabhisha: empty circle ringed by a hundred blossoms */
export function Shatabhisha(_: ArtProps) {
  const ring = (n: number, r: number, cr: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i * 2 * Math.PI) / n - Math.PI / 2;
      return <circle key={`${r}-${i}`} cx={32 + Math.cos(a) * r} cy={32 + Math.sin(a) * r} r={cr} fill={GOLD} stroke="none" />;
    });
  return (
    <g {...lineProps}>
      <circle cx="32" cy="32" r="27" />
      <circle cx="32" cy="32" r="24.3" strokeWidth="0.9" strokeOpacity="0.6" />
      {ring(36, 20.5, 1.1)}
      {ring(24, 14.5, 1.3)}
      <circle cx="32" cy="32" r="9" strokeWidth="1.3" />
      <circle cx="32" cy="32" r="9" stroke={ACC} strokeWidth="1.3" strokeDasharray="1 3.6" />
    </g>
  );
}

/* 24 — Purva Bhadrapada: sword */
export function PurvaBhadrapada(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M32 3 L36 15 V38 H28 V15 Z" fill={FILL} />
      <path d="M32 9 V36" strokeOpacity="0.55" />
      <path d="M18 38 H46 V42 H18 Z" fill={FILL} />
      <path d="M18 38 Q13 38 13 44 M46 38 Q51 38 51 44" />
      <path d="M32 42 V54 M29.5 46 H34.5 M29.5 50 H34.5" />
      <circle cx="32" cy="57" r="3" fill={ACC} />
      <circle cx="32" cy="40" r="1.4" fill={GOLD} stroke="none" />
    </g>
  );
}

/* 25 — Uttara Bhadrapada: cot (charpoy) */
export function UttaraBhadrapada(_: ArtProps) {
  const weave: string[] = [];
  for (let i = 1; i < 5; i++) {
    const t = i / 5;
    weave.push(`M${10 + (24 - 10) * t} ${34 - 12 * t} L${42 + (56 - 42) * t} ${34 - 12 * t}`);
  }
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    weave.push(`M${10 + 32 * t} 34 L${24 + 32 * t} 22`);
  }
  return (
    <g {...lineProps}>
      <path d="M56 22 V46 M24 22 V42" strokeOpacity="0.55" />
      <path d="M10 34 L24 22 H56 L42 34 Z" fill={FILL} />
      <path d={weave.join(' ')} strokeWidth="0.9" strokeOpacity="0.55" />
      <path d="M10 34 H42 V40 H10 Z" fill={FILL} />
      <path d="M42 34 L56 22 V28 L42 40" fill={FILL} strokeOpacity="0.8" />
      <path d="M10 40 V56 M42 40 V56" />
      <path d="M7 56 H13 M39 56 H45" />
      <path d="M10 37 H42" stroke={ACC} strokeWidth="1.2" />
    </g>
  );
}

/* 26 — Revati: fish */
export function Revati(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M24 24 Q29 10 43 23 Z" fill={FILL} stroke={ACC} />
      <path d="M27 41 Q32 53 43 42 Z" fill={FILL} stroke={ACC} />
      <path d="M6 32 Q16 20 32 21 Q42 22 48 30 L58 20 Q55 32 58 44 L48 34 Q42 42 32 43 Q16 44 6 32 Z" fill={FILL} />
      <circle cx="14" cy="30" r="1.5" fill={LINE} stroke="none" />
      <path d="M20 25 Q23 32 20 39" />
      <path d="M29 27 Q32 32 29 37 M35 27 Q38 32 35 37 M41 29 Q43.5 32 41 35" strokeOpacity="0.7" />
      <path d="M8 54 Q14 51 20 54 Q26 57 32 54 Q38 51 44 54 Q50 57 56 54" strokeOpacity="0.6" />
    </g>
  );
}
