import * as A from 'astronomy-engine';
import { zonedMidnightMs, fmtClock } from '../src/engine/time.ts';
const tz='Asia/Kolkata';
const obs=(elev:number)=>new A.Observer(28.6139,77.209,elev);
const want:Record<number,[string,string]>={20:['02:00 PM','03:52 AM'],22:['03:38 PM','06:14 AM'],24:['05:52 PM','07:22 AM'],25:['07:06 PM','08:22 AM']};
for (const elev of [0,212]) for (const h of [null,0.0,0.3,0.6,0.9]) {
  const out:string[]=[];
  for (const d of [20,22,24,25]) {
    const t0=new A.AstroTime(new Date(zonedMidnightMs({y:2026,m:12,d},tz)+7.2*3600000));
    const o=obs(elev);
    const r = h===null? A.SearchRiseSet(A.Body.Moon,o,1,t0,1.1): A.SearchAltitude(A.Body.Moon,o,1,t0,1.1,h);
    const s = h===null? A.SearchRiseSet(A.Body.Moon,o,-1,t0,1.1): A.SearchAltitude(A.Body.Moon,o,-1,t0,1.1,h);
    out.push(`${d}: ${fmtClock(r!.date,tz)} / ${fmtClock(s!.date,tz)} (want ${want[d]!.join(' / ')})`);
  }
  console.log(`elev ${elev} h=${h}\n  `+out.join('\n  '));
}
