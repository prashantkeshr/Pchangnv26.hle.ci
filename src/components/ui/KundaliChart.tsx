import type { Kundali } from '@/engine/kundali';
import { RASHI_EN, RASHI_HI } from '@/engine/names';

/* North Indian: house 1 top-centre, houses run anticlockwise; numbers are rashi numbers. */
const NORTH: [number, number, number, number][] = [
  // house: [textX, textY, numberX, numberY]  (400×400)
  [200, 92, 200, 184], [100, 44, 100, 84], [46, 100, 84, 104], [100, 200, 184, 204],
  [46, 300, 84, 304], [100, 362, 100, 322], [200, 308, 200, 224], [300, 362, 300, 322],
  [354, 300, 316, 304], [300, 200, 216, 204], [354, 100, 316, 104], [300, 44, 300, 84],
];
/* South Indian: fixed signs; cell [col,row] for rashi 0..11 */
const SOUTH: [number, number][] = [[1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3], [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0]];

const chunk = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

export function KundaliChart({ k, style, hi = false }: { k: Kundali; style: 'north' | 'south'; hi?: boolean }) {
  const label = (g: Kundali['grahas'][number]) => `${hi ? g.hi.slice(0, 2) : g.abbr}${g.retro && g.key !== 'Rahu' && g.key !== 'Ketu' ? '℞' : ''} ${Math.floor(g.deg)}°`;
  const line = { stroke: 'var(--ill-line, #1C2238)', strokeWidth: 1.4, fill: 'none' };
  const txt = { fill: 'var(--text-primary, #1C2238)', fontSize: 13, textAnchor: 'middle' as const, fontFamily: 'var(--font-sans)' };
  const num = { ...txt, fill: 'var(--c-vermilion, #A92D1D)', fontSize: 12, fontWeight: 700 };

  if (style === 'north') {
    return (
      <svg viewBox="-2 -2 404 404" role="img" aria-label="North Indian birth chart" style={{ width: '100%', maxWidth: 440 }}>
        <path d="M0 0H400V400H0Z M0 0 400 400 M400 0 0 400 M200 0 400 200 200 400 0 200Z" style={line} />
        {NORTH.map(([x, y, nx, ny], h) => {
          const rashi = (k.lagna.rashi + h) % 12;
          const gs = chunk(k.grahas.filter((g) => g.house === h + 1), h % 3 === 0 ? 2 : 1);
          return (
            <g key={h}>
              <text x={nx} y={ny} style={num}>{rashi + 1}</text>
              {h === 0 && <text x={200} y={40} style={{ ...num, fontSize: 11 }}>{hi ? 'लग्न' : 'Lagna'} {Math.floor(k.lagna.deg)}°</text>}
              {gs.map((row, i) => (
                <text key={i} x={x} y={y - (gs.length - 1) * 7 + i * 14} style={txt}>{row.map(label).join('  ')}</text>
              ))}
            </g>
          );
        })}
      </svg>
    );
  }
  return (
    <svg viewBox="-2 -2 404 404" role="img" aria-label="South Indian birth chart" style={{ width: '100%', maxWidth: 440 }}>
      {SOUTH.map(([c, r], rashi) => {
        const x = c * 100, y = r * 100;
        const gs = chunk(k.grahas.filter((g) => g.rashi === rashi), 2);
        return (
          <g key={rashi}>
            <rect x={x} y={y} width={100} height={100} style={line} />
            {k.lagna.rashi === rashi && <path d={`M${x} ${y + 22} L${x + 22} ${y}`} style={{ ...line, stroke: 'var(--c-vermilion, #A92D1D)', strokeWidth: 2 }} />}
            <text x={x + 50} y={y + 92} style={{ ...txt, fontSize: 10, opacity: 0.65 }}>{hi ? RASHI_HI[rashi] : RASHI_EN[rashi]}</text>
            {gs.map((row, i) => (
              <text key={i} x={x + 50} y={y + 38 + i * 15} style={{ ...txt, fontSize: 11 }}>{row.map(label).join(' ')}</text>
            ))}
          </g>
        );
      })}
      <text x={200} y={196} style={{ ...txt, fontSize: 16, fontWeight: 700 }}>{hi ? 'राशि कुंडली' : 'Rashi (D1)'}</text>
      <text x={200} y={216} style={{ ...txt, fontSize: 12 }}>{hi ? 'लग्न' : 'Lagna'}: {hi ? RASHI_HI[k.lagna.rashi] : RASHI_EN[k.lagna.rashi]} {k.lagna.deg.toFixed(1)}°</text>
    </svg>
  );
}
