import { ACC, FILL, LINE } from './common';
import { Ribbon, type RibbonPiece } from './Ribbon';

type P = [number, number];
type Cubic = [P, P, P, P];

const TAIL: Cubic = [[35, 47], [55, 53], [59, 26], [45, 19]];

const at = (t: number, [a, b, c, d]: Cubic): P => {
  const u = 1 - t;
  return [0, 1].map((k) => u * u * u * a[k]! + 3 * u * u * t * b[k]! + 3 * u * t * t * c[k]! + t * t * t * d[k]!) as P;
};

const lerp = (p: P, q: P, t: number): P => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];

function sub(c: Cubic, t0: number, t1: number): string {
  const split = (cc: Cubic, t: number): [Cubic, Cubic] => {
    const [a, b, cx, d] = cc;
    const ab = lerp(a, b, t), bc = lerp(b, cx, t), cd = lerp(cx, d, t);
    const abc = lerp(ab, bc, t), bcd = lerp(bc, cd, t);
    const m = lerp(abc, bcd, t);
    return [[a, ab, abc, m], [m, bcd, cd, d]];
  };
  const right = t0 > 0 ? split(c, t0)[1] : c;
  const part = t1 < 1 ? split(right, (t1 - t0) / (1 - t0))[0] : right;
  const f = (p: P) => `${p[0].toFixed(2)} ${p[1].toFixed(2)}`;
  return `M${f(part[0])} C${f(part[1])} ${f(part[2])} ${f(part[3])}`;
}

const PIECES: RibbonPiece[] = [
  [sub(TAIL, 0, 0.4), 9],
  [sub(TAIL, 0.4, 0.72), 7],
  [sub(TAIL, 0.72, 0.98), 5],
];

const TICKS = [0.12, 0.26, 0.4, 0.54, 0.68, 0.82].map((t, i) => {
  const [x, y] = at(t, TAIL);
  const [x2, y2] = at(Math.min(t + 0.02, 1), TAIL);
  const [x1, y1] = at(Math.max(t - 0.02, 0), TAIL);
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
  const h = (9 - i * 0.7) / 2;
  return `M${(x - nx * h).toFixed(2)} ${(y - ny * h).toFixed(2)} L${(x + nx * h).toFixed(2)} ${(y + ny * h).toFixed(2)}`;
});

export function Vrischika() {
  return (
    <g>
      <path d="M12 44 C12 38 20 36 28 38 C34 40 38 44 36 49 C32 53 20 52 14 49 C12 47 12 46 12 44 Z" fill={FILL} />
      <path d="M18 40 L19 51 M24 38.5 L25 52 M30 39.5 L31 51" opacity="0.5" />
      <Ribbon pieces={PIECES} />
      <path d={TICKS.join(' ')} strokeWidth="1" opacity="0.6" />
      <path d="M45 20 C41 17 37 18 36 22 C38.5 21 40.5 23 41.5 26" stroke={ACC} strokeWidth="1.8" fill={ACC} fillOpacity="0.3" />
      <path d="M14 41 C11 40 8 37 9 33 M14 41 C12 37 14 34 18 33" />
      <path d="M9 33 C6 30 6 25 9.5 23 C11 26.5 13.5 27.5 14.5 29 C12 29 10.5 30.5 9 33 Z" stroke={ACC} fill={FILL} />
      <path d="M18 33 C16.5 29 19 25 22.5 25 C22.5 28 24 29.5 25 31 C22.5 30.5 20 31.5 18 33 Z" stroke={ACC} fill={FILL} />
      <circle cx="14.5" cy="42" r="1.1" fill={LINE} stroke="none" />
      <path d="M20 52 L17 59 M26 52.5 L25 60 M32 52 L34 59" />
      <path d="M16 51 L10 56" />
    </g>
  );
}

