import { ACC, FILL, GOLD, LINE, lineProps } from './common';
import type { ArtProps } from './common';

/* 0 — Ashwini: horse's head */
export function Ashwini(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M31 15 L30 5 L38 13" fill={FILL} />
      <path
        d="M32 14 L14 40 Q10 46 13 51 Q16 55 21 53 L27 49 Q31 53 33 58 H51 Q49 40 43 28 Q40 20 38 13 Q35 12 32 14 Z"
        fill={FILL}
      />
      <path d="M36 18 Q41 27 42 40 M33 23 Q37 31 38 43" strokeOpacity="0.7" />
      <path d="M18 41 Q24 47 28 46" stroke={ACC} />
      <circle cx="27" cy="29" r="1.4" fill={LINE} stroke="none" />
      <path d="M15.5 46 q1.6 1.4 3.4 0.6" />
    </g>
  );
}

/* 1 — Bharani: yoni (vesica) on a pedestal */
export function Bharani(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M32 5 Q51 30 32 53 Q13 30 32 5 Z" fill={FILL} />
      <path d="M32 15 Q43 30 32 44 Q21 30 32 15 Z" />
      <path d="M32 21 V39" strokeOpacity="0.55" />
      <circle cx="32" cy="30" r="2" fill={ACC} stroke="none" />
      <path d="M16 59 Q32 51 48 59" />
      <path d="M22 56 L22 59 M42 56 L42 59" />
    </g>
  );
}

/* 2 — Krittika: flame-bladed razor */
export function Krittika(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path
        d="M32 4 Q39 13 36 20 Q44 26 40 37 H24 Q20 26 28 20 Q25 12 32 4 Z"
        fill={FILL}
      />
      <path d="M32 22 Q36 28 34 34 Q30 34 29 30 Q31 28 32 22 Z" fill={ACC} stroke="none" />
      <path d="M19 37 H45 V42 H19 Z" fill={FILL} />
      <path d="M30 42 V54 M34 42 V54 M30 47 H34 M30 51 H34" />
      <circle cx="32" cy="57" r="2.6" fill={GOLD} />
    </g>
  );
}

/* 3 — Rohini: ox-cart */
export function Rohini(_: ArtProps) {
  const spokes = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return `M${24 + Math.cos(a) * 3} ${48 + Math.sin(a) * 3} L${24 + Math.cos(a) * 9} ${48 + Math.sin(a) * 9}`;
  }).join(' ');
  return (
    <g {...lineProps}>
      <path d="M8 32 Q8 14 26 14 Q44 14 44 32 Z" fill={FILL} />
      <path d="M17 17 Q16 25 16 32 M35 17 Q36 25 36 32" strokeOpacity="0.6" />
      <path d="M26 14 V9" />
      <circle cx="26" cy="7.5" r="1.7" fill={GOLD} stroke="none" />
      <path d="M5 32 H47 V38 H5 Z" fill={FILL} />
      <circle cx="24" cy="48" r="9" />
      <path d={spokes} strokeWidth="1.1" />
      <circle cx="24" cy="48" r="2.3" fill={GOLD} />
      <path d="M47 35 L58 27" />
      <path d="M55 21 Q61 27 57 33" stroke={ACC} />
    </g>
  );
}

/* 4 — Mrigashira: deer's head with antlers */
export function Mrigashira(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M24 30 Q32 26 40 30 L37 51 Q32 58 27 51 Z" fill={FILL} />
      <path d="M24 31 Q12 26 8 35 Q16 40 25 37" fill={FILL} />
      <path d="M40 31 Q52 26 56 35 Q48 40 39 37" fill={FILL} />
      <path d="M28 28 Q24 20 22 5 M25 19 L16 14 M23 11 L17 6 M27 24 L21 25" />
      <path d="M36 28 Q40 20 42 5 M39 19 L48 14 M41 11 L47 6 M37 24 L43 25" />
      <circle cx="28.5" cy="38" r="1.3" fill={LINE} stroke="none" />
      <circle cx="35.5" cy="38" r="1.3" fill={LINE} stroke="none" />
      <circle cx="32" cy="53" r="2" fill={ACC} stroke="none" />
    </g>
  );
}

