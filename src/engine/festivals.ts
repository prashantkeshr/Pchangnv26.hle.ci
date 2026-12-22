import { computeDay, tithiAt, type DayPanchang, type Place } from './day.ts';
import { lunarMonthAt, sankrantisBetween } from './calendar.ts';
import { easterSunday } from './easter.ts';
import { hijriFromCivil } from './islamic.ts';
import { addDays, civilFromInstant, civilKey, daysInMonth, type CivilDate } from './time.ts';
import { MASA_EN } from './names.ts';

export type FestivalCategory = 'national' | 'major' | 'regional' | 'vrat' | 'islamic' | 'christian' | 'sikh' | 'jain' | 'buddhist' | 'sankranti';
export type ObsTime = 'sunrise' | 'madhyahna' | 'aparahna' | 'pradosh' | 'nishita' | 'moonrise' | 'purvahna';

export interface FestivalDef {
  id: string;
  en: string;
  hi: string;
  cat: FestivalCategory;
  /** Listed in the central-government gazetted holiday list. */
  gazetted?: boolean;
  note?: string;
}

export interface Occurrence {
  id: string;
  en: string;
  hi: string;
  cat: FestivalCategory;
  gazetted: boolean;
  key: string; // yyyy-mm-dd
  civil: CivilDate;
  note?: string;
  /** For astronomical-sighting dependent observances. */
  approximate?: boolean;
}

interface LunarRule { masa: number | 'any'; n: number; at: ObsTime; id: string; en: string; hi: string; cat: FestivalCategory; gazetted?: boolean; note?: string }

const S = (k: number) => k; // shukla paksha tithi k (1..15)
const K = (k: number) => 15 + k; // krishna paksha tithi k (1..15; 15 = amavasya)
const M = { chaitra: 0, vaishakha: 1, jyeshtha: 2, ashadha: 3, shravana: 4, bhadrapada: 5, ashwin: 6, kartik: 7, margashirsha: 8, pausha: 9, magha: 10, phalguna: 11 };

const L = (masa: number | 'any', n: number, at: ObsTime, id: string, en: string, hi: string, cat: FestivalCategory, extra: Partial<LunarRule> = {}): LunarRule => ({ masa, n, at, id, en, hi, cat, ...extra });

