import { elementSpans } from '../src/engine/elements.ts';
import { ayanamsa } from '../src/engine/astro.ts';
import { zonedMidnightMs, fmtClock } from '../src/engine/time.ts';
const tz = 'Asia/Kolkata';
const m = zonedMidnightMs({ y: 2026, m: 12, d: 22 }, tz);
console.log('ayanamsa', ayanamsa(m).toFixed(4));
for (const k of ['tithi', 'nakshatra', 'yoga', 'karana', 'moonRashi'] as const) {
  const t0 = performance.now();
  const sp = elementSpans(k, m, m + 86400000 * 1.1);
  console.log(k, sp.map((s) => `${s.index}:${fmtClock(s.startMs, tz)}→${fmtClock(s.endMs, tz)}`).join(' | '), (performance.now() - t0).toFixed(1) + 'ms');
}
