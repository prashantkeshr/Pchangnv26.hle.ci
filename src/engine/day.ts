import { ayanamsa, moonTrop, riseSet, sunSid, sunTrop, wrap360 } from './astro.ts';
import { lunarMonthAt, lunarMonthsAround, samvatAt, type LunarMonth } from './calendar.ts';
import { elementIndexAt, elementSpans, type RawSpan } from './elements.ts';
import {
  karanaName, MASA_EN, MASA_HI, NAKSHATRA_EN, NAKSHATRA_HI, NAKSHATRA_LORD_EN, NAKSHATRA_LORD_HI, RASHI_EN, RASHI_HI,
  RITU_EN, RITU_HI, rituOfMasa, samvatsaraForShaka, tithiName, VAAR_EN, VAAR_HI, YOGA_EN, YOGA_HI,
} from './names.ts';
import { dayTimings, nakshatraWindows, type DayTimings, type Window } from './timings.ts';
import { addDays, civilFromInstant, civilKey, dayOfWeek, zonedMidnightMs, type CivilDate } from './time.ts';

export interface Place {
  name?: string;
  lat: number;
  lng: number;
  tz: string;
  elev?: number;
}

export interface Span {
  startMs: number;
  endMs: number;
  /** span began before this Vedic day's sunrise */
  carriedIn: boolean;
  /** span continues past the next sunrise */
  carriedOut: boolean;
}
export interface TithiSpan extends Span { number: number; inPaksha: number; paksha: 'Shukla' | 'Krishna'; en: string; hi: string }
export interface NakshatraSpan extends Span { index: number; en: string; hi: string; lordEn: string; lordHi: string }
export interface PadaSpan extends Span { nakshatra: number; pada: number }
export interface YogaSpan extends Span { index: number; en: string; hi: string }
export interface KaranaSpan extends Span { k: number; en: string; hi: string; vishti: boolean }
export interface RashiSpan extends Span { index: number; en: string; hi: string }

export interface DayPanchang {
  civil: CivilDate;
  key: string;
  place: Place;
  weekday: number;
  vaarEn: string;
  vaarHi: string;
  sunriseMs: number;
  sunsetMs: number;
  nextSunriseMs: number;
  moonriseMs: number | null;
  moonsetMs: number | null;
  tithis: TithiSpan[];
  nakshatras: NakshatraSpan[];
  padas: PadaSpan[];
  yogas: YogaSpan[];
  karanas: KaranaSpan[];
  moonRashis: RashiSpan[];
  sunRashi: number;
  sunNakshatra: number;
  tithiAtSunrise: TithiSpan;
  nakshatraAtSunrise: NakshatraSpan;
  paksha: 'Shukla' | 'Krishna';
  masa: { amanta: number; amantaAdhika: boolean; purnimanta: number; purnimantaAdhika: boolean; amantaEn: string; amantaHi: string; purnimantaEn: string; purnimantaHi: string };
  lunarMonth: LunarMonth;
  ritu: { en: string; hi: string };
  ayanaVedic: 'Uttarayana' | 'Dakshinayana';
  ayanaSayana: 'Uttarayana' | 'Dakshinayana';
  samvat: { vikram: number; shaka: number; gujarati: number; samvatsara: string };
  timings: DayTimings;
  varjyam: Window[];
  amritKalam: Window[];
  bhadra: Window[];
  chandrabalam: number[]; // natal rashis (0..11) for whom the Moon at sunrise is favourable
  tarabalam: number[]; // natal nakshatras (0..26) that are favourable
  ayanamsa: number;
  isPurnima: boolean;
  isAmavasya: boolean;
}

const cache = new Map<string, DayPanchang>();
const riseCache = new Map<string, number>();
const placeKey = (p: Place) => `${p.lat.toFixed(3)},${p.lng.toFixed(3)},${p.tz}`;

export function sunriseMs(civil: CivilDate, p: Place): number {
  const k = `${placeKey(p)}|${civilKey(civil)}`;
  const c = riseCache.get(k);
  if (c != null) return c;
  const mid = zonedMidnightMs(civil, p.tz);
  const r = riseSet('Sun', 1, mid, 1.2, p) ?? mid + 6 * 3600000;
  riseCache.set(k, r);
  return r;
}

const clip = (s: RawSpan, sr: number, ns: number): Span => ({ startMs: s.startMs, endMs: s.endMs, carriedIn: s.startMs < sr, carriedOut: s.endMs > ns });

// Tarabalam favourable offsets (Sampat, Kshema, Sadhana, Mitra, Parama-mitra) = tara 2,4,6,8,9
const GOOD_TARA = [1, 3, 5, 7, 8];
const GOOD_CHANDRA = [0, 2, 5, 6, 9, 10]; // Moon 1,3,6,7,10,11 from natal rashi