const LUNAR: LunarRule[] = [
  L(M.chaitra, S(1), 'sunrise', 'ugadi', 'Ugadi / Gudi Padwa', 'उगादि / गुड़ी पड़वा', 'major'),
  L(M.chaitra, S(9), 'madhyahna', 'ram-navami', 'Ram Navami', 'राम नवमी', 'major', { gazetted: true }),
  L(M.chaitra, S(13), 'sunrise', 'mahavir-jayanti', 'Mahavir Jayanti', 'महावीर जयंती', 'jain', { gazetted: true }),
  L(M.chaitra, S(15), 'sunrise', 'hanuman-jayanti', 'Hanuman Jayanti', 'हनुमान जयंती', 'major'),
  L(M.vaishakha, S(3), 'purvahna', 'akshaya-tritiya', 'Akshaya Tritiya', 'अक्षय तृतीया', 'major'),
  L(M.vaishakha, S(15), 'sunrise', 'buddha-purnima', 'Buddha Purnima', 'बुद्ध पूर्णिमा', 'buddhist', { gazetted: true }),
  L(M.ashadha, S(2), 'sunrise', 'rath-yatra', 'Jagannath Rath Yatra', 'जगन्नाथ रथ यात्रा', 'regional'),
  L(M.ashadha, S(15), 'sunrise', 'guru-purnima', 'Guru Purnima', 'गुरु पूर्णिमा', 'major'),
  L(M.shravana, S(5), 'sunrise', 'nag-panchami', 'Nag Panchami', 'नाग पंचमी', 'major'),
  L(M.shravana, S(15), 'aparahna', 'raksha-bandhan', 'Raksha Bandhan', 'रक्षा बंधन', 'major'),
  L(M.shravana, K(8), 'nishita', 'janmashtami', 'Janmashtami', 'जन्माष्टमी', 'major', { gazetted: true }),
  L(M.bhadrapada, S(3), 'sunrise', 'hartalika-teej', 'Hartalika Teej', 'हरतालिका तीज', 'regional'),
  L(M.bhadrapada, S(4), 'madhyahna', 'ganesh-chaturthi', 'Ganesh Chaturthi', 'गणेश चतुर्थी', 'major'),
  L(M.bhadrapada, S(14), 'sunrise', 'anant-chaturdashi', 'Anant Chaturdashi', 'अनंत चतुर्दशी', 'major'),
  L(M.bhadrapada, S(15), 'sunrise', 'pitru-paksha-begins', 'Pitru Paksha begins (Purnima Shraddha)', 'पितृ पक्ष आरंभ', 'regional'),
  L(M.ashwin, K(15), 'sunrise', 'mahalaya', 'Sarva Pitru Amavasya (Mahalaya)', 'सर्वपितृ अमावस्या', 'regional'),
  L(M.ashwin, S(1), 'sunrise', 'sharad-navratri', 'Sharad Navratri begins', 'शारदीय नवरात्रि आरंभ', 'major'),
  L(M.ashwin, S(8), 'sunrise', 'durga-ashtami', 'Durga Ashtami', 'दुर्गा अष्टमी', 'major'),
  L(M.ashwin, S(9), 'sunrise', 'maha-navami', 'Maha Navami', 'महा नवमी', 'major'),
  L(M.ashwin, S(10), 'aparahna', 'dussehra', 'Dussehra (Vijayadashami)', 'दशहरा (विजयादशमी)', 'major', { gazetted: true }),
  L(M.ashwin, S(15), 'sunrise', 'sharad-purnima', 'Sharad Purnima', 'शरद पूर्णिमा', 'major'),
  L(M.ashwin, K(4), 'moonrise', 'karwa-chauth', 'Karwa Chauth', 'करवा चौथ', 'vrat'),
  L(M.ashwin, K(8), 'sunrise', 'ahoi-ashtami', 'Ahoi Ashtami', 'अहोई अष्टमी', 'vrat'),
  L(M.ashwin, K(13), 'pradosh', 'dhanteras', 'Dhanteras', 'धनतेरस', 'major'),
  L(M.ashwin, K(14), 'sunrise', 'naraka-chaturdashi', 'Naraka Chaturdashi (Choti Diwali)', 'नरक चतुर्दशी', 'major'),
  L(M.ashwin, K(15), 'pradosh', 'diwali', 'Diwali (Lakshmi Puja)', 'दीपावली', 'major', { gazetted: true }),
  L(M.kartik, S(1), 'sunrise', 'govardhan-puja', 'Govardhan Puja', 'गोवर्धन पूजा', 'major'),
  L(M.kartik, S(2), 'aparahna', 'bhai-dooj', 'Bhai Dooj', 'भाई दूज', 'major'),
  L(M.kartik, S(6), 'sunrise', 'chhath', 'Chhath Puja (Sandhya Arghya)', 'छठ पूजा', 'regional'),
  L(M.kartik, S(11), 'sunrise', 'dev-uthani', 'Devutthana Ekadashi', 'देवउठनी एकादशी', 'vrat'),
  L(M.kartik, S(15), 'sunrise', 'guru-nanak-jayanti', 'Guru Nanak Jayanti', 'गुरु नानक जयंती', 'sikh', { gazetted: true }),
  L(M.margashirsha, S(11), 'sunrise', 'gita-jayanti', 'Gita Jayanti', 'गीता जयंती', 'major'),
  L(M.margashirsha, S(15), 'sunrise', 'dattatreya-jayanti', 'Dattatreya Jayanti', 'दत्तात्रेय जयंती', 'regional'),
  L(M.magha, S(5), 'sunrise', 'vasant-panchami', 'Vasant Panchami', 'वसंत पंचमी', 'major'),
  L(M.magha, K(14), 'nishita', 'maha-shivaratri', 'Maha Shivaratri', 'महाशिवरात्रि', 'major', { gazetted: true }),
  L(M.phalguna, S(15), 'pradosh', 'holika-dahan', 'Holika Dahan', 'होलिका दहन', 'major'),
  // generic monthly vrats
  L('any', S(4), 'madhyahna', 'vinayaka-chaturthi', 'Vinayaka Chaturthi', 'विनायक चतुर्थी', 'vrat'),
  L('any', K(4), 'moonrise', 'sankashti', 'Sankashti Chaturthi', 'संकष्टी चतुर्थी', 'vrat'),
  L('any', S(13), 'pradosh', 'pradosh-shukla', 'Pradosh Vrat (Shukla)', 'प्रदोष व्रत (शुक्ल)', 'vrat'),
  L('any', K(13), 'pradosh', 'pradosh-krishna', 'Pradosh Vrat (Krishna)', 'प्रदोष व्रत (कृष्ण)', 'vrat'),
  L('any', K(14), 'nishita', 'masik-shivaratri', 'Masik Shivaratri', 'मासिक शिवरात्रि', 'vrat'),
  L('any', S(15), 'sunrise', 'purnima', 'Purnima', 'पूर्णिमा', 'vrat'),
  L('any', K(15), 'sunrise', 'amavasya', 'Amavasya', 'अमावस्या', 'vrat'),
];

