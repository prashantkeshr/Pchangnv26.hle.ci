import { computeDay } from '../src/engine/day.ts';
import { fmtClockRef } from '../src/engine/time.ts';
const delhi = { name: 'New Delhi', lat: 28.6139, lng: 77.209, tz: 'Asia/Kolkata', elev: 212 };
const f = (ms: number | null, d: any) => fmtClockRef(ms, delhi.tz, d.civil);
for (const day of [20, 22, 23, 24, 25]) {
  const d = computeDay({ y: 2026, m: 12, d: day }, delhi);
  const w = (x: { startMs: number; endMs: number }) => `${f(x.startMs, d)}-${f(x.endMs, d)}`;
  console.log(`\n== Dec ${day} ${d.vaarEn}  SR ${f(d.sunriseMs, d)} SS ${f(d.sunsetMs, d)} MR ${f(d.moonriseMs, d)} MS ${f(d.moonsetMs, d)}`);
  console.log(' tithi', d.tithis.map((t) => `${t.en} upto ${f(t.endMs, d)}`).join('; '));
  console.log(' nak  ', d.nakshatras.map((t) => `${t.en} upto ${f(t.endMs, d)}`).join('; '));
  console.log(' yoga ', d.yogas.map((t) => `${t.en} upto ${f(t.endMs, d)}`).join('; '));
  console.log(' kar  ', d.karanas.map((t) => `${t.en} upto ${f(t.endMs, d)}`).join('; '));
  console.log(' masa', d.masa.amantaEn, d.masa.purnimantaEn, d.paksha, 'ritu', d.ritu.en, 'VS', d.samvat.vikram, 'Shaka', d.samvat.shaka, d.samvat.samvatsara, 'Guj', d.samvat.gujarati, d.ayanaVedic, d.ayanaSayana);
  const t = d.timings;
  console.log(' rahu', w(t.rahuKaal), 'yama', w(t.yamaganda), 'gul', w(t.gulika), 'abh', t.abhijit ? w(t.abhijit) : 'None', 'dur', t.durMuhurta.map(w).join(','), 'brahma', w(t.brahma), 'nish', w(t.nishita), 'vij', w(t.vijaya));
  console.log(' varjyam', d.varjyam.map(w).join(','), 'amrit', d.amritKalam.map(w).join(','), 'bhadra', d.bhadra.map(w).join(','), 'ayan', d.ayanamsa.toFixed(4));
}