/* 5 — Ardra: faceted teardrop */
export function Ardra(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M32 4 Q50 28 48 40 Q46 57 32 58 Q18 57 16 40 Q14 28 32 4 Z" fill={FILL} />
      <path d="M32 14 L41 38 L32 52 L23 38 Z" />
      <path d="M32 14 V52 M23 38 H41" strokeOpacity="0.55" />
      <path d="M21 42 Q22 49 27 53" stroke={ACC} strokeWidth="2" />
    </g>
  );
}

/* 6 — Punarvasu: bow and quiver */
export function Punarvasu(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M20 5 Q2 32 20 59" strokeWidth="1.9" />
      <path d="M20 5 V59" strokeWidth="1" />
      <path d="M20 32 H38 M22 32 L18 28 M22 32 L18 36 M26 32 L22 28 M26 32 L22 36" />
      <path d="M37 27.5 L46 32 L37 36.5 Z" fill={GOLD} />
      <path d="M50 22 L58 24 L54 57 L46 55 Z" fill={FILL} />
      <path d="M49 31 L57 33" stroke={ACC} />
      <path d="M51 22 L50 11 M55 23 L55 12" />
      <path d="M50 11 l-2 -2.5 M50 11 l2 -2.5 M55 12 l-2 -2.5 M55 12 l2 -2.5" strokeWidth="1.2" />
    </g>
  );
}

/* 7 — Pushya: flower bud on a stem */
export function Pushya(_: ArtProps) {
  return (
    <g {...lineProps}>
      <path d="M32 59 Q31 47 32 37" />
      <path d="M32 50 Q18 50 11 40 Q24 37 32 50 Z" fill={FILL} />
      <path d="M32 45 Q45 45 52 34 Q39 32 32 45 Z" fill={FILL} />
      <path d="M32 5 Q43 18 41 28 Q39 37 32 37 Q25 37 23 28 Q21 18 32 5 Z" fill={FILL} />
      <path d="M32 5 Q37 20 32 37 M32 5 Q27 20 32 37" strokeOpacity="0.6" />
      <path d="M32 37 Q22 37 17 29 M32 37 Q42 37 47 29" />
      <path d="M32 10 V17" stroke={ACC} strokeWidth="2" />
    </g>
  );
}

/* 8 — Ashlesha: coiled cobra, hood raised (side view) */
export function Ashlesha(_: ArtProps) {
  return (
    <g {...lineProps}>
      <ellipse cx="33" cy="54.5" rx="23" ry="5" fill={FILL} />
      <ellipse cx="33" cy="48.5" rx="15" ry="4" fill={FILL} />
      <path d="M56 54.5 Q62 51 59 47 Q56 45 54 48" />
      <path d="M30 10 Q55 8 54 28 Q53 40 38 46 H31 Q26 34 28 22 Q28 13 30 10 Z" fill={FILL} />
      <path d="M28 13 Q20 7 12 12 Q8 16 12 20 Q20 25 28 21 Z" fill={FILL} />
      <circle cx="17" cy="14.5" r="1.3" fill={LINE} stroke="none" />
      <path d="M9.5 17 L5 17.5 M5 17.5 L4 15.5 M5 17.5 L4 19.5" stroke={ACC} strokeWidth="1.2" />
      <path d="M39 20 Q38 31 42.5 36 Q47 31 46 20 Q42.5 17 39 20 Z" stroke={ACC} strokeWidth="1.6" />
      <path d="M36 17 Q47 15 49 26 M34 38 Q42 40 47 35" strokeOpacity="0.45" strokeWidth="1.1" />
    </g>
  );
}
