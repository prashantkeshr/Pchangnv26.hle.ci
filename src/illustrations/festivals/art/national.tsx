import {
  Shape, Chakra, L, ln, thin, solid, ACC2, GOLD, PAPER, SAFFRON, GREEN, circ, rays, type ArtDef,
} from './common';

function Merlons({ x0, x1, y }: { x0: number; x1: number; y: number }) {
  const items = [];
  for (let x = x0; x < x1 - 2; x += 8) {
    items.push(<rect key={x} x={x} y={y - 5} width={5} height={5} {...solid(PAPER)} strokeWidth={1.4} />);
  }
  return <>{items}</>;
}

function Chhatri({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <path d={`M${x - 4} ${y}V${y - 8}M${x + 4} ${y}V${y - 8}`} {...ln} strokeWidth={1.5} />
      <Shape d={`M${x - 7} ${y - 8}a7 7 0 0 1 14 0Z`} fill={color} op={0.45} w={1.6} />
      <path d={`M${x} ${y - 15}V${y - 19}`} {...ln} strokeWidth={1.4} />
    </g>
  );
}

export const NATIONAL: Record<string, ArtDef> = {
  'republic-day': {
    art: ({ accent }) => (
      <>
        <Chakra cx={60} cy={24} r={14} color={ACC2} />
        <path d="M18 108H102" {...ln} stroke={accent} />
        <Shape d="M24 96H96V104H24Z" />
        <Shape d="M34 54H86V96H34Z" />
        <Shape d="M30 47H90V54H30Z" />
        <Shape d="M38 42H82V47H38Z" />
        <Shape d="M49 96V76a11 11 0 0 1 22 0V96Z" fill={accent} op={0.28} />
        <path d="M38 64H49M71 64H82M38 70H44M76 70H82" {...thin} />
        <path d="M44 42V54M76 42V54" {...thin} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="12" cy="4.2" r="2.6" />
        <path d="M12 1.6v5.2M9.4 4.2h5.2" strokeWidth="1.1" />
        <path d="M4 9h16M6 9v12M18 9v12M9 21v-5a3 3 0 0 1 6 0v5M3 21h18" />
      </>
    ),
  },
  'independence-day': {
    art: ({ accent }) => (
      <>
        <path d="M60 50V12" {...ln} />
        <rect x="60" y="12" width="28" height="6" fill={SAFFRON} stroke={L} strokeWidth="1.2" />
        <rect x="60" y="18" width="28" height="6" fill={PAPER} stroke={L} strokeWidth="1.2" />
        <rect x="60" y="24" width="28" height="6" fill={GREEN} stroke={L} strokeWidth="1.2" />
        <path d={circ(74, 21, 2.2)} fill="none" stroke={ACC2} strokeWidth="0.9" />
        <Shape d="M12 68H108V100H12Z" fill={accent} op={0.2} />
        <Merlons x0={12} x1={40} y={68} />
        <Merlons x0={84} x1={108} y={68} />
        <Shape d="M40 52H80V100H40Z" fill={accent} op={0.3} />
        <Merlons x0={40} x1={80} y={52} />
        <Chhatri x={46} y={52} color={accent} />
        <Chhatri x={74} y={52} color={accent} />
        <Shape d="M52 100V82a8 8 0 0 1 16 0V100Z" fill={L} op={0.78} />
        <path d="M14 108H106" {...ln} />
        <path d="M22 78H34M86 78H98M22 88H34M86 88H98" {...thin} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M12 7V1.5M12 1.5h4.5v2.5H12" />
        <path d="M2 21V13h20v8M7 13V9.5M17 13V9.5M7 9.5a1.5 1.5 0 0 1 3 0M14 9.5a1.5 1.5 0 0 1 3 0" />
        <path d="M9 21v-4.5a3 3 0 0 1 6 0V21M2 21h20" />
      </>
    ),
  },
  'gandhi-jayanti': {
    art: ({ accent }) => (
      <>
        <path d={circ(74, 26, 8)} {...thin} strokeWidth={1.5} />
        <path d={circ(96, 26, 8)} {...thin} strokeWidth={1.5} />
        <path d="M82 25Q85 22 88 25M66 26H61M104 26H109" {...thin} strokeWidth={1.5} />
        <path d="M14 98H106" {...ln} stroke={accent} />
        <path d="M44 66L30 98M44 66L58 98" {...ln} />
        <Shape d="M10 98H110V105H10Z" />
        <circle cx="44" cy="66" r="26" {...ln} />
        <circle cx="44" cy="66" r="22.5" {...thin} />
        <path d={rays(44, 66, 4, 22.5, 12)} {...thin} />
        <path d={circ(44, 66, 4.2)} {...solid(GOLD, 0.7)} />
        <path d="M88 98V72M64 75H92" {...ln} />
        <path d="M70 72.6L90 75L70 77.4Z" {...solid(accent, 0.5)} strokeWidth={1.2} />
        <path d="M66 56C80 55 87 64 88 73M68 72C76 72 83 74 88 76" {...thin} stroke={accent} />
        <path d="M92 98V80" {...thin} />
      </>
    ),
    glyph: () => (
      <>
        <circle cx="10" cy="11" r="6.5" />
        <path d="M10 4.5v13M3.5 11h13" strokeWidth="1.2" />
        <path d="M10 11l-5 10M10 11l5 10M3 21h18" />
        <path d="M20 8v13M20 12h-5" />
      </>
    ),
  },
  national: {
    art: ({ accent }) => (
      <>
        <path d="M32 112V14" {...ln} />
        <path d={circ(32, 12, 2.6)} {...solid(GOLD, 0.8)} strokeWidth={1.4} />
        <path d="M32 18C48 12 56 24 72 18S96 14 100 22V54C96 46 84 50 72 54S48 48 32 54Z" fill={PAPER} stroke="none" />
        <path d="M32 18C48 12 56 24 72 18S96 14 100 22V34H32Z" fill={SAFFRON} fillOpacity="0.85" stroke="none" />
        <path d="M32 34H100V46C96 38 84 42 72 46S48 40 32 46Z" fill={PAPER} stroke="none" />
        <path d="M32 46C48 40 56 52 72 46S96 42 100 50V54C96 46 84 50 72 54S48 48 32 54Z" fill={GREEN} fillOpacity="0.85" stroke="none" />
        <path d="M32 18C48 12 56 24 72 18S96 14 100 22V54C96 46 84 50 72 54S48 48 32 54Z" {...ln} strokeWidth={1.6} />
        <Chakra cx={66} cy={37} r={6} color={ACC2} w={0.7} />
        <Shape d="M22 112H42V106H22Z" fill={accent} op={0.3} />
      </>
    ),
    glyph: () => (
      <>
        <path d="M5 22V3" />
        <path d="M5 4c4-2 6 2 10 0s4-1 5 0v8c-1-1-1-1-5 0s-6-2-10 0" />
        <path d="M5 8c4-2 6 2 10 0" strokeWidth="1.2" />
      </>
    ),
  },
};
