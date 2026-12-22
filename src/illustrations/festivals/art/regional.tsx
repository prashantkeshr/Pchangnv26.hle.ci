import {
  Shape, Sparkle, L, ln, thin, hair, solid, fillOnly, FILL, ACC, ACC2, GOLD, PAPER, SAFFRON, GREEN, TEAL, VERM, BLUE,
  circ, ell, rays, pt, type ArtDef,
} from './common';

function Kite({ x, y, rot, s, color, tail = true }: { x: number; y: number; rot: number; s: number; color: string; tail?: boolean }) {
  const w = 1.8 / s;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <Shape d="M0 -17L12 -2L0 19L-12 -2Z" fill={color} op={0.4} w={w} />
      <path d="M0 -17V19M-12 -2H12" {...ln} strokeWidth={w * 0.6} />
      {tail && (
        <>
          <path d="M0 19Q-6 25 0 31T0 43T0 55" {...ln} strokeWidth={w * 0.8} />
          <path d="M-3 27L3 27L0 30ZM-3 39L3 39L0 42ZM-3 51L3 51L0 54Z" fill={color} fillOpacity="0.8" stroke="none" />
        </>
      )}
    </g>
  );
}

function Flame({ x, y, s, color, inner = GOLD }: { x: number; y: number; s: number; color: string; inner?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shape d="M0 0C-12 -4 -14 -16 -6 -26C-6 -20 -2 -18 0 -22C-2 -32 4 -40 6 -48C12 -34 16 -26 14 -14C12 -6 6 -2 0 0Z" fill={color} op={0.85} w={1.7 / s} />
      <path d="M0 -2C-6 -5 -6 -12 -2 -18C0 -14 2 -12 4 -16C8 -10 6 -4 0 -2Z" fill={inner} fillOpacity="0.85" stroke="none" />
    </g>
  );
}

