import * as A from 'astronomy-engine';
import { civilFromInstant, type CivilDate } from './time.ts';
import type { Place } from './day.ts';

export interface Eclipse {
  kind: 'solar' | 'lunar';
  subtype: 'penumbral' | 'partial' | 'annular' | 'total';
  peakMs: number;
  civil: CivilDate;
  magnitude: number;
  /** visibility from the chosen place */
  visible: boolean;
  startMs: number;
  endMs: number;
}

const altitude = (body: A.Body, ms: number, p: Place) => {
  const t = A.MakeTime(new Date(ms));
  const o = new A.Observer(p.lat, p.lng, p.elev ?? 0);
  const eq = A.Equator(body, t, o, true, true);
  return A.Horizon(t, o, eq.ra, eq.dec, 'normal').altitude;
};

export function eclipsesBetween(fromMs: number, toMs: number, place: Place): Eclipse[] {
  const out: Eclipse[] = [];
  let l = A.SearchLunarEclipse(new Date(fromMs));
  while (l.peak.date.getTime() < toMs) {
    const peakMs = l.peak.date.getTime();
    const half = (l.sd_partial || l.sd_penum) * 60000;
    const visible = [-half, 0, half].some((d) => altitude(A.Body.Moon, peakMs + d, place) > 0);
    out.push({ kind: 'lunar', subtype: l.kind as Eclipse['subtype'], peakMs, civil: civilFromInstant(peakMs, place.tz), magnitude: l.obscuration, visible, startMs: peakMs - half, endMs: peakMs + half });
    l = A.NextLunarEclipse(l.peak);
  }
  let s = A.SearchGlobalSolarEclipse(new Date(fromMs));
  while (s.peak.date.getTime() < toMs) {
    const peakMs = s.peak.date.getTime();
    const local = A.SearchLocalSolarEclipse(new Date(peakMs - 2 * 86400000), new A.Observer(place.lat, place.lng, place.elev ?? 0));
    const here = Math.abs(local.peak.time.date.getTime() - peakMs) < 86400000;
    const visible = here && (local.partial_begin.altitude > 0 || local.peak.altitude > 0 || local.partial_end.altitude > 0);
    out.push({
      kind: 'solar', subtype: s.kind as Eclipse['subtype'], peakMs: visible ? local.peak.time.date.getTime() : peakMs,
      civil: civilFromInstant(peakMs, place.tz), magnitude: visible ? local.obscuration : (s.obscuration ?? 1), visible,
      startMs: visible ? local.partial_begin.time.date.getTime() : peakMs, endMs: visible ? local.partial_end.time.date.getTime() : peakMs,
    });
    s = A.NextGlobalSolarEclipse(s.peak);
  }
  return out.sort((a, b) => a.peakMs - b.peakMs);
}
