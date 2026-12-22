import {
  Shape, Sparkle, Chakra, L, ln, thin, hair, solid, GOLD, PAPER, GREEN, ACC2, MOON24, circ, ell, rays, star, type ArtDef,
} from './common';

const MOON_G = 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z';

function Minaret({ x, accent }: { x: number; accent: string }) {
  return (
    <g>
      <Shape d={`M${x - 4} 106V62H${x + 4}V106Z`} fill={accent} op={0.2} w={1.6} />
      <Shape d={`M${x - 6.5} 62H${x + 6.5}V66H${x - 6.5}Z`} fill={GOLD} op={0.5} w={1.4} />
      <Shape d={`M${x - 4} 62V56H${x + 4}V62`} fill={FILL_} w={1.4} />
      <path d={`M${x - 5} 56L${x} 44L${x + 5} 56Z`} {...solid(accent, 0.45)} strokeWidth={1.5} />
      <path d={`M${x} 44V39`} {...ln} strokeWidth={1.4} />
      <path d={`M${x - 1.6} 78h3.2M${x - 1.6} 90h3.2`} {...hair} />
    </g>
  );
}
const FILL_ = 'var(--ill-fill, rgba(143,106,39,0.14))';

export const OTHER: Record<string, ArtDef> = {
  eid: {
    art: ({ accent }) => (
      <>
        <g transform="translate(36 4) scale(2.3)">
          <path d={MOON24} {...solid(GOLD, 0.55)} strokeWidth={0.8} />
        </g>
        <path d={star(75, 25, 7, 3, 5)} {...solid(accent, 0.8)} strokeWidth={1.2} />
        <Sparkle x={22} y={30} r={3.4} />
        <Sparkle x={100} y={46} r={3} fill={accent} />
        <Minaret x={15} accent={accent} />
        <Minaret x={105} accent={accent} />
        <Shape d="M24 98a8 8 0 0 1 16 0V106H24Z" fill={accent} op={0.28} w={1.5} />
        <Shape d="M80 98a8 8 0 0 1 16 0V106H80Z" fill={accent} op={0.28} w={1.5} />
        <Shape d="M44 84V106H76V84Z" fill={accent} op={0.14} />
        <Shape d="M44 84a16 16 0 0 1 32 0Z" fill={accent} op={0.4} />
        <path d="M60 68V60" {...ln} strokeWidth={1.5} />
        <g transform="translate(55 52) scale(0.4)"><path d={MOON_G} {...solid(GOLD, 0.8)} strokeWidth={3} /></g>
        <path d="M54 106V96a6 6 0 0 1 12 0V106" {...thin} />
        <path d="M8 106H112" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <path d={MOON_G} />
        <path d="M19 2.2l.9 1.9 1.9.9-1.9.9-.9 1.9-.9-1.9-1.9-.9 1.9-.9z" fill="currentColor" stroke="none" />
      </>
    ),
  },
  christmas: {
    art: ({ accent }) => (
      <>
        <path d={star(60, 16, 10, 3.6, 8)} {...solid(GOLD, 0.8)} strokeWidth={1.4} />
        <Shape d="M60 28L74 50H66L80 70H70L88 94H32L50 70H40L54 50H46Z" fill={GREEN} op={0.4} />
        <Shape d="M54 94H66V104H54Z" fill={GOLD} op={0.45} w={1.6} />
        <path d="M47 62Q60 70 73 62M42 80Q60 90 78 80" {...thin} stroke={GOLD} />
        {[[56, 56], [66, 74], [48, 84], [72, 86], [58, 68]].map(([x, y], i) => (
          <path key={i} d={circ(x!, y!, 2.6)} fill={i % 2 ? accent : ACC2} fillOpacity="0.85" stroke={L} strokeWidth="1" />
        ))}
        <path d="M26 66v.1M96 54v.1M20 90v.1M100 82v.1M32 40v.1M90 34v.1" stroke={L} strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.5" />
        <path d="M30 108H90" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 3l4.5 6.5h-2.2L18.5 16H5.5l4.2-6.5H7.5z" />
        <path d="M12 16v5" />
        <path d="M12 0.8v.1" strokeWidth="2" />
      </>
    ),
  },
  'good-friday': {
    art: ({ accent }) => (
      <>
        <path d={circ(60, 56, 44)} {...thin} stroke={accent} strokeOpacity="0.45" strokeDasharray="1.5 4" />
        <Shape d="M6 104Q30 88 56 96Q84 84 114 104Z" fill={accent} op={0.22} />
        <path d="M58 96V30M44 46H72" {...ln} strokeWidth={2.8} />
        <path d="M58 96V30M44 46H72" {...ln} strokeWidth={0.8} stroke={PAPER} />
        <path d="M54 96L58 90L62 96" {...thin} />
        <path d="M8 108H112" {...ln} />
        <Sparkle x={22} y={26} r={3.6} />
        <Sparkle x={98} y={30} r={3} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 3v13M7.5 7.5h9" />
        <path d="M3 21q5-5 9-5t9 5" />
      </>
    ),
  },
  christian: {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 56, 38, 46, 24)} {...thin} stroke={GOLD} />
        <path d={circ(60, 56, 32)} {...solid(accent, 0.12)} />
        <path d="M60 28V86M40 46H80" {...ln} strokeWidth={3} />
        <path d="M60 28V86M40 46H80" {...ln} strokeWidth={0.8} stroke={PAPER} />
        <path d="M24 108H96" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 2v20M5 8h14" />
      </>
    ),
  },
  'buddha-purnima': {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 48, 40, 47, 28)} {...thin} stroke={GOLD} />
        <path d={circ(60, 48, 36)} {...solid(GOLD, 0.2)} strokeWidth={1.4} />
        <Chakra cx={60} cy={48} r={22} color={accent} n={8} w={1.6} />
        <path d={circ(60, 48, 13)} {...thin} stroke={accent} />
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${60 + sd * 30} 92) rotate(${sd * 28})`}>
            <Shape d="M0 22C-3 14 -15 10 -15 -3C-15 -13 -4 -15 0 -8C4 -15 15 -13 15 -3C15 10 3 14 0 22Z" fill={GREEN} op={0.4} w={1.7} />
            <path d="M0 -8V20M0 4L-8 -3M0 4L8 -3M0 11L-6 6M0 11L6 6" {...hair} />
            <path d="M0 -8V-15" {...ln} strokeWidth={1.4} />
          </g>
        ))}
        <path d="M60 80Q54 100 60 112Q66 100 60 80Z" {...solid(accent, 0.3)} strokeWidth={1.5} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="2" />
        <path d="M12 4v6M12 14v6M4 12h6M14 12h6M6.3 6.3l4.3 4.3M13.4 13.4l4.3 4.3M17.7 6.3l-4.3 4.3M10.6 13.4l-4.3 4.3" strokeWidth="1.2" />
      </>
    ),
  },
  'mahavir-jayanti': {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 62, 46, 52, 24)} {...thin} stroke={GOLD} strokeOpacity="0.7" />
        <Shape
          d="M44 108V94C38 90 32 80 27 70C23 62 20 55 23 51C26 47 32 50 36 57L40 64V42C40 36 50 36 50 42V52L51 52V34C51 28 61 28 61 34V52L62 52V40C62 34 72 34 72 40V52L73 52V50C73 44 83 44 83 50V66C83 80 78 90 74 94V108Z"
          fill={accent}
          op={0.18}
        />
        <path d="M50 52V42M61 52V34M72 52V40" {...thin} />
        <path d={circ(60, 76, 15)} {...solid(PAPER)} />
        <path d={circ(60, 76, 15)} {...ln} stroke={accent} />
        <path d={circ(60, 76, 4)} {...solid(accent, 0.7)} strokeWidth={1.2} />
        <path d={rays(60, 76, 4, 15, 24)} {...hair} strokeWidth={0.9} />
        <path d="M60 62V58M60 90V94" fill="none" />
      </>
    ),
    glyph: () => (
      <>
        <path d="M7 12V5M10.5 12V3M14 12V4.5M17.5 12V7" />
        <path d="M5.5 11.5h13v3.5a7 7 0 0 1-7 7h-1a5 5 0 0 1-5-5z" />
        <circle cx="12" cy="15.5" r="2.3" />
      </>
    ),
  },
  'guru-nanak-jayanti': {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 58, 44, 52, 32)} {...thin} stroke={GOLD} strokeOpacity="0.8" />
        <path d={circ(60, 58, 40)} {...thin} stroke={accent} strokeOpacity="0.55" />
        <path d="M60 12L68 32V84H52V32Z" {...solid(GOLD, 0.35)} />
        <path d="M60 12V84" {...hair} />
        <Shape d="M54 84H66V102H54Z" fill={accent} op={0.35} w={1.6} />
        <path d={circ(60, 106, 3)} fill={GOLD} stroke={L} strokeWidth="1.3" />
        <path d={circ(60, 54, 21)} {...ln} stroke={accent} strokeWidth={2.2} />
        <path d={circ(60, 54, 16.5)} {...thin} />
        <path d="M42 80C28 80 18 66 22 44C24 62 34 70 48 70Z" {...solid(accent, 0.45)} />
        <path d="M78 80C92 80 102 66 98 44C96 62 86 70 72 70Z" {...solid(accent, 0.45)} />
        <path d="M40 84H80" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="11" r="5" />
        <path d="M12 2l2 4v14h-4V6z" />
        <path d="M4 17C3 14 3 10 5 7M20 17C21 14 21 10 19 7" />
        <path d="M8 22h8" />
      </>
    ),
  },
};
void ell; void thin;