export const REGIONAL: Record<string, ArtDef> = {
  'makar-sankranti': {
    art: ({ accent }) => (
      <>
        <path d={circ(92, 24, 11)} {...solid(GOLD, 0.45)} />
        <path d={rays(92, 24, 14, 19, 14)} {...thin} stroke={GOLD} />
        <path d="M44 110Q30 96 36 72M70 108Q70 96 78 80M90 106Q96 98 100 80" {...hair} />
        <Kite x={40} y={34} rot={-14} s={1.15} color={accent} />
        <Kite x={78} y={62} rot={12} s={0.8} color={ACC2} />
        <Kite x={14} y={66} rot={-24} s={0.6} color={GOLD} tail={false} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 2l6 7-6 9-6-9z" />
        <path d="M12 2v16M6 9h12" strokeWidth="1.1" />
        <path d="M12 18c-1.8 1.5 1.8 2.5 0 4" />
      </>
    ),
  },
  pongal: {
    art: ({ accent }) => (
      <>
        <path d="M32 62A28 28 0 0 1 88 62Z" {...solid(GOLD, 0.4)} />
        <path d={rays(60, 62, 33, 41, 11, 190)} {...ln} stroke={GOLD} strokeWidth={1.6} />
        <path d="M100 108L92 24M108 106L106 30" {...ln} strokeWidth={3} stroke={GREEN} />
        <path d="M100 108L92 24M108 106L106 30" {...ln} strokeWidth={0.8} stroke={PAPER} strokeDasharray="1 10" />
        <path d="M92 24Q76 14 62 24M106 30Q116 18 118 8" {...ln} stroke={GREEN} />
        <path d="M32 114Q40 100 48 114M72 114Q80 100 88 114M52 114Q60 98 68 114" fill={accent} fillOpacity="0.55" stroke={L} strokeWidth="1.3" strokeLinejoin="round" />
        <Shape d="M32 64H88C88 64 94 80 86 94C80 104 70 108 60 108C50 108 40 104 34 94C26 80 32 64 32 64Z" fill={accent} op={0.32} />
        <path d="M30 72Q60 80 90 72M34 90Q60 98 86 90" {...thin} />
        <path d="M44 80L48 84L44 88L40 84ZM60 80L64 84L60 88L56 84ZM76 80L80 84L76 88L72 84Z" {...solid(GOLD, 0.7)} strokeWidth={1.1} />
        <path d="M28 66C26 56 36 54 38 60C38 50 52 50 52 58C54 50 68 50 68 58C70 50 84 52 82 60C90 56 96 66 88 68Z" fill={PAPER} stroke={L} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M30 70H90" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M5 12h14c0 5-2.2 8.5-7 8.5S5 17 5 12z" />
        <path d="M5 12c-1-2 .5-4 2.5-3.2.5-2.4 3.4-2.8 4.5-1 1.2-1.8 4-1.4 4.5 1 2-.8 3.5 1.2 2.5 3.2" />
        <path d="M12 1.5v1.6M6 3.5l1 1.2M18 3.5l-1 1.2" strokeWidth="1.3" />
      </>
    ),
  },
  onam: {
    art: ({ accent }) => {
      const cols = [accent, GOLD, ACC2, VERM, GREEN];
      return (
        <>
          <path d={circ(60, 48, 33)} {...thin} />
          {Array.from({ length: 24 }, (_, i) => {
            const [x, y] = pt(60, 48, 29, i * 15);
            return <path key={i} d={circ(x, y, 2.6)} fill={cols[i % 5]} fillOpacity="0.75" stroke={L} strokeWidth="0.8" />;
          })}
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 30} 60 48)`}>
              <path d="M60 31.5C56 26.5 57 22.5 60 20C63 22.5 64 26.5 60 31.5Z" transform="translate(0 0)" fill={cols[(i + 1) % 5]} fillOpacity="0.55" stroke={L} strokeWidth="1" />
            </g>
          ))}
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45 + 22.5} 60 48)`}>
              <path d="M60 40C55 34 57 30 60 28C63 30 65 34 60 40Z" fill={cols[i % 5]} fillOpacity="0.7" stroke={L} strokeWidth="1" />
            </g>
          ))}
          <path d={circ(60, 48, 6.5)} {...solid(GOLD, 0.9)} strokeWidth={1.4} />
          <path d={circ(60, 48, 2.6)} fill={accent} stroke={L} strokeWidth="1" />
          <Shape d="M10 96H88Q104 94 106 80Q112 98 98 108H30Q14 108 10 96Z" fill={accent} op={0.3} />
          <path d="M22 90V96M34 90V97M46 90V98M58 90V98M70 90V98M82 90V96" {...thin} />
          <path d="M22 90Q30 86 38 90T54 90T70 90T86 90" {...thin} stroke={GOLD} />
        </>
      );
    },
    glyph: () => (
      <>
        <circle cx="12" cy="12" r="9.5" />
        {Array.from({ length: 8 }, (_, i) => {
          const [x, y] = pt(12, 12, 5.8, i * 45);
          return <circle key={i} cx={x} cy={y} r="1.5" />;
        })}
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      </>
    ),
  },
  lohri: {
    art: ({ accent }) => (
      <>
        <Sparkle x={22} y={30} r={4} />
        <Sparkle x={98} y={22} r={5} />
        <Sparkle x={30} y={56} r={3} fill={accent} />
        <Sparkle x={92} y={50} r={3} fill={accent} />
        <path d={circ(44, 22, 3.6)} fill={PAPER} stroke={L} strokeWidth="1.2" />
        <path d={circ(78, 28, 3)} fill={PAPER} stroke={L} strokeWidth="1.2" />
        <path d={circ(54, 14, 2.6)} fill={PAPER} stroke={L} strokeWidth="1.2" />
        <Flame x={60} y={84} s={1.35} color={accent} />
        <Flame x={38} y={86} s={0.7} color={SAFFRON} />
        <Flame x={82} y={86} s={0.7} color={SAFFRON} />
        <path d="M18 98L102 88" {...ln} strokeWidth={6} stroke={GOLD} strokeOpacity="0.8" />
        <path d="M18 88L102 98" {...ln} strokeWidth={6} stroke={GOLD} strokeOpacity="0.8" />
        <path d="M18 98L102 88M18 88L102 98" {...ln} strokeWidth={1.2} />
        <path d={ell(18, 93, 3, 5.5)} {...solid(PAPER)} strokeWidth={1.4} />
        <path d={ell(102, 93, 3, 5.5)} {...solid(PAPER)} strokeWidth={1.4} />
        <path d="M30 108H90" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 2c1 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 0 1-11 0c0-2.5 1.2-3.8 2.3-5 .2 1.6 1 2.6 2.1 2.6C10.5 7.6 10 5 12 2z" />
        <path d="M3 21l18-3.5M3 17.5l18 3.5" />
      </>
    ),
  },
  baisakhi: {
    art: ({ accent }) => (
      <>
        {[-30, -15, 0, 15, 30].map((a) => (
          <g key={a} transform={`translate(58 94) rotate(${a})`}>
            <path d="M0 0V-70" {...ln} stroke={a === 0 ? L : GOLD} strokeWidth={1.6} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <g key={i}>
                <ellipse cx={-3.8} cy={-34 - i * 6} rx="2" ry="4.4" transform={`rotate(-28 -3.8 ${-34 - i * 6})`} fill={GOLD} fillOpacity="0.55" stroke={L} strokeWidth="0.9" />
                <ellipse cx={3.8} cy={-34 - i * 6} rx="2" ry="4.4" transform={`rotate(28 3.8 ${-34 - i * 6})`} fill={GOLD} fillOpacity="0.55" stroke={L} strokeWidth="0.9" />
              </g>
            ))}
            <ellipse cx="0" cy="-73" rx="2" ry="4.6" fill={GOLD} fillOpacity="0.55" stroke={L} strokeWidth="0.9" />
          </g>
        ))}
        <path d="M58 94Q66 92 66 96" fill="none" />
        <Shape d="M49 86H67L69 94H47Z" fill={accent} op={0.55} w={1.7} />
        <path d="M54 86V94M62 86V94" {...hair} />
        <g transform="translate(86 80) rotate(25)">
          <Shape d="M0 0C14 -2 26 -12 22 -26C22 -14 12 -8 -2 -8Z" fill={FILL} />
          <path d="M0 0L-12 8" {...ln} strokeWidth={4.2} stroke={SAFFRON} />
          <path d="M0 0L-12 8" {...ln} strokeWidth={1} />
        </g>
        <path d="M30 110H90" {...ln} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 22V5" />
        <path d="M12 8C9.5 7.2 8.4 5.4 8.4 3.8c2.5.4 3.6 2.2 3.6 4.2zM12 8c2.5-.8 3.6-2.6 3.6-4.2-2.5.4-3.6 2.2-3.6 4.2z" />
        <path d="M12 13.5c-2.6-.8-3.8-2.8-3.8-4.5 2.6.4 3.8 2.4 3.8 4.5zM12 13.5c2.6-.8 3.8-2.8 3.8-4.5-2.6.4-3.8 2.4-3.8 4.5z" />
        <path d="M12 19c-2.6-.8-3.8-2.8-3.8-4.5 2.6.4 3.8 2.4 3.8 4.5zM12 19c2.6-.8 3.8-2.8 3.8-4.5-2.6.4-3.8 2.4-3.8 4.5z" />
      </>
    ),
  },
  ugadi: {
    art: ({ accent }) => (
      <>
        <path d="M60 114V28" {...ln} strokeWidth={3} stroke={GOLD} />
        <path d="M60 114V28" {...ln} strokeWidth={0.8} />
        <path d="M60 108H70M60 96H72M60 84H70" {...hair} />
        <path d="M60 36C74 28 86 34 98 44C88 46 90 56 94 64C80 62 70 56 60 62Z" fill={accent} fillOpacity="0.4" stroke={L} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M66 40Q84 46 90 52M64 48Q80 54 88 60" {...hair} />
        <Shape d="M46 20C46 12 52 8 60 8C68 8 74 12 74 20C74 26 68 30 66 32H54C52 30 46 26 46 20Z" fill={GOLD} op={0.5} />
        <path d="M52 32H68M50 16Q60 22 70 16" {...thin} />
        <path d={circ(60, 5, 1.8)} fill={L} />
        <path d="M60 44C56 52 50 56 42 56C46 48 52 44 60 44ZM60 44C64 52 70 56 78 56C74 48 68 44 60 44Z" fill={GREEN} fillOpacity="0.5" stroke={L} strokeWidth="1.4" strokeLinejoin="round" transform="translate(0 6)" />
        {Array.from({ length: 7 }, (_, i) => {
          const t = i / 6;
          return <path key={i} d={circ(60 + 12 * t * 2 - 10 * Math.sin(t * Math.PI), 36 + t * 22, 2)} fill={GOLD} stroke={L} strokeWidth="0.8" />;
        })}
        <path d="M44 114H76" {...ln} />
        <Sparkle x={24} y={40} r={4} />
        <Sparkle x={100} y={22} r={3.4} fill={accent} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M7 22V6" />
        <circle cx="7" cy="3.6" r="2.2" />
        <path d="M7 8c3-2.4 5.5 0 9-2.4v7c-3.5 2.4-6 0-9 2.4" />
      </>
    ),
  },
  chhath: {
    art: ({ accent }) => (
      <>
        <path d="M30 62A30 30 0 0 1 90 62Z" {...solid(GOLD, 0.45)} />
        <path d={rays(60, 62, 35, 45, 13, 190)} {...ln} stroke={GOLD} strokeWidth={1.6} />
        <path d="M10 62H110" {...ln} />
        <path d="M14 72Q22 68 30 72T46 72T62 72T78 72T94 72T106 72M20 80Q28 76 36 80T52 80T68 80T84 80T100 80" {...thin} stroke={ACC2} />
        <path d="M60 66V70M60 74V78M60 82V85M52 70V73M68 70V73" {...ln} strokeWidth={1.4} stroke={accent} strokeOpacity="0.6" />
        <path d="M26 112L40 80M94 112L80 80" {...ln} strokeWidth={2.4} stroke={GREEN} />
        <path d="M26 112L40 80M94 112L80 80" fill="none" stroke={PAPER} strokeWidth="0.8" strokeDasharray="1 8" />
        <Shape d="M32 100Q60 118 88 100Q60 94 32 100Z" fill={accent} op={0.32} />
        <path d="M38 102Q60 110 82 102" {...hair} />
        {[[50, 96, 5], [62, 94, 4.6], [73, 97, 4.4]].map(([x, y, r]) => (
          <path key={x} d={circ(x!, y!, r!)} fill={GOLD} fillOpacity="0.7" stroke={L} strokeWidth="1.1" />
        ))}
        <path d="M60 90C57 87 58 85 60 83C62 85 63 87 60 90Z" {...solid(accent, 0.95)} strokeWidth={1} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M4.5 12a7.5 7.5 0 0 1 15 0" />
        <path d="M12 2v2.4M4.6 5l1.7 1.6M19.4 5l-1.7 1.6" strokeWidth="1.4" />
        <path d="M2 12h20" />
        <path d="M2.5 16.5q2-1.8 4 0t4 0 4 0 4 0 3 0M2.5 20.5q2-1.8 4 0t4 0 4 0 4 0 3 0" />
      </>
    ),
  },
  regional: {
    art: ({ accent }) => (
      <>
        <path d={circ(60, 60, 40)} {...thin} />
        {Array.from({ length: 4 }, (_, i) => {
          const a = i * 90;
          const [x, y] = pt(60, 60, 20, a);
          return <path key={i} d={`M60 60L${x} ${y}`} {...hair} />;
        })}
        {Array.from({ length: 4 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 90} 60 60)`}>
            <Shape d="M60 60C50 46 52 30 60 22C68 30 70 46 60 60Z" fill={i % 2 ? GOLD : accent} op={0.42} />
          </g>
        ))}
        {Array.from({ length: 4 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 90 + 45} 60 60)`}>
            <Shape d="M60 60C54 52 55 42 60 36C65 42 66 52 60 60Z" fill={ACC2} op={0.3} w={1.5} />
          </g>
        ))}
        {Array.from({ length: 16 }, (_, i) => {
          const [x, y] = pt(60, 60, 40, i * 22.5);
          return <path key={i} d={circ(x, y, 1.6)} fill={i % 2 ? accent : GOLD} stroke={L} strokeWidth="0.7" />;
        })}
        <path d={circ(60, 60, 5)} {...solid(GOLD, 0.9)} strokeWidth={1.4} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 12c-2-2.5-2-5.5 0-8 2 2.5 2 5.5 0 8zM12 12c2.5-2 5.5-2 8 0-2.5 2-5.5 2-8 0zM12 12c2 2.5 2 5.5 0 8-2-2.5-2-5.5 0-8zM12 12c-2.5 2-5.5 2-8 0 2.5-2 5.5-2 8 0z" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      </>
    ),
  },
};
void FILL; void ACC; void TEAL; void BLUE; void fillOnly; void rays; void GREEN; void SAFFRON; void VERM;
