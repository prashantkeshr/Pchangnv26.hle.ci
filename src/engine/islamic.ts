import { civilToUTCms, type CivilDate } from './time.ts';

export interface HijriDate { y: number; m: number; d: number }
export const HIJRI_MONTHS = ['Muharram', 'Safar', "Rabi' al-awwal", "Rabi' al-thani", 'Jumada al-awwal', 'Jumada al-thani', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qi'dah", 'Dhu al-Hijjah'];

const jdn = (c: CivilDate) => Math.floor(civilToUTCms(c) / 86400000) + 2440588;

/** Tabular (arithmetical) Islamic calendar. Real observance depends on local moon sighting (±1 day). */
export function hijriFromCivil(c: CivilDate): HijriDate {
  let days = jdn(c) - 1948440 + 10632;
  const n = Math.floor((days - 1) / 10631);
  days = days - 10631 * n + 354;
  const j = Math.floor((10985 - days) / 5316) * Math.floor((50 * days) / 17719) + Math.floor(days / 5670) * Math.floor((43 * days) / 15238);
  days = days - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const m = Math.floor((24 * days) / 709);
  const d = days - Math.floor((709 * m) / 24);
  return { y: 30 * n + j - 30, m, d };
}
