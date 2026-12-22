export interface RashiInfo {
  index: number;
  sanskrit: string;
  hindi: string;
  western: string;
  symbolEn: string;
  symbolHi: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  quality: 'Movable' | 'Fixed' | 'Dual';
  lord: { en: string; hi: string };
  startDeg: number;
}

type Row = [string, string, string, string, string, [string, string]];

const ROWS: Row[] = [
  ['Mesha', 'मेष', 'Aries', 'Ram', 'मेढ़ा', ['Mars', 'मंगल']],
  ['Vrishabha', 'वृषभ', 'Taurus', 'Bull', 'बैल', ['Venus', 'शुक्र']],
  ['Mithuna', 'मिथुन', 'Gemini', 'Twins (couple)', 'युगल', ['Mercury', 'बुध']],
  ['Karka', 'कर्क', 'Cancer', 'Crab', 'केकड़ा', ['Moon', 'चन्द्र']],
  ['Simha', 'सिंह', 'Leo', 'Lion', 'सिंह', ['Sun', 'सूर्य']],
  ['Kanya', 'कन्या', 'Virgo', 'Maiden', 'कन्या', ['Mercury', 'बुध']],
  ['Tula', 'तुला', 'Libra', 'Balance scales', 'तराजू', ['Venus', 'शुक्र']],
  ['Vrischika', 'वृश्चिक', 'Scorpio', 'Scorpion', 'बिच्छू', ['Mars', 'मंगल']],
  ['Dhanu', 'धनु', 'Sagittarius', 'Archer', 'धनुर्धर', ['Jupiter', 'गुरु']],
  ['Makara', 'मकर', 'Capricorn', 'Sea-goat (makara)', 'मकर', ['Saturn', 'शनि']],
  ['Kumbha', 'कुंभ', 'Aquarius', 'Water-bearer', 'घट-धारी', ['Saturn', 'शनि']],
  ['Meena', 'मीन', 'Pisces', 'Two fish', 'मीन-युगल', ['Jupiter', 'गुरु']],
];

const ELEMENTS = ['Fire', 'Earth', 'Air', 'Water'] as const;
const QUALITIES = ['Movable', 'Fixed', 'Dual'] as const;

export const RASHI_DATA: RashiInfo[] = ROWS.map(([sanskrit, hindi, western, symbolEn, symbolHi, lord], index) => ({
  index,
  sanskrit,
  hindi,
  western,
  symbolEn,
  symbolHi,
  element: ELEMENTS[index % 4]!,
  quality: QUALITIES[index % 3]!,
  lord: { en: lord[0], hi: lord[1] },
  startDeg: index * 30,
}));