export function computeDay(civil: CivilDate, place: Place): DayPanchang {
  const ck = `${placeKey(place)}|${civilKey(civil)}`;
  const hit = cache.get(ck);
  if (hit) return hit;

  const sr = sunriseMs(civil, place);
  const ns = sunriseMs(addDays(civil, 1), place);
  const ss = riseSet('Sun', -1, sr, 1, place) ?? sr + 12 * 3600000;
  const weekday = dayOfWeek(civil);

  const mr = riseSet('Moon', 1, sr, 1.1, place);
  const moonriseMs = mr != null && mr < ns ? mr : null;
  const ms2 = riseSet('Moon', -1, sr, 1.1, place);
  const moonsetMs = ms2 != null && ms2 < ns ? ms2 : null;

  const win = ns + 1000;
  const tithis: TithiSpan[] = elementSpans('tithi', sr, win).map((s) => {
    const n = s.index + 1;
    const t = tithiName(n);
    return { ...clip(s, sr, ns), number: n, inPaksha: t.inPaksha, paksha: t.paksha, en: t.en, hi: t.hi };
  });
  const nakSpans = elementSpans('nakshatra', sr, win);
  const nakshatras: NakshatraSpan[] = nakSpans.map((s) => ({
    ...clip(s, sr, ns), index: s.index, en: NAKSHATRA_EN[s.index]!, hi: NAKSHATRA_HI[s.index]!,
    lordEn: NAKSHATRA_LORD_EN[s.index % 9]!, lordHi: NAKSHATRA_LORD_HI[s.index % 9]!,
  }));
  const padas: PadaSpan[] = elementSpans('pada', sr, win).map((s) => ({ ...clip(s, sr, ns), nakshatra: Math.floor(s.index / 4), pada: (s.index % 4) + 1 }));
  const yogas: YogaSpan[] = elementSpans('yoga', sr, win).map((s) => ({ ...clip(s, sr, ns), index: s.index, en: YOGA_EN[s.index]!, hi: YOGA_HI[s.index]! }));
  const karanas: KaranaSpan[] = elementSpans('karana', sr, win).map((s) => {
    const n = karanaName(s.index);
    return { ...clip(s, sr, ns), k: s.index, en: n.en, hi: n.hi, vishti: n.en === 'Vishti' };
  });
  const moonRashis: RashiSpan[] = elementSpans('moonRashi', sr, win).map((s) => ({ ...clip(s, sr, ns), index: s.index, en: RASHI_EN[s.index]!, hi: RASHI_HI[s.index]! }));

  const gy = civil.y;
  const lm = lunarMonthAt(sr, gy);
  const all = lunarMonthsAround(gy);
  const nextLm = all.find((m) => m.startMs === lm.endMs) ?? lunarMonthAt(lm.endMs + 1000, gy);
  const tith0 = tithis[0]!;
  const paksha = tith0.paksha;
  const pur = paksha === 'Krishna' ? nextLm : lm;

  const sunRashi = Math.floor(sunSid(sr) / 30);
  const sunNak = Math.floor(sunSid(sr) / (360 / 27));
  const sv = samvatAt(sr, gy);
  const sunTropNow = sunTrop(sr);
  const sayanaUttara = sunTropNow >= 270 || sunTropNow < 90;
  const vedicUttara = sunSid(sr) >= 270 || sunSid(sr) < 90;

  const nowNak = nakshatras[0]!.index;
  const moonRashi0 = moonRashis[0]!.index;
  const tithiWindowNak = elementSpans('nakshatra', sr - 3 * 86400000, win);
  const nw = nakshatraWindows(tithiWindowNak, sr, ns);

  const day: DayPanchang = {
    civil,
    key: civilKey(civil),
    place,
    weekday,
    vaarEn: VAAR_EN[weekday]!,
    vaarHi: VAAR_HI[weekday]!,
    sunriseMs: sr,
    sunsetMs: ss,
    nextSunriseMs: ns,
    moonriseMs,
    moonsetMs,
    tithis,
    nakshatras,
    padas,
    yogas,
    karanas,
    moonRashis,
    sunRashi,
    sunNakshatra: sunNak,
    tithiAtSunrise: tith0,
    nakshatraAtSunrise: nakshatras[0]!,
    paksha,
    masa: {
      amanta: lm.masa, amantaAdhika: lm.adhika, purnimanta: pur.masa, purnimantaAdhika: pur.adhika,
      amantaEn: MASA_EN[lm.masa]!, amantaHi: MASA_HI[lm.masa]!, purnimantaEn: MASA_EN[pur.masa]!, purnimantaHi: MASA_HI[pur.masa]!,
    },
    lunarMonth: lm,
    ritu: { en: RITU_EN[rituOfMasa(lm.masa)]!, hi: RITU_HI[rituOfMasa(lm.masa)]! },
    ayanaVedic: vedicUttara ? 'Uttarayana' : 'Dakshinayana',
    ayanaSayana: sayanaUttara ? 'Uttarayana' : 'Dakshinayana',
    samvat: { ...sv, samvatsara: samvatsaraForShaka(sv.shaka) },
    timings: dayTimings(weekday, sr, ss, ns),
    varjyam: nw.varjyam,
    amritKalam: nw.amrit,
    bhadra: karanas.filter((k) => k.vishti).map((k) => ({ startMs: k.startMs, endMs: k.endMs })),
    chandrabalam: GOOD_CHANDRA.map((o) => (moonRashi0 - o + 12) % 12).sort((a, b) => a - b),
    tarabalam: Array.from({ length: 27 }, (_, i) => i).filter((j) => GOOD_TARA.includes(((nowNak - j) % 9 + 9) % 9)),
    ayanamsa: ayanamsa(sr),
    isPurnima: tith0.number === 15,
    isAmavasya: tith0.number === 30,
  };
  cache.set(ck, day);
  return day;
}

/** Tithi number (1..30) prevailing at an instant. */
export const tithiAt = (ms: number) => elementIndexAt('tithi', ms) + 1;
export const moonLonAt = (ms: number) => wrap360(moonTrop(ms));
export const civilOf = (ms: number, p: Place) => civilFromInstant(ms, p.tz);
