import type { MuhuratWindow } from '@/types';
import type { DayTimings, Window } from '@/engine/timings';

/** The Muhurat page's cards, taken from the same engine timings as the Panchang page. */
export function getAllMuhurats(t: DayTimings): MuhuratWindow[] {
  const mk = (w: Window, name: string, nameHi: string, type: MuhuratWindow['type'], description?: string): MuhuratWindow =>
    ({ name, nameHi, type, description, start: new Date(w.startMs), end: new Date(w.endMs) });
  const list = [
    mk(t.brahma, 'Brahma Muhurat', 'ब्रह्म मुहूर्त', 'auspicious', 'Auspicious early morning period for meditation and spiritual practice'),
    mk(t.rahuKaal, 'Rahu Kaal', 'राहु काल', 'inauspicious', 'Period considered inauspicious for starting new activities'),
    mk(t.yamaganda, 'Yamaganda', 'यमगण्ड', 'inauspicious'),
    mk(t.gulika, 'Gulika Kaal', 'गुलिक काल', 'inauspicious'),
  ];
  // Abhijit is not observed on Wednesdays.
  if (t.abhijit) list.push(mk(t.abhijit, 'Abhijit Muhurat', 'अभिजीत मुहूर्त', 'auspicious', 'Auspicious period around solar noon'));
  return list.sort((a, b) => a.start.getTime() - b.start.getTime());
}
