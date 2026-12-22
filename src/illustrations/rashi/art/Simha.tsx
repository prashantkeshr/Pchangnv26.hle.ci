import { ACC, FILL, LINE } from './common';

function mane(): string {
  const n = 14;
  const step = (Math.PI * 2) / n;
  const pt = (a: number, r: number) => `${(32 + Math.cos(a) * r).toFixed(2)} ${(32 + Math.sin(a) * r).toFixed(2)}`;
  let d = `M${pt(-Math.PI / 2, 21)}`;
  for (let i = 0; i < n; i++) {
    const a0 = -Math.PI / 2 + i * step;
    d += ` Q${pt(a0 + step * 0.35, 33)} ${pt(a0 + step, 21)}`;
  }
  return d + ' Z';
}

export function Simha() {
  return (
    <g>
      <path d={mane()} fill={FILL} />
      <path d="M32 18 C24 18 20 24 20 32 C20 41 26 47 32 49 C38 47 44 41 44 32 C44 24 40 18 32 18 Z" fill={FILL} />
      <path d="M21 22 C19 18 22 15 26 17 M43 22 C45 18 42 15 38 17" />
      <path d="M25 29 C27 27 29 28 30 30 M39 29 C37 27 35 28 34 30" />
      <circle cx="27.5" cy="31" r="1.2" fill={LINE} stroke="none" />
      <circle cx="36.5" cy="31" r="1.2" fill={LINE} stroke="none" />
      <path d="M32 29 V36" />
      <path d="M28.5 36 H35.5 L32 40.5 Z" stroke={ACC} fill={ACC} fillOpacity="0.35" />
      <path d="M32 40.5 V43 M32 43 C29 46 26 45 25 43 M32 43 C35 46 38 45 39 43" />
    </g>
  );
}



