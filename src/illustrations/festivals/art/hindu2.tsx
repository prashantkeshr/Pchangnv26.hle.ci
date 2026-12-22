import {
  Shape, Sparkle, Lotus, Modak, L, ln, thin, hair, solid, fillOnly, FILL, GOLD, PAPER, GREEN, INK,
  circ, ell, rays, pt, star, MOON24, type ArtDef,
} from './common';

function Flower({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      {[0, 90, 180, 270].map((a) => {
        const [px, py] = pt(x, y, r, a + 45);
        return <path key={a} d={circ(px, py, r * 0.85)} fill={color} fillOpacity="0.7" stroke={L} strokeWidth="0.9" />;
      })}
      <path d={circ(x, y, r * 0.45)} fill={L} fillOpacity="0.8" />
    </g>
  );
}

export const HINDU_B: Record<string, ArtDef> = {
  'guru-purnima': {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 28, 22, 27, 20)} {...thin} stroke={GOLD} />
        <path d={circ(60, 28, 18)} {...solid(GOLD, 0.3)} />
        <path d={circ(54, 24, 3.2)} fill={L} fillOpacity="0.18" />
        <path d={circ(66, 33, 2.4)} fill={L} fillOpacity="0.18" />
        <path d={circ(64, 20, 1.8)} fill={L} fillOpacity="0.18" />
        <g transform="translate(0 -2)">
          <Shape d="M48 66H72L69 69H51Z" fill={GOLD} op={0.5} w={1.5} />
          <path d="M60 66V62" {...ln} />
          <path d="M60 62C55 57 57 52 60 48C63 52 65 57 60 62Z" {...solid(accent, 0.9)} strokeWidth={1.3} />
        </g>
        <Shape d="M14 76Q36 69 58 77V104Q36 96 14 103Z" fill={accent} op={0.2} />
        <Shape d="M106 76Q84 69 62 77V104Q84 96 106 103Z" fill={accent} op={0.2} />
        <path d="M20 84Q36 80 52 85M20 91Q36 87 52 92M68 85Q84 80 100 84M68 92Q84 87 100 91" {...thin} />
        <path d="M60 77V104" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="7" r="4.5" />
        <path d="M3 14q5-2 9 1q4-3 9-1v7q-5-2-9 1q-4-3-9-1z" />
        <path d="M12 15v7" />
      </>
    ),
  },
  'vasant-panchami': {
    art: ({ accent }) => (
      <>
        <Flower x={92} y={92} r={5} color={GOLD} />
        <Flower x={105} y={76} r={4} color={GOLD} />
        <Flower x={80} y={104} r={4} color={GOLD} />
        <Flower x={22} y={26} r={4.5} color={GOLD} />
        <Flower x={36} y={14} r={3.4} color={GOLD} />
        <path d="M92 87Q96 80 104 76M92 97Q86 102 80 104" {...thin} stroke={GREEN} />
        <g transform="translate(60 60) rotate(-40)">
          <Shape d={circ(22, 11, 8)} fill={accent} op={0.2} w={1.6} />
          <Shape d={circ(-38, 0, 16)} fill={accent} op={0.26} />
          <path d={circ(-38, 0, 6.5)} {...thin} />
          <path d={rays(-38, 0, 8, 12, 12)} {...hair} />
          <Shape d="M-24 -3.6H46V3.6H-24Z" fill={GOLD} op={0.42} w={1.7} />
          {[-12, -4, 4, 12, 20, 28].map((x) => <path key={x} d={`M${x} -3.6V3.6`} {...hair} />)}
          <path d="M-22 -1.1H44M-22 1.1H44" {...hair} stroke={accent} />
          <path d="M36 -3.6V-9M41 -3.6V-9" {...ln} strokeWidth={1.6} />
          <path d="M46 -1Q60 -3 60 -12Q60 -20 52 -18Q47 -16 51 -11" {...ln} />
        </g>
      </>
    ),
    glyph: () => (
      <>
        <circle cx="6.5" cy="17.5" r="3.8" />
        <path d="M9.5 14.5L20 4" />
        <path d="M20 4q2.4-1.6 1.2-3.4" />
        <path d="M11.5 12.5l2 2" strokeWidth="1.1" />
        <path d="M18 14.2v.1M20.5 17v.1M15.5 18v.1" strokeWidth="2.2" />
      </>
    ),
  },
  ekadashi: {
    art: ({ accent }) => {
      const leaf = 'M0 0C6 0 14 -4 17 -12C9 -12 2 -8 0 0Z';
      return (
        <>
          <path d="M60 86V32" {...ln} />
          {[78, 68, 58, 48, 39].map((y, i) => {
            const s = 1.05 - i * 0.1;
            return (
              <g key={y}>
                <g transform={`translate(60 ${y}) scale(${s})`}>
                  <Shape d={leaf} fill={accent} op={0.38} w={1.7 / s} />
                  <path d="M0 0L14 -9" {...hair} strokeWidth={0.7 / s} />
                </g>
                <g transform={`translate(60 ${y - 5}) scale(${-s} ${s})`}>
                  <Shape d={leaf} fill={accent} op={0.38} w={1.7 / s} />
                  <path d="M0 0L14 -9" {...hair} strokeWidth={0.7 / s} />
                </g>
              </g>
            );
          })}
          <Shape d="M60 12C54 19 54 28 60 33C66 28 66 19 60 12Z" fill={GOLD} op={0.5} w={1.5} />
          <path d="M57 20H63M56.5 25H63.5" {...hair} />
          <Shape d="M34 106V86H86V106Z" />
          <Shape d="M30 86H90V92H30Z" fill={GOLD} op={0.35} />
          <path d="M52 106V99a8 8 0 0 1 16 0V106" {...thin} />
          <path d="M34 98H46M74 98H86" {...hair} />
        </>
      );
    },
    glyph: () => (
      <>
        <path d="M12 22V4M8 22h8" />
        <path d="M12 18c-4 0-6-2-6-5 4 0 6 2 6 5zM12 18c4 0 6-2 6-5-4 0-6 2-6 5z" />
        <path d="M12 11c-3 0-4.6-1.5-4.6-3.6 3 0 4.6 1.5 4.6 3.6zM12 11c3 0 4.6-1.5 4.6-3.6-3 0-4.6 1.5-4.6 3.6z" />
      </>
    ),
  },
  purnima: {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 60, 36, 44, 36)} {...thin} stroke={GOLD} />
        <path d={rays(60, 60, 36, 50, 12, 7.5)} {...ln} stroke={GOLD} strokeWidth={1.4} />
        <path d={circ(60, 60, 31)} {...solid(GOLD, 0.26)} strokeWidth={2} />
        <path d={circ(60, 60, 27)} {...thin} strokeOpacity="0.4" />
        <path d={circ(50, 52, 6)} {...fillOnly(L, 0.12)} />
        <path d={circ(68, 66, 8)} {...fillOnly(L, 0.12)} />
        <path d={circ(66, 46, 3.4)} {...fillOnly(L, 0.12)} />
        <path d={circ(46, 70, 3)} {...fillOnly(L, 0.12)} />
        <Sparkle x={20} y={24} r={4} fill={accent} />
        <Sparkle x={100} y={96} r={4} fill={accent} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="9.5" cy="9.5" r="1.8" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="14" r="2.3" fill="currentColor" stroke="none" />
        <circle cx="14.6" cy="8.6" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  amavasya: {
    art: ({ accent }) => (
      <>
        <path d={circ(60, 60, 46)} {...thin} strokeDasharray="1.5 4" stroke={accent} />
        <path d={circ(60, 60, 30)} fill={INK} fillOpacity="0.9" stroke={L} strokeWidth="1.8" />
        <path d="M33 70A30 30 0 0 0 60 90" fill="none" stroke={GOLD} strokeWidth="1.4" strokeLinecap="round" />
        <path d="M60 30A30 30 0 0 1 90 60" fill="none" stroke={GOLD} strokeWidth="0.8" strokeLinecap="round" strokeOpacity="0.6" />
        <Sparkle x={24} y={30} r={5} />
        <Sparkle x={98} y={34} r={4} />
        <Sparkle x={30} y={96} r={3} />
        <Sparkle x={94} y={92} r={5} />
        <Sparkle x={60} y={12} r={3} fill={accent} />
        <Sparkle x={60} y={110} r={3} fill={accent} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="12" r="8" strokeDasharray="2.3 2.5" />
        <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
        <path d="M3 4v2M2 5h2M21 19v2M20 20h2" strokeWidth="1.3" />
      </>
    ),
  },
  'sankashti-chaturthi': {
    art: ({ accent }) => (
      <>
        <Sparkle x={92} y={26} r={4.5} />
        <Sparkle x={22} y={92} r={3.5} fill={accent} />
        <g transform="translate(10 4) scale(2.9)">
          <path d={MOON24} {...solid(GOLD, 0.5)} strokeWidth={0.75} />
        </g>
        <Modak x={76} y={84} s={0.95} color={accent} />
        <path d="M56 106Q76 112 96 106" {...thin} stroke={GREEN} />
        <path d="M62 108L60 99M70 109L69 100M82 109L83 100M90 107L92 99" {...thin} stroke={GREEN} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M10 3a5 5 0 0 0 7.5 7.5 7.5 7.5 0 1 1-7.5-7.5z" />
        <path d="M18 14c-1.2 1.5-3.6 2.8-3.6 5.2 0 1.7 1.5 2.6 3.6 2.6s3.6-.9 3.6-2.6c0-2.4-2.4-3.7-3.6-5.2z" strokeWidth="1.5" />
      </>
    ),
  },
  'karwa-chauth': {
    art: ({ uid, accent }) => (
      <>
        <defs>
          <clipPath id={`${uid}sv`}>
            <path d={circ(76, 62, 22)} />
          </clipPath>
        </defs>
        <g transform="translate(10 6) scale(1.7)">
          <path d={MOON24} {...solid(GOLD, 0.5)} strokeWidth={1} />
        </g>
        <Sparkle x={56} y={22} r={3.5} fill={accent} />
        <Shape d={circ(76, 62, 22)} fill={accent} op={0.1} />
        <g clipPath={`url(#${uid}sv)`}>
          <path d={`${Array.from({ length: 9 }, (_, i) => `M${50 + i * 6} 38L${100 + i * 6 - 50} 90`).join('')}`} {...hair} />
          <path d={`${Array.from({ length: 9 }, (_, i) => `M${100 - i * 6} 38L${50 - i * 6 + 0} 90`).join('')}`} {...hair} />
        </g>
        <path d={circ(76, 62, 22)} {...ln} strokeWidth={2.4} />
        <path d={circ(76, 62, 18.5)} {...thin} />
        <Shape d="M18 68H40L38 76Q50 82 50 96Q50 108 29 108Q8 108 8 96Q8 82 20 76Z" fill={GOLD} op={0.4} />
        <path d="M10 94H48" {...thin} />
        <path d="M22 68Q29 64 36 68" {...thin} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="10.5" cy="13.5" r="7.5" />
        <path d="M5.5 10l10 7M5.5 15l6 4M11 6l7 5M16 8l-1 -1" strokeWidth="1" />
        <path d="M19.4 2.2a3 3 0 1 0 2.2 5 2.6 2.6 0 0 1-2.2-5z" fill="currentColor" stroke="none" />
      </>
    ),
  },
  'bhai-dooj': {
    art: ({ accent }) => (
      <>
        <path d={circ(60, 30, 8)} fill={accent} fillOpacity="0.9" stroke={L} strokeWidth="1.5" />
        {Array.from({ length: 10 }, (_, i) => {
          const [x, y] = pt(60, 30, 15 + (i % 2) * 3, i * 36 + 10);
          return <path key={i} d={`M${x} ${y - 1.4}Q${x + 1.5} ${y} ${x} ${y + 1.4}Q${x - 1.5} ${y} ${x} ${y - 1.4}Z`} fill={PAPER} stroke={L} strokeWidth="0.8" />;
        })}
        <Shape d={ell(60, 86, 46, 15)} fill={GOLD} op={0.34} />
        <path d={ell(60, 86, 38, 11)} {...thin} />
        <Shape d="M26 82Q26 90 38 90Q50 90 50 82Z" fill={GOLD} op={0.5} w={1.5} />
        <path d="M32 82V77M38 82V74M44 82V77" {...thin} />
        <path d="M38 74C35 72 36 69 38 67C40 69 41 72 38 74Z" {...solid(accent, 0.9)} strokeWidth={1} />
        <Shape d="M54 84H70L68 92H56Z" fill={accent} op={0.3} w={1.5} />
        <path d="M55 84Q62 78 69 84" fill={accent} fillOpacity="0.7" stroke={L} strokeWidth="1.3" />
        {[[78, 82], [82, 86], [86, 83], [80, 90], [88, 89], [75, 88]].map(([x, y]) => (
          <ellipse key={`${x}${y}`} cx={x} cy={y} rx="1.8" ry="1" fill={PAPER} stroke={L} strokeWidth="0.8" transform={`rotate(${(x! * 7) % 90} ${x} ${y})`} />
        ))}
        <path d="M34 98Q60 108 86 98" {...hair} />
      </>
    ),
    glyph: () => (
      <>
        <ellipse cx="12" cy="17" rx="9.5" ry="4" />
        <circle cx="12" cy="7.5" r="3" fill="currentColor" stroke="none" />
        <path d="M6.5 6v.1M17.5 6v.1M8 3.5v.1M16 3.5v.1" strokeWidth="1.8" />
        <path d="M8 17h8" strokeWidth="1.1" />
      </>
    ),
  },
  'rath-yatra': {
    art: ({ accent }) => (
      <>
        <path d="M20 86Q10 88 4 98" {...ln} strokeWidth={1.4} />
        <Shape d="M20 80H100V89H20Z" fill={GOLD} op={0.4} />
        <Shape d="M30 62H90V80H30Z" fill={accent} op={0.28} />
        <Shape d="M37 49H83V62H37Z" fill={GOLD} op={0.35} />
        <Shape d="M43 37H77V49H43Z" fill={accent} op={0.28} />
        <Shape d="M47 37L60 17L73 37Z" fill={GOLD} op={0.4} />
        <path d="M60 17V6" {...ln} />
        <path d="M60 6L72 10L60 14Z" fill={accent} stroke={L} strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M38 62V80M46 62V80M54 62V80M62 62V80M70 62V80M78 62V80M86 62V80" {...hair} />
        <path d="M43 37V49M51 37V49M59 37V49M67 37V49M75 37V49" {...hair} />
        {[38, 82].map((cx) => (
          <g key={cx}>
            <Shape d={circ(cx, 98, 14)} fill={FILL} />
            <path d={circ(cx, 98, 3.2)} fill={L} />
            <path d={rays(cx, 98, 3.2, 14, 8, 11)} {...ln} strokeWidth={1.5} />
          </g>
        ))}
      </>
    ),
    glyph: () => (
      <>
        <path d="M3 16h18M6 16v-5h12v5M8.5 11V7.5h7V11M10.5 7.5 12 4l1.5 3.5M12 4V1.5" />
        <circle cx="7.5" cy="19.5" r="2.2" />
        <circle cx="16.5" cy="19.5" r="2.2" />
      </>
    ),
  },
  hindu: {
    art: ({ accent }) => (
      <>
        <path d={rays(60, 66, 44, 50, 24)} {...thin} stroke={GOLD} />
        <Lotus x={60} y={96} s={1.9} color={accent} />
        <path d="M60 96V110" {...ln} stroke={GREEN} />
        <path d="M60 104Q44 104 34 112M60 104Q76 104 86 112" {...thin} stroke={GREEN} />
        <path d={circ(60, 82, 4)} fill={GOLD} stroke={L} strokeWidth="1.2" />
        <Sparkle x={24} y={28} r={4} />
        <Sparkle x={98} y={26} r={5} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 20C8.5 17 8.5 9 12 4c3.5 5 3.5 13 0 16z" />
        <path d="M12 20c-4 0-8-2.5-9-7 4 0 7 1.5 9 4M12 20c4 0 8-2.5 9-7-4 0-7 1.5-9 4" />
        <path d="M5 21h14" />
      </>
    ),
  },
};
void star; void Modak; void FILL; void rays;
