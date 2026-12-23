import { useMemo } from 'react';
import { useDate } from '@/context/DateContext';
import { useLocation } from '@/context/LocationContext';
import { usePrefs } from '@/context/PrefsContext';
import { computeDay, type DayPanchang, type Place } from '@/engine/day';
import { fmtClockRef, fmtClock, type CivilDate, MONTHS_EN, MONTHS_SHORT, WEEKDAYS_EN, WEEKDAYS_HI, dayOfWeek } from '@/engine/time';
import { regionById, type Region } from '@/data/regions';
import { solarDate } from '@/engine/solar';
import type { Location } from '@/types';

export const toCivil = (d: Date): CivilDate => ({ y: d.getFullYear(), m: d.getMonth() + 1, d: d.getDate() });
export const toDate = (c: CivilDate) => new Date(c.y, c.m - 1, c.d);
export const toPlace = (l: Location): Place => ({ name: l.name, lat: l.lat, lng: l.lng, tz: l.tz });
export const longDate = (c: CivilDate, hi = false) =>
  `${(hi ? WEEKDAYS_HI : WEEKDAYS_EN)[dayOfWeek(c)]}, ${c.d} ${MONTHS_EN[c.m - 1]} ${c.y}`;
export const shortDate = (c: CivilDate) => `${c.d} ${MONTHS_SHORT[c.m - 1]}`;

export function makeFmt(day: DayPanchang, hour12: boolean) {
  const tz = day.place.tz;
  const t = (ms: number | null) => (ms == null ? '—' : hour12 ? fmtClockRef(ms, tz, day.civil) : fmtClock(ms, tz, { hour12: false }) + (dayOfMs(ms, tz) !== day.civil.d ? ' (+1)' : ''));
  const w = (x: { startMs: number; endMs: number } | null) => (x ? `${t(x.startMs)} – ${t(x.endMs)}` : 'None');
  return { t, w };
}
const dayOfMs = (ms: number, tz: string) => Number(new Intl.DateTimeFormat('en-US', { timeZone: tz, day: 'numeric' }).format(ms));

export const duration = (ms: number) => {
  const s = Math.round(ms / 60000);
  return `${Math.floor(s / 60)} h ${s % 60} m`;
};

export function useDayPanchang() {
  const { selectedDate } = useDate();
  const { location } = useLocation();
  const { hour12, lang } = usePrefs();
  const day = useMemo(() => computeDay(toCivil(selectedDate), toPlace(location)), [selectedDate, location]);
  return { day, location, lang, hi: lang === 'hi', ...makeFmt(day, hour12) };
}

/** Date in the chosen regional calendar. */
export function regionalDate(day: DayPanchang, regionId: string): { region: Region; month: string; dayLabel: string; year: string } {
  const region = regionById(regionId);
  const s = day.samvat;
  if (region.kind === 'solar') {
    const sd = solarDate(day.civil, region.solarRule!, day.place);
    const { y, m } = day.civil;
    const year =
      region.era === 'kollam' ? String(m >= 8 && sd.month >= 4 ? y - 824 : y - 825)
      : region.era === 'bangabda' ? String(m > 4 || (m === 4 && sd.month === 0) ? y - 593 : y - 594)
      : region.era === 'vikram' ? String(s.vikram) : String(s.shaka);
    return { region, month: region.months[sd.month]!, dayLabel: String(sd.day), year };
  }
  const pur = region.kind === 'purnimanta';
  const masa = pur ? day.masa.purnimanta : day.masa.amanta;
  const adhika = pur ? day.masa.purnimantaAdhika : day.masa.amantaAdhika;
  const t = day.tithiAtSunrise;
  return {
    region,
    month: `${adhika ? 'अधिक ' : ''}${region.months[masa]}`,
    dayLabel: `${region.lang === 'hi' || region.lang === 'mr' ? (t.paksha === 'Shukla' ? 'शुक्ल' : 'कृष्ण') : t.paksha} ${t.inPaksha}`,
    year: String(region.era === 'gujarati' ? s.gujarati : region.era === 'shaka' ? s.shaka : s.vikram),
  };
}
