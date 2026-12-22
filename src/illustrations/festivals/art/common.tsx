import type { ReactNode } from 'react';

export interface DrawCtx {
  uid: string;
  accent: string;
}
export type Draw = (c: DrawCtx) => ReactNode;
export interface ArtDef {
  art: Draw;
  glyph: Draw;
}

export const L = 'var(--ill-line, #1C2238)';
export const FILL = 'var(--ill-fill, rgba(143,106,39,0.14))';
export const ACC = 'var(--ill-accent, #A92D1D)';
export const ACC2 = 'var(--ill-accent-2, #27356D)';
export const GOLD = 'var(--ill-gold, #B8914A)';
export const PAPER = 'var(--bg-primary, #F5EFE3)';
export const SAFFRON = 'var(--k-saffron, #B9631A)';
export const GREEN = 'var(--k-green, #2F6B3F)';
export const TEAL = 'var(--k-teal, #1C6B6C)';
export const VERM = 'var(--k-vermilion, #A92D1D)';
export const PLUM = 'var(--k-plum, #6A2F6B)';
export const BLUE = 'var(--k-blue, #36579B)';
export const INK = 'var(--k-ink, #1C2238)';

export const ln = {
  fill: 'none',
  stroke: L,
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;
export const thin = { ...ln, strokeWidth: 1.1 } as const;
export const hair = { ...ln, strokeWidth: 0.7 } as const;
export const fillOnly = (fill: string, op = 1) => ({ fill, fillOpacity: op, stroke: 'none' }) as const;
export const solid = (fill: string, op = 1) => ({ ...ln, fill, fillOpacity: op }) as const;
export const GF = { fill: 'currentColor', stroke: 'none' } as const;

const f = (n: number) => +n.toFixed(2);
export const pt = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  f(cx + r * Math.cos((deg * Math.PI) / 180)),
  f(cy + r * Math.sin((deg * Math.PI) / 180)),
];

export function rays(cx: number, cy: number, r1: number, r2: number, n: number, off = 0): string {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = off + (i * 360) / n;
    const [x1, y1] = pt(cx, cy, r1, a);
    const [x2, y2] = pt(cx, cy, r2, a);
    d += `M${x1} ${y1}L${x2} ${y2}`;
  }
  return d;
}

export function star(cx: number, cy: number, R: number, r: number, n: number, rot = -90): string {
  let d = '';
  for (let i = 0; i < n * 2; i++) {
    const [x, y] = pt(cx, cy, i % 2 === 0 ? R : r, rot + (i * 180) / n);
    d += `${i === 0 ? 'M' : 'L'}${x} ${y}`;
  }
  return d + 'Z';
}

export const circ = (cx: number, cy: number, r: number) =>
  `M${f(cx - r)} ${cy}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;
export const ell = (cx: number, cy: number, rx: number, ry: number) =>
  `M${f(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${f(2 * rx)} 0a${rx} ${ry} 0 1 0 ${f(-2 * rx)} 0Z`;

export const MOON24 = 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z';

export function Shape({
  d,
  fill = FILL,
  op = 1,
  w = 1.8,
  stroke = L,
}: {
  d: string;
  fill?: string;
  op?: number;
  w?: number;
  stroke?: string;
}) {
  return (
    <>
      <path d={d} fill={PAPER} stroke="none" />
      <path
        d={d}
        fill={fill}
        fillOpacity={op}
        stroke={stroke}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  );
}

export function Sparkle({ x, y, r, fill = GOLD }: { x: number; y: number; r: number; fill?: string }) {
  return <path d={star(x, y, r, r * 0.26, 4)} fill={fill} stroke="none" />;
}

export function Lotus({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) {
  const petal = 'M0 0C-8 -10 -7 -22 0 -30C7 -22 8 -10 0 0Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-58, 58, -29, 29, 0].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <Shape d={petal} fill={color} op={a === 0 ? 0.4 : 0.26} w={1.8 / s} />
        </g>
      ))}
    </g>
  );
}

export function Trident({
  x,
  y,
  h,
  s = 1,
  color,
}: {
  x: number;
  y: number;
  h: number;
  s?: number;
  color: string;
}) {
  const w = 1.8 / s;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M0 -18V${h}`} {...ln} strokeWidth={w} />
      <path d="M-16 -32V-14Q-16 2 0 2Q16 2 16 -14V-32" {...ln} strokeWidth={w} />
      <Shape d="M0 -42L5.5 -26L0 -18L-5.5 -26Z" fill={color} op={0.55} w={w} />
      <Shape d="M-16 -42L-11 -32L-16 -26L-21 -32Z" fill={color} op={0.55} w={w} />
      <Shape d="M16 -42L21 -32L16 -26L11 -32Z" fill={color} op={0.55} w={w} />
      <path d="M-5 -10H5M-4 -6H4" {...ln} strokeWidth={w * 0.7} />
    </g>
  );
}

export function Modak({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) {
  const w = 1.8 / s;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shape
        d="M0 -26C-6 -18 -22 -10 -22 8C-22 22 -10 26 0 26C10 26 22 22 22 8C22 -10 6 -18 0 -26Z"
        fill={color}
        op={0.3}
        w={w}
      />
      <path d="M0 -20Q-7 4 -11 23M0 -20V26M0 -20Q7 4 11 23" {...thin} strokeWidth={w * 0.6} />
      <path d={circ(0, -27, 2.6)} fill={color} stroke={L} strokeWidth={w * 0.7} />
    </g>
  );
}

export function Chakra({
  cx,
  cy,
  r,
  color = ACC2,
  n = 24,
  w = 1.1,
}: {
  cx: number;
  cy: number;
  r: number;
  color?: string;
  n?: number;
  w?: number;
}) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={w * 1.4} />
      <circle cx={cx} cy={cy} r={r * 0.2} fill={color} />
      <path d={rays(cx, cy, r * 0.2, r, n)} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" />
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = pt(cx, cy, r * 0.86, ((i + 0.5) * 360) / n);
        return <circle key={i} cx={x} cy={y} r={r * 0.05} fill={color} />;
      })}
    </g>
  );
}
