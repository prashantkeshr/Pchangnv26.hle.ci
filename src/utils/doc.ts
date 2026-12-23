/** One document model drives screen tables, print pages, HTML, CSV, PNG, JSON and ICS. */
import { computeDay, type DayPanchang, type Place } from '@/engine/day';
import { festivalsForYear, type Occurrence } from '@/engine/festivals';
import { computeKundali, type BirthInput } from '@/engine/kundali';
import { MASA_HI, NAKSHATRA_EN, NAKSHATRA_HI, RASHI_EN, RASHI_HI, tithiName } from '@/engine/names';
import { addDays, civilKey, daysInMonth, MONTHS_EN, WEEKDAYS_SHORT_EN, dayOfWeek, type CivilDate } from '@/engine/time';
import { duration, longDate, makeFmt, regionalDate, shortDate } from '@/utils/panchang';

export interface DocRow { label: string; value: string; tip?: string; tone?: 'good' | 'bad' | 'holiday' }
export interface DocSection { id: string; heading: string; rows?: DocRow[]; columns?: string[]; table?: string[][]; tones?: (DocRow['tone'] | undefined)[]; note?: string }
export interface DocEvent { date: CivilDate; title: string; description: string }
export interface Doc { file: string; title: string; subtitle: string; landscape?: boolean; sections: DocSection[]; events: DocEvent[] }

export interface DocCtx { place: Place; hour12: boolean; hi: boolean; masaSystem: 'amanta' | 'purnimanta'; region: string }

const placeLine = (p: Place) => `${p.name ?? ''} · ${Math.abs(p.lat).toFixed(2)}°${p.lat >= 0 ? 'N' : 'S'} ${Math.abs(p.lng).toFixed(2)}°${p.lng >= 0 ? 'E' : 'W'} · ${p.tz}`;

export const TIPS: Record<string, string> = {
  Tithi: 'Lunar day: each 12° of Moon–Sun separation. The tithi prevailing at sunrise names the day.',
  Nakshatra: 'The lunar mansion (13°20′) the Moon occupies, measured sidereally (Lahiri).',
  Yoga: 'Sum of the sidereal longitudes of Sun and Moon, divided into 27 parts.',
  Karana: 'Half a tithi. Vishti (Bhadra) is avoided for auspicious work.',
  'Rahu Kaal': 'One eighth of the daytime, fixed by weekday; avoided for new undertakings.',
  Yamaganda: 'An inauspicious eighth of the daytime, fixed by weekday.',
  'Gulika Kaal': 'An eighth of the daytime ruled by Gulika; avoided for new work.',
  'Abhijit Muhurta': 'The 8th of 15 daytime muhurtas, around local noon. Not used on Wednesdays.',
  'Brahma Muhurta': 'Pre-dawn period favoured for study and meditation.',
  'Dur Muhurta': 'Inauspicious muhurtas fixed by weekday.',
  Varjyam: 'Inauspicious ghatis within a nakshatra (traditional table).',
  'Amrit Kalam': 'Favourable ghatis within a nakshatra (traditional table).',
  Ayana: 'Sun’s northward (Uttarayana) or southward (Dakshinayana) course, sidereal.',
  Ritu: 'Season according to the lunar month.',
};

