import { Shape, Sparkle, L, ln, thin, solid, GOLD, INK, VERM, circ, rays, type ArtDef } from './common';

export const ASTRO: Record<string, ArtDef> = {
  'solar-eclipse': {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 60, 26, 52, 36, 2)} {...thin} stroke={GOLD} />
        <path d={rays(60, 60, 26, 42, 36, 7)} {...ln} stroke={GOLD} strokeWidth={1.4} />
        <path d={circ(60, 60, 27)} fill="none" stroke={GOLD} strokeWidth="3" strokeOpacity="0.55" />
        <path d={circ(60, 60, 24)} fill={INK} fillOpacity="0.95" stroke={L} strokeWidth="1.6" />
        <path d={circ(78.5, 44, 3.4)} fill={accent} fillOpacity="0.9" stroke="none" />
        <Sparkle x={22} y={26} r={3.4} />
        <Sparkle x={100} y={98} r={3} fill={accent} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="12" r="5" fill="currentColor" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2 2M17.1 17.1l2 2M19.1 4.9l-2 2M6.9 17.1l-2 2" strokeWidth="1.5" />
      </>
    ),
  },
  'lunar-eclipse': {
    art: ({ uid, accent }) => (
      <>
        <defs>
          <clipPath id={`${uid}mc`}>
            <path d={circ(60, 60, 26)} />
          </clipPath>
        </defs>
        <path d={circ(78, 60, 42)} fill="none" stroke={L} strokeOpacity="0.28" strokeWidth="1" strokeDasharray="2 4" />
        <path d={circ(78, 60, 30)} fill="none" stroke={L} strokeOpacity="0.4" strokeWidth="1" />
        <path d={circ(60, 60, 26)} {...solid(GOLD, 0.4)} strokeWidth={1.8} />
        <g clipPath={`url(#${uid}mc)`}>
          <path d={circ(78, 60, 30)} fill={VERM} fillOpacity="0.5" />
          <path d={circ(78, 60, 22)} fill={INK} fillOpacity="0.62" />
        </g>
        <path d={circ(60, 60, 26)} {...ln} />
        <Sparkle x={24} y={24} r={3.4} />
        <Sparkle x={100} y={26} r={3} fill={accent} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" />
      </>
    ),
  },
  generic: {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 60, 40, 48, 24)} {...thin} stroke={GOLD} />
        <path d={circ(60, 60, 30)} {...solid(accent, 0.12)} />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 45} 60 60)`}>
            <Shape d="M60 58C54 48 55 38 60 32C65 38 66 48 60 58Z" fill={i % 2 ? GOLD : accent} op={0.4} w={1.6} />
          </g>
        ))}
        <path d={circ(60, 60, 7)} {...solid(GOLD, 0.9)} strokeWidth={1.5} />
      </>
    ),
    glyph: () => (
      <>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
        <circle cx="12" cy="15" r="2" fill="currentColor" stroke="none" />
      </>
    ),
  },
};
