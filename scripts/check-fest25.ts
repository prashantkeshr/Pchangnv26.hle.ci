import { festivalsForYear } from '../src/engine/festivals.ts';
const p = { lat: 28.6139, lng: 77.209, tz: 'Asia/Kolkata' };
const want: Record<string,string> = { diwali:'10-20', holi:'03-14','holika-dahan':'03-13','raksha-bandhan':'08-09',janmashtami:'08-16','ganesh-chaturthi':'08-27',dussehra:'10-02',dhanteras:'10-18','maha-shivaratri':'02-26','karwa-chauth':'10-10','ram-navami':'04-06',ugadi:'03-30','guru-nanak-jayanti':'11-05',chhath:'10-28','makar-sankranti':'01-14' };
const f = festivalsForYear(2025,p);
for (const [id,md] of Object.entries(want)) { const g=f.filter(o=>o.id===id).map(o=>o.key.slice(5)); console.log(g.includes(md)?'OK  ':'DIFF',id,md,g.join(',')); }
const g26 = festivalsForYear(2026,p).filter(o=>o.id==='govardhan-puja'||o.id==='bhai-dooj'); console.log(g26.map(o=>o.id+o.key));