const EKADASHI: Record<string, [string, string]> = {
  '0:S': ['Kamada Ekadashi', 'कामदा एकादशी'], '1:K': ['Varuthini Ekadashi', 'वरूथिनी एकादशी'], '1:S': ['Mohini Ekadashi', 'मोहिनी एकादशी'],
  '2:K': ['Apara Ekadashi', 'अपरा एकादशी'], '2:S': ['Nirjala Ekadashi', 'निर्जला एकादशी'], '3:K': ['Yogini Ekadashi', 'योगिनी एकादशी'],
  '3:S': ['Devshayani Ekadashi', 'देवशयनी एकादशी'], '4:K': ['Kamika Ekadashi', 'कामिका एकादशी'], '4:S': ['Shravana Putrada Ekadashi', 'श्रावण पुत्रदा एकादशी'],
  '5:K': ['Aja Ekadashi', 'अजा एकादशी'], '5:S': ['Parivartini Ekadashi', 'परिवर्तिनी एकादशी'], '6:K': ['Indira Ekadashi', 'इन्दिरा एकादशी'],
  '6:S': ['Papankusha Ekadashi', 'पापांकुशा एकादशी'], '7:K': ['Rama Ekadashi', 'रमा एकादशी'], '7:S': ['Devutthana Ekadashi', 'देवउठनी एकादशी'],
  '8:K': ['Utpanna Ekadashi', 'उत्पन्ना एकादशी'], '8:S': ['Mokshada Ekadashi', 'मोक्षदा एकादशी'], '9:K': ['Saphala Ekadashi', 'सफला एकादशी'],
  '9:S': ['Pausha Putrada Ekadashi', 'पौष पुत्रदा एकादशी'], '10:K': ['Shattila Ekadashi', 'षट्तिला एकादशी'], '10:S': ['Jaya Ekadashi', 'जया एकादशी'],
  '11:K': ['Vijaya Ekadashi', 'विजया एकादशी'], '11:S': ['Amalaki Ekadashi', 'आमलकी एकादशी'], '0:K': ['Papmochani Ekadashi', 'पापमोचनी एकादशी'],
};

function obsInstant(d: DayPanchang, at: ObsTime): number | null {
  const day = d.sunsetMs - d.sunriseMs;
  switch (at) {
    case 'sunrise': return d.sunriseMs + 60000;
    case 'madhyahna': return d.sunriseMs + day * 0.5;
    case 'aparahna': return d.sunriseMs + day * 0.7;
    case 'pradosh': return d.sunsetMs + 40 * 60000;
    case 'nishita': return (d.sunsetMs + d.timings.nishita.startMs + d.timings.nishita.endMs) / 2 - (d.sunsetMs) / 2 + 0; // replaced below
    case 'moonrise': return d.moonriseMs;
    case 'purvahna': return d.sunriseMs + day * 0.45;
  }
}
// nishita = middle of the night window (simple midpoint)
const nishitaMid = (d: DayPanchang) => (d.timings.nishita.startMs + d.timings.nishita.endMs) / 2;

function instantFor(d: DayPanchang, at: ObsTime) {
  return at === 'nishita' ? nishitaMid(d) : obsInstant(d, at);
}

const BHADRA_SENSITIVE = new Set(['holika-dahan', 'raksha-bandhan']);
/** Bhadra (Vishti karana) overlapping the observance window rules the day out. */
function bhadraCovers(d: DayPanchang, id: string): boolean {
  const a = id === 'holika-dahan' ? d.sunsetMs : d.sunriseMs + (d.sunsetMs - d.sunriseMs) * 0.6;
  const b = id === 'holika-dahan' ? d.sunsetMs + 2 * 3600000 : d.sunsetMs;
  const mid = (d.timings.nishita.startMs + d.timings.nishita.endMs) / 2;
  // Holika Dahan is allowed after Bhadra if Bhadra ends before midnight.
  return d.bhadra.some((w) => w.startMs < b && w.endMs > a && !(id === 'holika-dahan' && w.endMs < mid));
}