export function panchangSections(day: DayPanchang, c: DocCtx): DocSection[] {
  const { t, w } = makeFmt(day, c.hour12);
  const L = (en: string, hi: string) => (c.hi ? hi : en);
  const upto = (ms: number) => (c.hi ? `${t(ms)} तक` : `upto ${t(ms)}`);
  const list = <T extends { endMs: number; startMs: number; carriedOut: boolean }>(a: T[], name: (x: T) => string) =>
    a.filter((x) => x.startMs < day.nextSunriseMs).map((x) => `${name(x)} — ${t(x.startMs)} to ${t(x.endMs)}`).join('\n') || upto(day.nextSunriseMs);
  const r = (en: string, hi: string, value: string, tone?: DocRow['tone']): DocRow => ({ label: L(en, hi), value, tip: TIPS[en], tone });
  const masaName = c.masaSystem === 'amanta' ? L(day.masa.amantaEn, day.masa.amantaHi) : L(day.masa.purnimantaEn, day.masa.purnimantaHi);
  const reg = regionalDate(day, c.region);
  const tm = day.timings;
  return [
    { id: 'calendar', heading: L('Date & Calendar', 'दिनांक व संवत्'), rows: [
      r('Gregorian date', 'ग्रेगोरियन दिनांक', longDate(day.civil, c.hi)),
      r('Hindu date', 'हिन्दू तिथि', `${masaName} ${L(day.paksha, day.paksha === 'Shukla' ? 'शुक्ल' : 'कृष्ण')} ${L(day.tithiAtSunrise.en, day.tithiAtSunrise.hi)}, VS ${day.samvat.vikram}`),
      r('Vaar', 'वार', L(day.vaarEn, day.vaarHi)),
      r('Vikram Samvat', 'विक्रम संवत्', String(day.samvat.vikram)),
      r('Shaka Samvat', 'शक संवत्', `${day.samvat.shaka} (${day.samvat.samvatsara})`),
      r('Gujarati Samvat', 'गुजराती संवत्', String(day.samvat.gujarati)),
      r('Month (Purnimanta)', 'मास (पूर्णिमान्त)', L(day.masa.purnimantaEn, day.masa.purnimantaHi) + (day.masa.purnimantaAdhika ? ' (Adhika)' : '')),
      r('Month (Amanta)', 'मास (अमान्त)', L(day.masa.amantaEn, day.masa.amantaHi) + (day.masa.amantaAdhika ? ' (Adhika)' : '')),
      r('Paksha', 'पक्ष', L(`${day.paksha} Paksha`, day.paksha === 'Shukla' ? 'शुक्ल पक्ष' : 'कृष्ण पक्ष')),
      r('Ritu', 'ऋतु', L(day.ritu.en, day.ritu.hi)),
      r('Ayana', 'अयन', day.ayanaVedic),
      r(`${reg.region.name} calendar`, reg.region.native, `${reg.dayLabel} ${reg.month} ${reg.year}`),
    ] },
    { id: 'angas', heading: L('Panchang — the five limbs', 'पंचांग के पाँच अंग'), rows: [
      r('Tithi', 'तिथि', list(day.tithis, (x) => `${L(x.paksha, x.paksha === 'Shukla' ? 'शुक्ल' : 'कृष्ण')} ${L(x.en, x.hi)}`)),
      r('Nakshatra', 'नक्षत्र', list(day.nakshatras, (x) => `${L(x.en, x.hi)} (${L(x.lordEn, x.lordHi)})`)),
      r('Nakshatra Pada', 'नक्षत्र पद', list(day.padas, (x) => `${L(NAKSHATRA_EN[x.nakshatra]!, NAKSHATRA_HI[x.nakshatra]!)} ${x.pada}`)),
      r('Yoga', 'योग', list(day.yogas, (x) => L(x.en, x.hi))),
      r('Karana', 'करण', list(day.karanas, (x) => L(x.en, x.hi))),
      r('Vaar', 'वार', L(day.vaarEn, day.vaarHi)),
    ] },
    { id: 'sky', heading: L('Sun & Moon', 'सूर्य व चन्द्र'), rows: [
      r('Sunrise', 'सूर्योदय', t(day.sunriseMs)),
      r('Sunset', 'सूर्यास्त', t(day.sunsetMs)),
      r('Moonrise', 'चन्द्रोदय', t(day.moonriseMs)),
      r('Moonset', 'चन्द्रास्त', t(day.moonsetMs)),
      r('Moon Rashi', 'चन्द्र राशि', list(day.moonRashis, (x) => L(x.en, x.hi))),
      r('Sun Rashi', 'सूर्य राशि', L(RASHI_EN[day.sunRashi]!, RASHI_HI[day.sunRashi]!)),
      r('Surya Nakshatra', 'सूर्य नक्षत्र', L(NAKSHATRA_EN[day.sunNakshatra]!, NAKSHATRA_HI[day.sunNakshatra]!)),
      r('Day length', 'दिनमान', duration(tm.dinamanaMs)),
      r('Night length', 'रात्रिमान', duration(tm.ratrimanaMs)),
      r('Midday', 'मध्याह्न', t(tm.madhyahnaMs)),
    ] },
    { id: 'good', heading: L('Auspicious timings', 'शुभ समय'), rows: [
      r('Brahma Muhurta', 'ब्रह्म मुहूर्त', w(tm.brahma), 'good'),
      r('Pratah Sandhya', 'प्रातः सन्ध्या', w(tm.pratahSandhya), 'good'),
      r('Abhijit Muhurta', 'अभिजित मुहूर्त', w(tm.abhijit), 'good'),
      r('Vijaya Muhurta', 'विजय मुहूर्त', w(tm.vijaya), 'good'),
      r('Sayahna Sandhya', 'सायाह्न सन्ध्या', w(tm.sayahnaSandhya), 'good'),
      r('Nishita Muhurta', 'निशीथ मुहूर्त', w(tm.nishita), 'good'),
      r('Amrit Kalam', 'अमृत काल', day.amritKalam.map(w).join('\n') || 'None', 'good'),
    ] },
    { id: 'bad', heading: L('Inauspicious timings', 'अशुभ समय'), rows: [
      r('Rahu Kaal', 'राहु काल', w(tm.rahuKaal), 'bad'),
      r('Yamaganda', 'यमगण्ड', w(tm.yamaganda), 'bad'),
      r('Gulika Kaal', 'गुलिक काल', w(tm.gulika), 'bad'),
      r('Dur Muhurta', 'दुर्मुहूर्त', tm.durMuhurta.map(w).join('\n'), 'bad'),
      r('Varjyam', 'वर्ज्यम्', day.varjyam.map(w).join('\n') || 'None', 'bad'),
      r('Bhadra (Vishti)', 'भद्रा', day.bhadra.map(w).join('\n') || 'None', 'bad'),
    ] },
    { id: 'bala', heading: L('Chandrabalam & Tarabalam (at sunrise)', 'चन्द्रबल व ताराबल'), rows: [
      r('Chandrabalam for', 'चन्द्रबल', day.chandrabalam.map((i) => L(RASHI_EN[i]!, RASHI_HI[i]!)).join(', ')),
      r('Tarabalam for', 'ताराबल', day.tarabalam.map((i) => L(NAKSHATRA_EN[i]!, NAKSHATRA_HI[i]!)).join(', ')),
    ] },
  ];
}

