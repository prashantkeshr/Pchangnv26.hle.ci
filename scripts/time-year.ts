import { computeDay } from '../src/engine/day.ts';
const p = { lat: 28.6139, lng: 77.209, tz: 'Asia/Kolkata' };
const t0 = performance.now();
for (let m = 1; m <= 12; m++) for (let d = 1; d <= new Date(2026, m, 0).getDate(); d++) computeDay({ y: 2026, m, d }, p);
console.log('year ms', (performance.now() - t0).toFixed(0));