const yearCache = new Map<string, Occurrence[]>();
const placeKey = (p: Place) => `${p.lat.toFixed(2)},${p.lng.toFixed(2)},${p.tz}`;

export function festivalsForYear(y: number, place: Place): Occurrence[] {
  const ck = `${y}|${placeKey(place)}`;
  const hit = yearCache.get(ck);
  if (hit) return hit;

  const out: Occurrence[] = [];
  const push = (def: { id: string; en: string; hi: string; cat: FestivalCategory; gazetted?: boolean; note?: string; approximate?: boolean }, civil: CivilDate) => {
    if (civil.y !== y) return;
    out.push({ id: def.id, en: def.en, hi: def.hi, cat: def.cat, gazetted: !!def.gazetted, key: civilKey(civil), civil, note: def.note, approximate: def.approximate });
  };

  const days: DayPanchang[] = [];
  const total = [31, 28 + (((y % 4 === 0 && y % 100 !== 0) || y % 400 === 0) ? 1 : 0), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  for (let m = 1; m <= 12; m++) for (let d = 1; d <= total[m - 1]!; d++) days.push(computeDay({ y, m, d }, place));
  void daysInMonth;

  // ---- lunar rules ----
  const seen = new Set<string>();
  for (const rule of LUNAR) {
    for (const d of days) {
      const t = instantFor(d, rule.at);
      if (t == null) continue;
      if (tithiAt(t) !== rule.n) continue;
      const lm = lunarMonthAt(t, y);
      if (rule.masa !== 'any' && (lm.masa !== rule.masa || lm.adhika)) continue;
      if (rule.masa === 'any' && lm.adhika && !['sankashti', 'vinayaka-chaturthi', 'pradosh-shukla', 'pradosh-krishna', 'masik-shivaratri', 'purnima', 'amavasya'].includes(rule.id)) continue;
      const dk = `${rule.id}|${lm.startMs}`;
      if (seen.has(dk)) continue;
      if (BHADRA_SENSITIVE.has(rule.id) && bhadraCovers(d, rule.id)) continue;
      seen.add(dk);
      push(rule, d.civil);
    }
    // fallback for tithi-kshaya: pick the day with the largest overlap of the tithi
    if (rule.masa !== 'any') {
      const best = new Map<string, { overlap: number; civil: CivilDate }>();
      for (const d of days) {
        const sp = d.tithis.find((s) => s.number === rule.n);
        if (!sp) continue;
        const lm = lunarMonthAt(Math.max(sp.startMs, d.sunriseMs) + 60000, y);
        if (lm.masa !== rule.masa || lm.adhika) continue;
        const dk = `${rule.id}|${lm.startMs}`;
        if (seen.has(dk)) continue;
        if (BHADRA_SENSITIVE.has(rule.id) && bhadraCovers(d, rule.id)) continue;
        const overlap = Math.min(sp.endMs, d.nextSunriseMs) - Math.max(sp.startMs, d.sunriseMs);
        const cur = best.get(dk);
        if (!cur || overlap > cur.overlap) best.set(dk, { overlap, civil: d.civil });
      }
      for (const [dk, v] of best) { seen.add(dk); push(rule, v.civil); }
    }
  }

  // ---- Holi = day after Holika Dahan ----
  for (const o of [...out]) if (o.id === 'holika-dahan') push({ id: 'holi', en: 'Holi (Rangwali)', hi: 'होली', cat: 'major', gazetted: true }, addDays(o.civil, 1));

  // ---- Ekadashi with names, Amanta-month based ----
  const ekSeen = new Set<string>();
  for (const d of days) {
    const lm = lunarMonthAt(d.sunriseMs, y);
    const n = d.tithiAtSunrise.number;
    const nextHalfN = d.tithis.find((s) => s.number === 11 || s.number === 26);
    // Smarta rule: Ekadashi that prevails at sunrise
    if (n !== 11 && n !== 26) continue;
    void nextHalfN;
    const pk = n === 11 ? 'S' : 'K';
    const key = `${lm.startMs}|${pk}`;
    if (ekSeen.has(key)) continue;
    ekSeen.add(key);
    const nm = lm.adhika ? (pk === 'S' ? ['Padmini Ekadashi', 'पद्मिनी एकादशी'] : ['Parama Ekadashi', 'परमा एकादशी']) : EKADASHI[`${lm.masa}:${pk}`];
    if (nm) push({ id: `ekadashi-${lm.masa}-${pk}-${lm.adhika ? 'a' : 'n'}`, en: nm[0]!, hi: nm[1]!, cat: 'vrat' }, d.civil);
  }

  // ---- sankrantis ----
  const sank = sankrantisBetween(Date.UTC(y, 0, 1) - 86400000, Date.UTC(y + 1, 0, 1));
  const SANK_NAMES = ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'];
  for (const s of sank) {
    const civil = civilFromInstant(s.ms, place.tz);
    if (s.rashi === 9) {
      push({ id: 'makar-sankranti', en: 'Makar Sankranti', hi: 'मकर संक्रांति', cat: 'major', gazetted: false }, civil);
      push({ id: 'pongal', en: 'Pongal (Thai Pongal)', hi: 'पोंगल', cat: 'regional' }, civil);
      push({ id: 'lohri', en: 'Lohri', hi: 'लोहड़ी', cat: 'regional' }, addDays(civil, -1));
    } else if (s.rashi === 0) {
      push({ id: 'baisakhi', en: 'Baisakhi / Mesha Sankranti', hi: 'बैसाखी', cat: 'regional' }, civil);
    } else {
      push({ id: `sankranti-${s.rashi}`, en: `${SANK_NAMES[s.rashi]} Sankranti`, hi: `${SANK_NAMES[s.rashi]} संक्रांति`, cat: 'sankranti' }, civil);
    }
  }

  // ---- Onam: Shravana nakshatra in Simha (Chingam) ----
  for (const d of days) {
    if (d.sunRashi === 4 && d.nakshatras.some((n) => n.index === 21 && n.startMs < d.sunsetMs && n.endMs > d.sunriseMs + (d.sunsetMs - d.sunriseMs) * 0.5)) {
      if (!out.some((o) => o.id === 'onam')) push({ id: 'onam', en: 'Onam (Thiruvonam)', hi: 'ओणम', cat: 'regional' }, d.civil);
    }
  }

  // ---- fixed Gregorian ----
  const fixed: [number, number, string, string, string, FestivalCategory, boolean][] = [
    [1, 1, 'new-year', "New Year's Day", 'नववर्ष', 'national', false],
    [1, 26, 'republic-day', 'Republic Day', 'गणतंत्र दिवस', 'national', true],
    [4, 14, 'ambedkar-jayanti', 'Ambedkar Jayanti', 'आम्बेडकर जयंती', 'national', true],
    [8, 15, 'independence-day', 'Independence Day', 'स्वतंत्रता दिवस', 'national', true],
    [10, 2, 'gandhi-jayanti', 'Gandhi Jayanti', 'गांधी जयंती', 'national', true],
    [12, 25, 'christmas', 'Christmas', 'क्रिसमस', 'christian', true],
  ];
  for (const [m, d, id, en, hi, cat, gz] of fixed) push({ id, en, hi, cat, gazetted: gz }, { y, m, d });
  const easter = easterSunday(y);
  push({ id: 'good-friday', en: 'Good Friday', hi: 'गुड फ्राइडे', cat: 'christian', gazetted: true }, addDays(easter, -2));
  push({ id: 'easter', en: 'Easter Sunday', hi: 'ईस्टर', cat: 'christian' }, easter);

  // ---- Islamic (tabular; subject to moon sighting) ----
  const note = 'Tabular Hijri date — actual observance in India follows local moon sighting and may differ by a day.';
  const isl: [number, number, string, string, string, boolean][] = [
    [10, 1, 'eid-ul-fitr', 'Id-ul-Fitr', 'ईद-उल-फितर', true],
    [12, 10, 'bakrid', 'Bakrid (Id-ul-Zuha)', 'बकरीद', true],
    [1, 10, 'muharram', 'Muharram (Ashura)', 'मुहर्रम', true],
    [3, 12, 'milad-un-nabi', 'Milad-un-Nabi', 'मिलाद-उन-नबी', true],
  ];
  for (const d of days) {
    const h = hijriFromCivil(d.civil);
    for (const [hm, hd, id, en, hi, gz] of isl) if (h.m === hm && h.d === hd) push({ id, en, hi, cat: 'islamic', gazetted: gz, note, approximate: true }, d.civil);
  }

  out.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : a.gazetted === b.gazetted ? 0 : a.gazetted ? -1 : 1));
  yearCache.set(ck, out);
  return out;
}

export { MASA_EN };