const occText = (o: Occurrence, hi: boolean) => (hi ? o.hi : o.en);
const occNote = (o: Occurrence) => [o.gazetted ? 'Gazetted holiday' : '', o.approximate ? 'Subject to moon sighting' : ''].filter(Boolean).join(' · ');
const toEvent = (o: Occurrence, hi: boolean): DocEvent => ({ date: o.civil, title: occText(o, hi), description: [o.cat, occNote(o), o.note ?? ''].filter(Boolean).join(' · ') });

export function dayDoc(civil: CivilDate, c: DocCtx, mode: 'full' | 'compact' = 'full'): Doc {
  const day = computeDay(civil, c.place);
  const sections = panchangSections(day, c);
  const events = festivalsForYear(civil.y, c.place).filter((o) => o.key === civilKey(civil)).map((o) => toEvent(o, c.hi));
  if (events.length) sections.unshift({ id: 'fest', heading: c.hi ? 'पर्व व त्यौहार' : 'Festivals & observances', rows: events.map((e) => ({ label: e.title, value: e.description, tone: 'holiday' })) });
  return {
    file: `panchang-${civilKey(civil)}`,
    title: c.hi ? `दैनिक पंचांग — ${longDate(civil, true)}` : `Daily Panchang — ${longDate(civil)}`,
    subtitle: placeLine(c.place),
    sections: mode === 'compact' ? sections.filter((s) => ['fest', 'angas', 'sky', 'bad'].includes(s.id)) : sections,
    events: events.length ? events : [{ date: civil, title: `${day.tithiAtSunrise.paksha} ${day.tithiAtSunrise.en} · ${day.nakshatraAtSunrise.en}`, description: 'Daily panchang' }],
  };
}

export function monthDoc(y: number, m: number, c: DocCtx): Doc {
  const fest = festivalsForYear(y, c.place);
  const rows: string[][] = [];
  const tones: (DocRow['tone'] | undefined)[] = [];
  const events: DocEvent[] = [];
  for (let d = 1; d <= daysInMonth(y, m); d++) {
    const civil = { y, m, d };
    const day = computeDay(civil, c.place);
    const f = makeFmt(day, c.hour12);
    const occ = fest.filter((o) => o.key === day.key);
    const t = day.tithiAtSunrise;
    rows.push([
      `${d} ${WEEKDAYS_SHORT_EN[day.weekday]}`,
      `${c.hi ? t.hi : t.en} (${t.paksha === 'Shukla' ? 'S' : 'K'}) ${f.t(t.endMs)}`,
      c.hi ? day.nakshatraAtSunrise.hi : day.nakshatraAtSunrise.en,
      f.t(day.sunriseMs), f.t(day.sunsetMs), f.w(day.timings.rahuKaal),
      occ.map((o) => occText(o, c.hi)).join(', '),
    ]);
    tones.push(day.weekday === 0 || occ.some((o) => o.gazetted) ? 'holiday' : undefined);
    events.push(...occ.map((o) => toEvent(o, c.hi)));
  }
  const mid = computeDay({ y, m, d: 15 }, c.place);
  return {
    file: `panchang-${y}-${String(m).padStart(2, '0')}`,
    title: `${MONTHS_EN[m - 1]} ${y} — ${c.hi ? 'मासिक पंचांग' : 'Monthly Panchang'}`,
    subtitle: `${c.hi ? MASA_HI[mid.masa.purnimanta] : mid.masa.purnimantaEn} · VS ${mid.samvat.vikram} · Shaka ${mid.samvat.shaka} · ${placeLine(c.place)}`,
    landscape: true,
    sections: [{ id: 'month', heading: '', columns: ['Date', 'Tithi (upto)', 'Nakshatra', 'Sunrise', 'Sunset', 'Rahu Kaal', 'Festivals'], table: rows, tones }],
    events,
  };
}

