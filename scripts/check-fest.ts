import { festivalsForYear } from '../src/engine/festivals.ts';
const p = { lat: 28.6139, lng: 77.209, tz: 'Asia/Kolkata' };
const t0 = performance.now();
const f = festivalsForYear(2026, p);
console.log('ms', (performance.now() - t0).toFixed(0), 'count', f.length);
const want: Record<string, string> = { holi: '03-04', 'maha-shivaratri': '02-15', diwali: '11-08', dussehra: '10-20', 'ganesh-chaturthi': '09-14', janmashtami: '09-04', 'raksha-bandhan': '08-28', 'rath-yatra': '07-16', 'guru-purnima': '07-29', 'ram-navami': '03-26', ugadi: '03-19', 'vasant-panchami': '01-23', 'buddha-purnima': '05-01', 'guru-nanak-jayanti': '11-24', 'karwa-chauth': '10-29', dhanteras: '11-06', chhath: '11-15', onam: '08-26', 'sharad-navratri': '10-11', 'makar-sankranti': '01-14', baisakhi: '04-14', 'holika-dahan': '03-03', 'akshaya-tritiya': '04-19', 'hanuman-jayanti': '04-02', 'mahavir-jayanti': '03-31', 'good-friday': '04-03', 'eid-ul-fitr': '03-21', bakrid: '05-28', muharram: '06-26', 'milad-un-nabi': '08-26' };
const bad: string[] = [];
for (const [id, md] of Object.entries(want)) {
  const got = f.filter((o) => o.id === id).map((o) => o.key.slice(5));
  console.log((got.includes(md) ? 'OK  ' : 'DIFF') , id.padEnd(20), 'want', md, 'got', got.join(','));
}
