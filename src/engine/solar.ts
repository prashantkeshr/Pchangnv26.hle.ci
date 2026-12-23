import { riseSet } from './astro.ts';
import { sankrantisBetween } from './calendar.ts';
import { sunriseMs, type Place } from './day.ts';
import { addDays, civilFromInstant, cmpCivil, diffDays, type CivilDate } from './time.ts';

type Rule = 'tamil' | 'malayalam' | 'bengali' | 'sameDay';

function monthStart(ms: number, rule: Rule, place: Place): CivilDate {
  const c = civilFromInstant(ms, place.tz);
  if (rule === 'sameDay') return c;
  if (rule === 'bengali') return addDays(c, 1);
  const sr = sunriseMs(c, place);
  const ss = riseSet('Sun', -1, sr, 1, place) ?? sr + 12 * 3600000;
  const cutoff = rule === 'tamil' ? ss : sr + (ss - sr) * 0.6;
  return ms < cutoff ? c : addDays(c, 1);
}

/** Regional solar date: month index (0 = Mesha) and day of month. */
export function solarDate(civil: CivilDate, rule: Rule, place: Place): { month: number; day: number } {
  const t = Date.UTC(civil.y, civil.m - 1, civil.d);
  const list = sankrantisBetween(t - 45 * 86400000, t + 2 * 86400000);
  for (let i = list.length - 1; i >= 0; i--) {
    const start = monthStart(list[i]!.ms, rule, place);
    if (cmpCivil(start, civil) <= 0) return { month: list[i]!.rashi, day: diffDays(civil, start) + 1 };
  }
  return { month: 0, day: 1 };
}