export type ListKind = 'year' | 'festivals' | 'vrat' | 'holidays';
export function listDoc(kind: ListKind, y: number, c: DocCtx): Doc {
  const all = festivalsForYear(y, c.place);
  const pick = all.filter((o) =>
    kind === 'year' ? o.cat !== 'sankranti'
    : kind === 'vrat' ? o.cat === 'vrat'
    : kind === 'holidays' ? o.gazetted
    : !['vrat', 'sankranti'].includes(o.cat));
  const title = { year: 'Yearly Calendar', festivals: 'Festival List', vrat: 'Vrat & Upvas Calendar', holidays: 'Gazetted Holiday List' }[kind];
  const sections: DocSection[] = [];
  for (let m = 1; m <= 12; m++) {
    const rows = pick.filter((o) => o.civil.m === m);
    if (!rows.length) continue;
    sections.push({
      id: `m${m}`, heading: `${MONTHS_EN[m - 1]} ${y}`, columns: ['Date', 'Day', 'Observance', 'Category'],
      table: rows.map((o) => [shortDate(o.civil), WEEKDAYS_SHORT_EN[dayOfWeek(o.civil)]!, occText(o, c.hi) + (o.approximate ? ' *' : ''), o.gazetted ? `${o.cat} · gazetted` : o.cat]),
      tones: rows.map((o) => (o.gazetted ? 'holiday' : undefined)),
    });
  }
  if (pick.some((o) => o.approximate)) sections.push({ id: 'note', heading: '', note: '* Tabular Islamic date; observance follows local moon sighting and may differ by a day.' });
  return { file: `${kind}-${y}`, title: `${title} ${y}`, subtitle: placeLine(c.place), sections, events: pick.map((o) => toEvent(o, c.hi)) };
}

export function muhuratDoc(civil: CivilDate, c: DocCtx, days = 7): Doc {
  const rows: string[][] = [];
  const events: DocEvent[] = [];
  for (let i = 0; i < days; i++) {
    const d = computeDay(addDays(civil, i), c.place);
    const f = makeFmt(d, c.hour12);
    rows.push([`${shortDate(d.civil)} ${WEEKDAYS_SHORT_EN[d.weekday]}`, f.w(d.timings.brahma), f.w(d.timings.abhijit), f.w(d.timings.vijaya), f.w(d.timings.rahuKaal), f.w(d.timings.yamaganda), f.w(d.timings.gulika), d.timings.durMuhurta.map(f.w).join(', ')]);
    events.push({ date: d.civil, title: `Abhijit ${f.w(d.timings.abhijit)} · Rahu Kaal ${f.w(d.timings.rahuKaal)}`, description: 'Daily muhurat' });
  }
  return {
    file: `muhurat-${civilKey(civil)}`, title: `Muhurat — ${days} days from ${longDate(civil)}`, subtitle: placeLine(c.place), landscape: true,
    sections: [{ id: 'mu', heading: '', columns: ['Date', 'Brahma', 'Abhijit', 'Vijaya', 'Rahu Kaal', 'Yamaganda', 'Gulika', 'Dur Muhurta'], table: rows }],
    events,
  };
}

export function kundaliDoc(b: BirthInput, hi: boolean): Doc {
  const k = computeKundali(b);
  const all = [k.lagna, ...k.grahas];
  return {
    file: `kundali-${b.date}`,
    title: `${hi ? 'जन्म कुंडली' : 'Janma Kundali'}${b.name ? ` — ${b.name}` : ''}`,
    subtitle: `${b.date} ${b.time} (${b.tz}) · ${b.place ?? ''} ${b.lat.toFixed(4)}, ${b.lng.toFixed(4)} · Lahiri ${k.ayanamsa.toFixed(4)}°`,
    sections: [
      { id: 'grahas', heading: hi ? 'ग्रह स्थिति' : 'Planetary positions', columns: ['Graha', 'Rashi', 'Degree', 'Nakshatra (pada)', 'House', 'Motion'],
        table: all.map((g) => [hi ? g.hi : g.en, hi ? RASHI_HI[g.rashi]! : RASHI_EN[g.rashi]!, `${Math.floor(g.deg)}° ${Math.floor((g.deg % 1) * 60)}′`, `${hi ? NAKSHATRA_HI[g.nakshatra] : NAKSHATRA_EN[g.nakshatra]} (${g.pada})`, String(g.house), g.retro ? 'Retrograde' : 'Direct']) },
      { id: 'note', heading: '', note: 'Astronomical positions (sidereal, Lahiri ayanamsa; mean node for Rahu/Ketu; whole-sign houses). Astrological interpretation is a traditional belief system, not a scientific prediction.' },
    ],
    events: [],
  };
}

export { tithiName };
