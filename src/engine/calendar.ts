import { newMoonsBetween, solveAngle, sunSid, wrap360 } from './astro.ts';
import { MASA_EN } from './names.ts';

const DAY = 86400000;

export interface LunarMonth {
  startMs: number; // new moon
  endMs: number; // next new moon
  /** Amanta month index 0=Chaitra … 11=Phalguna. */
  masa: number;
  adhika: boolean;
}

const yearCache = new Map<number, LunarMonth[]>();

/** Lunar months (new moon → new moon) covering the whole of civil year `y` (UTC-ish, with margin). */
export function lunarMonthsAround(y: number): LunarMonth[] {
  const hit = yearCache.get(y);
  if (hit) return hit;
  const from = Date.UTC(y - 1, 9, 1);
  const to = Date.UTC(y + 1, 3, 30);
  const nm = newMoonsBetween(from, to);
  const out: LunarMonth[] = [];
  for (let i = 0; i + 1 < nm.length; i++) {
    const s = nm[i]!;
    const e = nm[i + 1]!;
    const r0 = Math.floor(sunSid(s) / 30);
    const r1 = Math.floor(sunSid(e) / 30);
    const adhika = r0 === r1;
    out.push({ startMs: s, endMs: e, masa: adhika ? (r1 + 1) % 12 : r1, adhika });
  }
  yearCache.set(y, out);
  return out;
}

export function lunarMonthAt(ms: number, gregYear: number): LunarMonth {
  const ms2 = lunarMonthsAround(gregYear);
  const m = ms2.find((x) => ms >= x.startMs && ms < x.endMs);
  if (m) return m;
  const alt = lunarMonthsAround(gregYear + (ms < ms2[0]!.startMs ? -1 : 1)).find((x) => ms >= x.startMs && ms < x.endMs);
  return alt ?? ms2[ms2.length - 1]!;
}

/** Start (new moon) of the nija month `masa` whose start lies in Gregorian year `gy`. */
export function nijaMonthStart(gy: number, masa: number): number | null {
  const m = lunarMonthsAround(gy).find((x) => x.masa === masa && !x.adhika && new Date(x.startMs).getUTCFullYear() === gy);
  return m ? m.startMs : null;
}

export interface SamvatInfo {
  vikram: number; // Chaitradi
  shaka: number;
  gujarati: number; // Kartikadi
}

export function samvatAt(ms: number, gy: number): SamvatInfo {
  const chaitra = nijaMonthStart(gy, 0);
  const kartik = nijaMonthStart(gy, 7);
  const vikram = chaitra != null && ms >= chaitra ? gy + 57 : gy + 56;
  const gujarati = kartik != null && ms >= kartik ? gy + 57 : gy + 56;
  return { vikram, shaka: vikram - 135, gujarati };
}

/** Time the sidereal Sun enters rashi `k` (0..11), searching around `nearMs` in the given direction. */
export function sunIngress(k: number, nearMs: number, dir: 1 | -1): number {
  const rate = 0.9856 / DAY;
  const a = sunSid(nearMs);
  const target = k * 30;
  const diff = dir === 1 ? wrap360(target - a) : -wrap360(a - target);
  return solveAngle(sunSid, target, nearMs + diff / rate, rate);
}

/** All Sun ingresses (sankrantis) in [fromMs, toMs]. */
export function sankrantisBetween(fromMs: number, toMs: number): { rashi: number; ms: number }[] {
  const out: { rashi: number; ms: number }[] = [];
  let k = (Math.floor(sunSid(fromMs) / 30) + 1) % 12;
  let t = sunIngress(k, fromMs, 1);
  while (t <= toMs) {
    out.push({ rashi: k, ms: t });
    k = (k + 1) % 12;
    t = sunIngress(k, t + 20 * DAY, 1);
  }
  return out;
}

export const masaLabel = (masa: number, adhika: boolean) => `${adhika ? 'Adhika ' : ''}${MASA_EN[masa]}`;
