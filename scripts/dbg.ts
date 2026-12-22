import { computeDay } from '../src/engine/day.ts';
import { fmtClockRef } from '../src/engine/time.ts';
const p = { lat: 28.6139, lng: 77.209, tz: 'Asia/Kolkata' };
for (const [m,d] of [[3,2],[3,3],[8,27],[8,28],[9,3],[9,4]] as const) {
  const x = computeDay({y:2026,m,d},p); const f=(t:number)=>fmtClockRef(t,p.tz,x.civil);
  console.log(m,d,'SS',f(x.sunsetMs),'tithi',x.tithis.map(t=>t.number+'→'+f(t.endMs)).join(' '),'kar',x.karanas.map(k=>k.en+'→'+f(k.endMs)).join(' '),'bhadra',x.bhadra.map(w=>f(w.startMs)+'-'+f(w.endMs)).join(','));
}
