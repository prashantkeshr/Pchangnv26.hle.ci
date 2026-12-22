import {
  Shape, Sparkle, Lotus, Trident, Modak, L, ln, thin, hair, solid, fillOnly, FILL, ACC, ACC2, GOLD, PAPER,
  SAFFRON, GREEN, TEAL, VERM, PLUM, BLUE, circ, ell, rays, pt, star, MOON24, type ArtDef,
} from './common';

export const HINDU_A: Record<string, ArtDef> = {
  diwali: {
    art: ({ accent }) => (
      <>
        <Sparkle x={26} y={34} r={6} />
        <Sparkle x={94} y={28} r={5} />
        <Sparkle x={100} y={58} r={3.5} fill={accent} />
        <Sparkle x={20} y={62} r={3.5} fill={accent} />
        <g transform="translate(0 -6)">
          <Shape d="M12 64Q16 74 26 76L34 71Q22 68 12 64Z" fill={accent} op={0.25} />
          <Shape d="M48 102L45 108H75L72 102Z" fill={GOLD} op={0.4} />
          <Shape d="M26 76Q28 100 60 102Q92 100 94 76Z" fill={GOLD} op={0.38} />
          <Shape d={ell(60, 76, 34, 7)} fill={GOLD} op={0.2} />
          <path d="M34 86Q60 96 86 86" {...thin} />
          <path d="M60 76V70" {...ln} />
          <Shape d="M60 70C49 58 55 47 60 32C65 47 71 58 60 70Z" fill={accent} op={0.92} />
          <path d="M60 68C54 61 57 54 60 47C63 54 66 61 60 68Z" fill={GOLD} stroke="none" />
        </g>
        <path d="M28 114l4-3 4 3-4 3zM44 114l4-3 4 3-4 3zM60 114l4-3 4 3-4 3zM76 114l4-3 4 3-4 3zM92 114l-4-3-4 3 4 3z" fill={accent} fillOpacity="0.8" stroke="none" transform="translate(-8 -4)" />
      </>
    ),
    glyph: () => (
      <>
        <path d="M3 14h18c0 4.2-3.6 6.5-9 6.5S3 18.2 3 14z" />
        <path d="M12 12c-2.4-2-2.8-5 0-9 2.8 4 2.4 7 0 9z" />
      </>
    ),
  },
  dhanteras: {
    art: ({ accent }) => (
      <>
        <path d="M44 48C38 38 28 36 22 40C28 50 38 52 44 48ZM76 48C82 38 92 36 98 40C92 50 82 52 76 48ZM60 46C52 34 52 24 60 16C68 24 68 34 60 46Z" {...solid(GREEN, 0.4)} />
        <Shape d={circ(60, 31, 9)} fill={GOLD} op={0.55} />
        <path d="M54 28Q60 33 66 28" {...thin} />
        <Shape d="M42 50H78V57H42Z" fill={accent} op={0.35} />
        <Shape d="M46 57C32 64 30 80 34 90C38 100 50 104 60 104C70 104 82 100 86 90C90 80 88 64 74 57Z" fill={GOLD} op={0.4} />
        <path d="M34 72Q60 80 86 72" {...thin} />
        <path d="M60 78V90M54 84H66" {...thin} />
        <path d={circ(46, 86, 1.5)} fill={L} />
        <path d={circ(74, 86, 1.5)} fill={L} />
        {[[24, 108, 6], [38, 111, 5], [86, 109, 6], [100, 106, 5]].map(([x, y, r]) => (
          <g key={x}>
            <Shape d={circ(x!, y!, r!)} fill={GOLD} op={0.6} w={1.5} />
            <path d={`M${x! - 2} ${y! - 2}h4v4h-4z`} {...hair} />
          </g>
        ))}
      </>
    ),
    glyph: () => (
      <>
        <path d="M8.5 8h7M12 8V5.5M12 5.5c-1.5-2-3.5-2.5-5-2M12 5.5c1.5-2 3.5-2.5 5-2" />
        <path d="M9 8c-3 1.8-4 4-4 7 0 3.4 2.6 6 7 6s7-2.6 7-6c0-3-1-5.2-4-7" />
        <path d="M6 14h12" strokeWidth="1.1" />
      </>
    ),
  },
  holi: {
    art: ({ accent }) => {
      const cols = [VERM, SAFFRON, TEAL, PLUM, BLUE];
      return (
        <>
          <path d={circ(72, 40, 19)} {...fillOnly(VERM, 0.22)} />
          <path d={circ(88, 52, 15)} {...fillOnly(SAFFRON, 0.26)} />
          <path d={circ(62, 56, 17)} {...fillOnly(TEAL, 0.2)} />
          <path d={circ(82, 30, 12)} {...fillOnly(PLUM, 0.2)} />
          <path d={circ(98, 36, 9)} {...fillOnly(BLUE, 0.22)} />
          {Array.from({ length: 14 }, (_, i) => {
            const [x, y] = pt(76, 44, 30 + (i % 3) * 5, i * 25.7 + 8);
            return <circle key={i} cx={x} cy={y} r={1.3 + (i % 3) * 0.5} fill={cols[i % 5]} fillOpacity="0.8" />;
          })}
          <g transform="translate(12 84) rotate(-32)">
            <path d="M-14 0H0" {...ln} />
            <Shape d="M-20 -5H-14V5H-20Z" fill={accent} op={0.4} w={1.5} />
            <Shape d="M0 -5.5H44V5.5H0Z" fill={accent} op={0.3} />
            <Shape d="M44 -3.5L56 -2.2V2.2L44 3.5Z" fill={GOLD} op={0.5} w={1.5} />
            <path d="M10 -5.5V5.5M34 -5.5V5.5" {...thin} />
          </g>
          <path d="M62 51Q65 47 69 45M66 53Q70 48 74 47" fill="none" stroke={accent} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="0.5 4" />
          {[[34, VERM], [62, SAFFRON], [90, BLUE]].map(([x, c]) => (
            <g key={x as number}>
              <Shape d={ell(x as number, 104, 17, 5)} fill={FILL} w={1.5} />
              <path d={`M${(x as number) - 13} 104Q${(x as number) - 10} 88 ${x} 83Q${(x as number) + 10} 88 ${(x as number) + 13} 104Z`} fill={c as string} fillOpacity="0.62" stroke={L} strokeWidth="1.5" strokeLinejoin="round" />
            </g>
          ))}
        </>
      );
    },
    glyph: () => (
      <>
        <path d="M3 21h18M5 21c.8-5 3.4-8 7-8s6.2 3 7 8" />
        <circle cx="7" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="12" cy="3.8" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="17" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="9.5" cy="9.5" r="1.1" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="9.5" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  navratri: {
    art: ({ accent }) => (
      <>
        {Array.from({ length: 9 }, (_, i) => {
          const [x, y] = pt(60, 62, 48, 205 + i * 16.25);
          return <path key={i} d={`M${x} ${y + 3}C${x - 3} ${y - 1} ${x - 1.5} ${y - 4} ${x} ${y - 7}C${x + 1.5} ${y - 4} ${x + 3} ${y - 1} ${x} ${y + 3}Z`} {...solid(i === 4 ? accent : GOLD, 0.8)} strokeWidth={1} />;
        })}
        <path d="M22 104L98 38" {...ln} strokeWidth={5.5} stroke={GOLD} strokeOpacity="0.85" />
        <path d="M22 104L98 38" fill="none" stroke={accent} strokeWidth="5.5" strokeLinecap="butt" strokeDasharray="3 9" />
        <path d="M98 104L22 38" {...ln} strokeWidth={5.5} stroke={GOLD} strokeOpacity="0.85" />
        <path d="M98 104L22 38" fill="none" stroke={ACC2} strokeWidth="5.5" strokeLinecap="butt" strokeDasharray="3 9" />
        <Shape d="M46 70C34 76 34 96 42 102C48 106 72 106 78 102C86 96 86 76 74 70Z" fill={accent} op={0.28} />
        <path d="M34 86Q60 94 86 86" {...thin} />
        {[44, 52, 60, 68, 76].map((x) => <circle key={x} cx={x} cy={79} r={1.2} fill={L} />)}
        {[46, 60, 74].map((x) => <circle key={x} cx={x} cy={96} r={1.2} fill={L} />)}
        <Shape d="M44 70H76V76H44Z" fill={GOLD} op={0.5} />
        <path d="M60 70V62" {...ln} />
        <path d="M60 62C54 56 57 50 60 44C63 50 66 56 60 62Z" {...solid(accent, 0.95)} strokeWidth={1.3} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M5 20L19 6M19 20L5 6" />
        <circle cx="4.6" cy="20.4" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="19.4" cy="20.4" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="4.6" cy="5.6" r="1.2" fill="currentColor" stroke="none" />
        <circle cx="19.4" cy="5.6" r="1.2" fill="currentColor" stroke="none" />
        <path d="M12 12c-1.4-1.4-1.6-3 0-5 1.6 2 1.4 3.6 0 5z" fill="currentColor" stroke="none" />
      </>
    ),
  },
  'durga-puja': {
    art: ({ accent }) => (
      <>
        <path d="M28 98Q18 86 28 76T28 56M92 98Q102 86 92 76T92 56" {...thin} stroke={accent} strokeOpacity="0.7" />
        <path d="M34 98Q26 90 34 82T34 66M86 98Q94 90 86 82T86 66" {...thin} stroke={accent} strokeOpacity="0.45" />
        <Lotus x={60} y={106} s={1.12} color={accent} />
        <Trident x={60} y={52} h={70} s={1.05} color={accent} />
        <Shape d={circ(60, 84, 5)} fill={GOLD} op={0.7} w={1.5} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 21V6M6 3v6a6 6 0 0 0 12 0V3" />
        <path d="M12 2l1.8 3.4h-3.6z" fill="currentColor" stroke="none" />
        <path d="M6 3l-1.2 2.2h2.4zM18 3l-1.2 2.2h2.4z" fill="currentColor" stroke="none" />
        <path d="M8 21h8" />
      </>
    ),
  },
  dussehra: {
    art: ({ accent }) => (
      <>
        {Array.from({ length: 10 }, (_, i) => {
          const a = -150 + i * 33;
          const [x, y] = pt(82, 60, 33, a);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${a + 90})`}>
              <path d="M-5 4L-5.5 -3L-2.5 0L0 -5L2.5 0L5.5 -3L5 4Z" {...solid(i % 2 ? GOLD : accent, 0.5)} strokeWidth={1.3} />
            </g>
          );
        })}
        <path d="M36 14Q12 60 36 106" {...ln} strokeWidth={2.6} />
        <path d="M36 14L36 106" {...thin} />
        <path d="M28 60H98" {...ln} />
        <path d="M98 60L88 54M98 60L88 66" {...ln} />
        <path d="M98 60L92 56V64Z" fill={L} stroke="none" />
        <path d="M30 60L22 55M33 60L25 55M30 60L22 65M33 60L25 65" {...thin} stroke={accent} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M7 3q-5 9 0 18M7 3v18" />
        <path d="M3 12h17M16.5 8.5L20 12l-3.5 3.5" />
      </>
    ),
  },
  'ganesh-chaturthi': {
    art: ({ accent }) => (
      <>
        <path d="M18 72C26 66 34 66 40 72M80 72C86 66 94 66 102 72" {...thin} stroke={GREEN} />
        <path d="M22 94C18 84 20 72 28 64M98 94C102 84 100 72 92 64" {...thin} stroke={GREEN} strokeOpacity="0.7" />
        <Sparkle x={26} y={30} r={5} />
        <Sparkle x={96} y={26} r={4} fill={accent} />
        <Lotus x={60} y={106} s={1.25} color={accent} />
        <Modak x={60} y={62} s={1.35} color={GOLD} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 3c-2 3-7 6-7 11 0 4 3 6.5 7 6.5s7-2.5 7-6.5c0-5-5-8-7-11z" />
        <path d="M12 6q-2 7-3.5 13.5M12 6q2 7 3.5 13.5M12 6v14" strokeWidth="1.1" />
      </>
    ),
  },
  'raksha-bandhan': {
    art: ({ accent }) => (
      <>
        <path d={ell(60, 84, 42, 16)} fill="none" stroke={accent} strokeWidth="3.4" />
        <path d={ell(60, 84, 42, 16)} fill="none" stroke={GOLD} strokeWidth="1.4" strokeDasharray="2 3.2" />
        <path d={ell(60, 84, 35, 11.5)} {...thin} />
        <path d="M52 98Q49 106 47 112M68 98Q71 106 73 112" {...ln} stroke={accent} strokeWidth={2.2} />
        <path d={circ(47, 113, 2.4)} fill={GOLD} stroke={L} strokeWidth="1.2" />
        <path d={circ(73, 113, 2.4)} fill={GOLD} stroke={L} strokeWidth="1.2" />
        <g transform="translate(60 48)">
          {Array.from({ length: 8 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 45})`}>
              <Shape d="M0 -10C-5 -15 -4 -21 0 -26C4 -21 5 -15 0 -10Z" fill={i % 2 ? GOLD : accent} op={0.5} w={1.5} />
            </g>
          ))}
          <Shape d={circ(0, 0, 11)} fill={accent} op={0.35} />
          <path d={circ(0, 0, 5)} fill={GOLD} stroke={L} strokeWidth="1.4" />
        </g>
      </>
    ),
    glyph: () => (
      <>
        <path d="M3 15c1 4 5 6 9 6s8-2 9-6" />
        <path d="M3 15c0-3 4-5 9-5s9 2 9 5" strokeWidth="1.1" />
        <circle cx="12" cy="8" r="3.6" />
        <circle cx="12" cy="8" r="1.1" fill="currentColor" stroke="none" />
      </>
    ),
  },
  janmashtami: {
    art: ({ accent }) => (
      <>
        <g transform="translate(60 60) rotate(-35)">
          <Shape d="M-54 -3.6H54V3.6H-54Z" fill={GOLD} op={0.4} />
          {[-14, -6, 2, 10, 18, 26].map((x) => <circle key={x} cx={x} cy={0} r={1.4} fill={L} />)}
          <path d="M-46 -3.6V3.6M46 -3.6V3.6" {...thin} />
          <path d="M-54 0Q-62 4 -64 12" {...ln} stroke={accent} strokeWidth={2} />
        </g>
        <Shape d="M60 18C41 26 39 60 60 92C81 60 79 26 60 18Z" fill={ACC2} op={0.12} w={1.5} />
        {[70, 77, 84].map((y, i) => {
          const hw = 16 - i * 4.5;
          return <path key={y} d={`M60 ${y}L${60 - hw} ${y - 7}M60 ${y}L${60 + hw} ${y - 7}`} {...hair} />;
        })}
        <path d="M60 112C62 98 58 82 60 66" {...ln} />
        <path d={ell(60, 46, 13, 17)} {...solid(ACC2, 0.45)} />
        <path d={ell(60, 46, 8.5, 11.5)} {...solid(GOLD, 0.7)} strokeWidth={1.3} />
        <path d={ell(60, 46, 4.4, 6)} {...solid(accent, 0.9)} strokeWidth={1.2} />
        <Shape d="M82 86H98Q106 92 104 100Q100 109 92 109Q84 109 80 100Q78 92 82 86Z" fill={accent} op={0.3} />
        <path d={ell(90, 86, 8.5, 2.4)} {...thin} />
        <path d="M84 89Q82 96 86 97" {...thin} stroke={GOLD} />
      </>
    ),
    glyph: () => (
      <>
        <ellipse cx="12" cy="9" rx="5" ry="6.5" />
        <ellipse cx="12" cy="9" rx="2.2" ry="3.2" fill="currentColor" stroke="none" />
        <path d="M12 15.5C12 18 10.8 20 8.5 22" />
        <path d="M9 17.5l-3-1M10.5 19l-3.5.2" strokeWidth="1.1" />
      </>
    ),
  },
  'ram-navami': {
    art: ({ accent }) => (
      <>
        <path d={circ(60, 32, 17)} {...solid(GOLD, 0.35)} />
        <path d={rays(60, 32, 21, 28, 16)} {...ln} stroke={GOLD} strokeWidth={2} />
        <path d="M20 84Q60 46 100 84" {...ln} strokeWidth={2.6} />
        <path d="M20 84L60 104L100 84" {...thin} />
        <path d="M60 104V8" {...ln} />
        <path d="M60 6L54 18H66Z" fill={accent} stroke={L} strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M60 104L55 112M60 104L65 112M60 98L55 106M60 98L65 106" {...thin} stroke={accent} />
        <Shape d="M55 62H65V72H55Z" fill={accent} op={0.3} w={1.4} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M4 15Q12 6 20 15M4 15l8 6 8-6" />
        <path d="M12 21V2M9 5l3-3 3 3" />
      </>
    ),
  },
  'hanuman-jayanti': {
    art: ({ accent }) => (
      <>
        <path d={circ(60, 40, 31)} {...thin} stroke={accent} strokeOpacity="0.55" />
        <Lotus x={60} y={108} s={1.35} color={accent} />
        <path d="M60 64V104" {...ln} strokeWidth={4} stroke={GOLD} />
        <path d="M60 64V104" {...ln} strokeWidth={1} />
        <Shape d="M50 64H70L66 70H54Z" fill={GOLD} op={0.55} />
        <Shape d={circ(60, 40, 22)} fill={accent} op={0.3} />
        <path d="M38.5 36Q60 42 81.5 36M38.5 46Q60 52 81.5 46" {...thin} />
        {Array.from({ length: 8 }, (_, i) => {
          const [x, y] = pt(60, 40, 22, i * 45 + 22);
          return <path key={i} d={circ(x, y, 1.8)} fill={GOLD} stroke={L} strokeWidth="0.9" />;
        })}
        <path d="M60 18V10" {...ln} strokeWidth={3} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="7" r="5" />
        <path d="M7.5 5.8Q12 8 16.5 5.8M7.5 9Q12 11 16.5 9" strokeWidth="1.1" />
        <path d="M12 12v10M9 14h6" />
      </>
    ),
  },
  'maha-shivaratri': {
    art: ({ accent }) => (
      <>
        <g transform="translate(14 10) scale(1.5)">
          <path d={MOON24} {...solid(GOLD, 0.5)} strokeWidth={1.2} />
        </g>
        <Sparkle x={34} y={52} r={3} />
        <Trident x={60} y={44} h={76} s={0.95} color={accent} />
        <g transform="translate(60 74)">
          <Shape d="M-14 -9H14L5 0L14 9H-14L-5 0Z" fill={GOLD} op={0.5} w={1.7} />
          <path d="M-14 -9Q-26 -2 -21 8M14 -9Q26 -2 21 8" {...thin} />
          <path d={circ(-21, 8, 2.4)} fill={accent} stroke={L} strokeWidth="1.1" />
          <path d={circ(21, 8, 2.4)} fill={accent} stroke={L} strokeWidth="1.1" />
        </g>
        <g transform="translate(60 104)">
          <Shape d="M0 0C-3 -8 -13 -10 -17 -4C-12 2 -5 3 0 0Z" fill={GREEN} op={0.45} w={1.6} />
          <Shape d="M0 0C3 -8 13 -10 17 -4C12 2 5 3 0 0Z" fill={GREEN} op={0.45} w={1.6} />
          <Shape d="M0 0C-5 -6 -5 -14 0 -20C5 -14 5 -6 0 0Z" fill={GREEN} op={0.55} w={1.6} />
        </g>
      </>
    ),
    glyph: () => (
      <>
        <path d="M5 8c4.5 2.2 9.5 2.2 14 0M5 13c4.5 2.2 9.5 2.2 14 0M5 18c4.5 2.2 9.5 2.2 14 0" />
        <circle cx="12" cy="4" r="1.5" fill="currentColor" stroke="none" />
      </>
    ),
  },
};
void L; void PLUM; void star; void FILL; void ACC; void PAPER; void SAFFRON; void rays; void fillOnly; void hair; void BLUE; void VERM; void TEAL;
