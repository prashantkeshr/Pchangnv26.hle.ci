export type ChoghadiyaName = 'Amrit' | 'Shubh' | 'Labh' | 'Char' | 'Rog' | 'Kaal' | 'Udveg';
export type ChoghadiyaQuality = 'very-auspicious' | 'auspicious' | 'neutral' | 'inauspicious';

export interface ChoghadiyaSlot {
  name: ChoghadiyaName;
  nameHi: string;
  quality: ChoghadiyaQuality;
  planet: string;
  planetHi: string;
  color: string;
  start: Date;
  end: Date;
  isDay: boolean;
  index: number;
}

export interface HoraSlot {
  planet: string;
  planetHi: string;
  planetSymbol: string;
  quality: ChoghadiyaQuality;
  color: string;
  start: Date;
  end: Date;
  hourIndex: number; // 0-23
}

const CHOGHADIYA_META: Record<ChoghadiyaName, { nameHi: string; quality: ChoghadiyaQuality; planet: string; planetHi: string; color: string }> = {
  Amrit: { nameHi: 'अमृत', quality: 'very-auspicious', planet: 'Moon', planetHi: 'चन्द्र', color: '#4ade80' },
  Shubh: { nameHi: 'शुभ',  quality: 'auspicious',      planet: 'Jupiter', planetHi: 'बृहस्पति', color: '#facc15' },
  Labh:  { nameHi: 'लाभ',  quality: 'auspicious',      planet: 'Mercury', planetHi: 'बुध',  color: '#34d399' },
  Char:  { nameHi: 'चर',   quality: 'neutral',          planet: 'Venus',   planetHi: 'शुक्र', color: '#a78bfa' },
  Rog:   { nameHi: 'रोग',  quality: 'inauspicious',     planet: 'Mars',    planetHi: 'मंगल', color: '#f87171' },
  Kaal:  { nameHi: 'काल',  quality: 'inauspicious',     planet: 'Saturn',  planetHi: 'शनि', color: '#94a3b8' },
  Udveg: { nameHi: 'उद्वेग', quality: 'inauspicious',   planet: 'Sun',     planetHi: 'सूर्य', color: '#fb923c' },
};

// Day choghadiya sequence starting planet per weekday (0=Sun … 6=Sat)
const DAY_SEQ: ChoghadiyaName[][] = [
  ['Udveg', 'Char',  'Labh',  'Amrit', 'Kaal',  'Shubh', 'Rog',   'Udveg'],  // Sun
  ['Amrit', 'Kaal',  'Shubh', 'Rog',   'Udveg', 'Char',  'Labh',  'Amrit'],  // Mon
  ['Rog',   'Udveg', 'Char',  'Labh',  'Amrit', 'Kaal',  'Shubh', 'Rog'],    // Tue
  ['Labh',  'Amrit', 'Kaal',  'Shubh', 'Rog',   'Udveg', 'Char',  'Labh'],   // Wed
  ['Shubh', 'Rog',   'Udveg', 'Char',  'Labh',  'Amrit', 'Kaal',  'Shubh'],  // Thu
  ['Char',  'Labh',  'Amrit', 'Kaal',  'Shubh', 'Rog',   'Udveg', 'Char'],   // Fri
  ['Kaal',  'Shubh', 'Rog',   'Udveg', 'Char',  'Labh',  'Amrit', 'Kaal'],   // Sat
];

const NIGHT_SEQ: ChoghadiyaName[][] = [
  ['Shubh', 'Amrit', 'Char',  'Rog',   'Kaal',  'Labh',  'Udveg', 'Shubh'], // Sun
  ['Char',  'Rog',   'Kaal',  'Labh',  'Udveg', 'Shubh', 'Amrit', 'Char'],  // Mon
  ['Kaal',  'Labh',  'Udveg', 'Shubh', 'Amrit', 'Char',  'Rog',   'Kaal'],  // Tue
  ['Udveg', 'Shubh', 'Amrit', 'Char',  'Rog',   'Kaal',  'Labh',  'Udveg'], // Wed
  ['Amrit', 'Char',  'Rog',   'Kaal',  'Labh',  'Udveg', 'Shubh', 'Amrit'], // Thu
  ['Rog',   'Kaal',  'Labh',  'Udveg', 'Shubh', 'Amrit', 'Char',  'Rog'],   // Fri
  ['Labh',  'Udveg', 'Shubh', 'Amrit', 'Char',  'Rog',   'Kaal',  'Labh'],  // Sat
];

