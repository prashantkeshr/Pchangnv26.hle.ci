import * as A from 'astronomy-engine';
import { ayanamsa, wrap360 } from './astro.ts';
import { tzOffsetMs, civilToUTCms } from './time.ts';

export interface BirthInput { date: string; time: string; lat: number; lng: number; tz: string; name?: string; place?: string }
export interface Graha { key: string; en: string; hi: string; abbr: string; lon: number; rashi: number; deg: number; nakshatra: number; pada: number; retro: boolean; house: number }
export interface Kundali { utcMs: number; lagna: Graha; grahas: Graha[]; ayanamsa: number }

const BODIES: [string, string, string, A.Body][] = [
  ['Sun', 'सूर्य', 'Su', A.Body.Sun], ['Moon', 'चन्द्र', 'Mo', A.Body.Moon], ['Mars', 'मंगल', 'Ma', A.Body.Mars],
  ['Mercury', 'बुध', 'Me', A.Body.Mercury], ['Jupiter', 'गुरु', 'Ju', A.Body.Jupiter], ['Venus', 'शुक्र', 'Ve', A.Body.Venus],
  ['Saturn', 'शनि', 'Sa', A.Body.Saturn],
];

/** Geocentric apparent tropical ecliptic longitude of date. */
function tropLon(body: A.Body, ms: number): number {
  const t = A.MakeTime(new Date(ms));
  if (body === A.Body.Sun) return A.SunPosition(t).elon;
  if (body === A.Body.Moon) return A.EclipticGeoMoon(t).lon;
  const eqj = A.GeoVector(body, t, true);
  return A.Ecliptic(eqj).elon; // Ecliptic() returns true-equinox-of-date coordinates
}

/** Mean lunar node (Rahu), tropical. */
function meanNode(ms: number) {
  const T = (ms / 86400000 + 2440587.5 - 2451545) / 36525;
  return wrap360(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T);
}

function ascendant(ms: number, lat: number, lng: number) {
  const t = A.MakeTime(new Date(ms));
  const lst = wrap360(A.SiderealTime(t) * 15 + lng);
  const eps = (A.e_tilt(t).tobl * Math.PI) / 180;
  const th = (lst * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;
  return wrap360((Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps))) * 180) / Math.PI);
}

export function birthInstant(b: BirthInput): number {
  const [y, m, d] = b.date.split('-').map(Number);
  const [hh, mm] = b.time.split(':').map(Number);
  const wall = civilToUTCms({ y: y!, m: m!, d: d! }) + hh! * 3600000 + mm! * 60000;
  const first = wall - tzOffsetMs(b.tz, wall);
  return wall - tzOffsetMs(b.tz, first);
}

export function computeKundali(b: BirthInput): Kundali {
  const ms = birthInstant(b);
  const ay = ayanamsa(ms);
  const lagnaLon = wrap360(ascendant(ms, b.lat, b.lng) - ay);
  const lagnaRashi = Math.floor(lagnaLon / 30);
  const make = (en: string, hi: string, abbr: string, lon: number, retro: boolean): Graha => ({
    key: en, en, hi, abbr, lon, rashi: Math.floor(lon / 30), deg: lon % 30,
    nakshatra: Math.floor(lon / (360 / 27)), pada: Math.floor((lon % (360 / 27)) / (360 / 108)) + 1,
    retro, house: ((Math.floor(lon / 30) - lagnaRashi + 12) % 12) + 1,
  });
  const grahas = BODIES.map(([en, hi, abbr, body]) => {
    const l = tropLon(body, ms);
    const later = tropLon(body, ms + 6 * 3600000);
    const retro = body !== A.Body.Sun && body !== A.Body.Moon && wrap360(later - l) > 180;
    return make(en, hi, abbr, wrap360(l - ay), retro);
  });
  const rahu = wrap360(meanNode(ms) - ay);
  grahas.push(make('Rahu', 'राहु', 'Ra', rahu, true), make('Ketu', 'केतु', 'Ke', wrap360(rahu + 180), true));
  return { utcMs: ms, lagna: make('Lagna', 'लग्न', 'As', lagnaLon, false), grahas, ayanamsa: ay };
}
