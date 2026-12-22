import { ayanamsa, moonTrop, solveAngle, sunTrop, wrap360 } from './astro.ts';

export type ElementKind = 'tithi' | 'karana' | 'nakshatra' | 'pada' | 'yoga' | 'moonRashi';

const DAY = 86400000;
const W27 = 360 / 27;

interface Def {
  width: number;
  count: number;
  rate: number; // mean deg/ms
  angle: (ms: number) => number;
}

const DEFS: Record<ElementKind, Def> = {
  tithi: { width: 12, count: 30, rate: 12.1907 / DAY, angle: (t) => wrap360(moonTrop(t) - sunTrop(t)) },
  karana: { width: 6, count: 60, rate: 12.1907 / DAY, angle: (t) => wrap360(moonTrop(t) - sunTrop(t)) },
  nakshatra: { width: W27, count: 27, rate: 13.1764 / DAY, angle: (t) => wrap360(moonTrop(t) - ayanamsa(t)) },
  pada: { width: W27 / 4, count: 108, rate: 13.1764 / DAY, angle: (t) => wrap360(moonTrop(t) - ayanamsa(t)) },
  yoga: { width: W27, count: 27, rate: 14.1619 / DAY, angle: (t) => wrap360(sunTrop(t) + moonTrop(t) - 2 * ayanamsa(t)) },
  moonRashi: { width: 30, count: 12, rate: 13.1764 / DAY, angle: (t) => wrap360(moonTrop(t) - ayanamsa(t)) },
};

export interface RawSpan {
  /** 0-based index within a full cycle (tithi 0..29, nakshatra 0..26, …). */
  index: number;
  startMs: number;
  endMs: number;
}

export function elementIndexAt(kind: ElementKind, ms: number): number {
  const d = DEFS[kind];
  return Math.floor(d.angle(ms) / d.width) % d.count;
}

export function elementAngleAt(kind: ElementKind, ms: number): number {
  return DEFS[kind].angle(ms);
}

/** All spans of `kind` overlapping [fromMs, toMs]; first/last span are NOT clipped. */
export function elementSpans(kind: ElementKind, fromMs: number, toMs: number): RawSpan[] {
  const d = DEFS[kind];
  const a0 = d.angle(fromMs);
  let idx = Math.floor(a0 / d.width);
  const start0 = solveAngle(d.angle, (idx * d.width) % 360, fromMs - (a0 - idx * d.width) / d.rate, d.rate);
  let end = solveAngle(d.angle, ((idx + 1) * d.width) % 360, fromMs + ((idx + 1) * d.width - a0) / d.rate, d.rate);
  const out: RawSpan[] = [{ index: idx % d.count, startMs: start0, endMs: end }];
  while (end < toMs) {
    idx += 1;
    const start = end;
    end = solveAngle(d.angle, ((idx + 1) * d.width) % 360, start + d.width / d.rate, d.rate);
    out.push({ index: idx % d.count, startMs: start, endMs: end });
  }
  return out;
}
