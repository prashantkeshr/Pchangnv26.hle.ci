import type { IllustrationProps } from '@/illustrations/types';
import { Svg, LINE, GOLD, fmt, rad } from './common';

/** Small radiant glyph: meteors appear to diverge from a single point of the sky. */
export function MeteorRadiant({ size = 48, className, title }: IllustrationProps) {
  const c = 24;
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48" className={className} title={title}>
      <g stroke={LINE} strokeLinecap="round" fill="none">
        {Array.from({ length: 12 }, (_, i) => {
          const a = rad(i * 30 + 15);
          const long = i % 2 === 0;
          const r1 = 5;
          const r2 = long ? 21 : 14;
          return <line key={i} x1={fmt(c + Math.cos(a) * r1)} y1={fmt(c + Math.sin(a) * r1)} x2={fmt(c + Math.cos(a) * r2)} y2={fmt(c + Math.sin(a) * r2)} strokeWidth={long ? 1.3 : 0.9} opacity={long ? 0.9 : 0.55} />;
        })}
      </g>
      <circle cx={c} cy={c} r={2.6} fill={GOLD} stroke={LINE} strokeWidth={0.8} />
    </Svg>
  );
}

export interface MeteorShower {
  name: string;
  peakMonth: number;
  peakDayStart: number;
  peakDayEnd: number;
  /** Typical peak zenithal hourly rate; null when highly variable. */
  zhr: number | null;
}

export const METEOR_SHOWERS: MeteorShower[] = [
  { name: 'Quadrantids', peakMonth: 1, peakDayStart: 3, peakDayEnd: 4, zhr: 110 },
  { name: 'Lyrids', peakMonth: 4, peakDayStart: 22, peakDayEnd: 23, zhr: 18 },
  { name: 'Eta Aquariids', peakMonth: 5, peakDayStart: 5, peakDayEnd: 6, zhr: 50 },
  { name: 'Southern Delta Aquariids', peakMonth: 7, peakDayStart: 30, peakDayEnd: 30, zhr: 25 },
  { name: 'Perseids', peakMonth: 8, peakDayStart: 12, peakDayEnd: 13, zhr: 100 },
  { name: 'Draconids', peakMonth: 10, peakDayStart: 8, peakDayEnd: 8, zhr: null },
  { name: 'Orionids', peakMonth: 10, peakDayStart: 21, peakDayEnd: 22, zhr: 20 },
  { name: 'Taurids', peakMonth: 11, peakDayStart: 5, peakDayEnd: 12, zhr: 5 },
  { name: 'Leonids', peakMonth: 11, peakDayStart: 17, peakDayEnd: 18, zhr: 15 },
  { name: 'Geminids', peakMonth: 12, peakDayStart: 13, peakDayEnd: 14, zhr: 150 },
  { name: 'Ursids', peakMonth: 12, peakDayStart: 22, peakDayEnd: 23, zhr: 10 },
];