export function getChoghadiyas(date: Date, sunrise: Date, sunset: Date, nextSunrise: Date): ChoghadiyaSlot[] {
  const dow = date.getDay();
  const daySeq = DAY_SEQ[dow]!;
  const nightSeq = NIGHT_SEQ[dow]!;

  const dayLen = (sunset.getTime() - sunrise.getTime()) / 8;
  const nightLen = (nextSunrise.getTime() - sunset.getTime()) / 8;

  const slots: ChoghadiyaSlot[] = [];

  for (let i = 0; i < 8; i++) {
    const name = daySeq[i]!;
    const meta = CHOGHADIYA_META[name];
    slots.push({
      name,
      ...meta,
      start: new Date(sunrise.getTime() + dayLen * i),
      end: new Date(sunrise.getTime() + dayLen * (i + 1)),
      isDay: true,
      index: i,
    });
  }

  for (let i = 0; i < 8; i++) {
    const name = nightSeq[i]!;
    const meta = CHOGHADIYA_META[name];
    slots.push({
      name,
      ...meta,
      start: new Date(sunset.getTime() + nightLen * i),
      end: new Date(sunset.getTime() + nightLen * (i + 1)),
      isDay: false,
      index: i,
    });
  }

  return slots;
}

export function getCurrentChoghadiya(slots: ChoghadiyaSlot[], now: Date): ChoghadiyaSlot | null {
  return slots.find((s) => now >= s.start && now < s.end) ?? null;
}

// ── Hora (Planetary Hours) ──────────────────────────────────────────────────

interface HoraPlanet { name: string; nameHi: string; symbol: string; quality: ChoghadiyaQuality; color: string }

// Chaldean order (day ruler → next hour → next)
const HORA_PLANETS: HoraPlanet[] = [
  { name: 'Sun',     nameHi: 'सूर्य',       symbol: '☉', quality: 'neutral',          color: '#fb923c' },
  { name: 'Venus',   nameHi: 'शुक्र',       symbol: '♀', quality: 'auspicious',       color: '#a78bfa' },
  { name: 'Mercury', nameHi: 'बुध',         symbol: '☿', quality: 'auspicious',       color: '#34d399' },
  { name: 'Moon',    nameHi: 'चन्द्र',      symbol: '☽', quality: 'very-auspicious',  color: '#e2e8f0' },
  { name: 'Saturn',  nameHi: 'शनि',         symbol: '♄', quality: 'inauspicious',     color: '#94a3b8' },
  { name: 'Jupiter', nameHi: 'बृहस्पति',   symbol: '♃', quality: 'auspicious',       color: '#facc15' },
  { name: 'Mars',    nameHi: 'मंगल',        symbol: '♂', quality: 'inauspicious',     color: '#f87171' },
];

// First hour index (into HORA_PLANETS) per weekday
const HORA_START = [0, 3, 6, 2, 5, 1, 4]; // Sun Mon Tue Wed Thu Fri Sat

export function getHoras(date: Date, sunrise: Date): HoraSlot[] {
  const dow = date.getDay();
  const startIdx = HORA_START[dow]!;
  const hourMs = 60 * 60 * 1000;

  // Horas start at sunrise; hour 0 = sunrise, hour 23 = sunrise + 23h
  const horas: HoraSlot[] = [];
  for (let i = 0; i < 24; i++) {
    const pIdx = (startIdx + i) % 7;
    const planet = HORA_PLANETS[pIdx]!;
    horas.push({
      planet: planet.name,
      planetHi: planet.nameHi,
      planetSymbol: planet.symbol,
      quality: planet.quality,
      color: planet.color,
      start: new Date(sunrise.getTime() + hourMs * i),
      end: new Date(sunrise.getTime() + hourMs * (i + 1)),
      hourIndex: i,
    });
  }
  return horas;
}

export function getCurrentHora(horas: HoraSlot[], now: Date): HoraSlot | null {
  return horas.find((h) => now >= h.start && now < h.end) ?? null;
}

export function qualityLabel(q: ChoghadiyaQuality): string {
  switch (q) {
    case 'very-auspicious': return 'Very Auspicious';
    case 'auspicious':      return 'Auspicious';
    case 'neutral':         return 'Neutral';
    case 'inauspicious':    return 'Inauspicious';
  }
}
