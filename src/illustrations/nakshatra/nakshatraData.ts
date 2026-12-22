export interface Bilingual {
  en: string;
  hi: string;
}

export type Gana = 'Deva' | 'Manushya' | 'Rakshasa';

export interface NakshatraInfo {
  index: number;
  name: string;
  hindi: string;
  symbolEn: string;
  symbolNote: string;
  deity: Bilingual;
  lord: Bilingual;
  gana: Gana;
  startDeg: number;
  rashiSpan: string;
}

const NAMES: [string, string][] = [
  ['Ashwini', 'अश्विनी'],
  ['Bharani', 'भरणी'],
  ['Krittika', 'कृत्तिका'],
  ['Rohini', 'रोहिणी'],
  ['Mrigashira', 'मृगशिरा'],
  ['Ardra', 'आर्द्रा'],
  ['Punarvasu', 'पुनर्वसु'],
  ['Pushya', 'पुष्य'],
  ['Ashlesha', 'आश्लेषा'],
  ['Magha', 'मघा'],
  ['Purva Phalguni', 'पूर्वा फाल्गुनी'],
  ['Uttara Phalguni', 'उत्तरा फाल्गुनी'],
  ['Hasta', 'हस्त'],
  ['Chitra', 'चित्रा'],
  ['Swati', 'स्वाति'],
  ['Vishakha', 'विशाखा'],
  ['Anuradha', 'अनुराधा'],
  ['Jyeshtha', 'ज्येष्ठा'],
  ['Mula', 'मूल'],
  ['Purva Ashadha', 'पूर्वाषाढ़ा'],
  ['Uttara Ashadha', 'उत्तराषाढ़ा'],
  ['Shravana', 'श्रवण'],
  ['Dhanishta', 'धनिष्ठा'],
  ['Shatabhisha', 'शतभिषा'],
  ['Purva Bhadrapada', 'पूर्वा भाद्रपद'],
  ['Uttara Bhadrapada', 'उत्तरा भाद्रपद'],
  ['Revati', 'रेवती'],
];

const DEITIES: Bilingual[] = [
  { en: 'Ashwini Kumaras', hi: 'अश्विनी कुमार' },
  { en: 'Yama', hi: 'यम' },
  { en: 'Agni', hi: 'अग्नि' },
  { en: 'Brahma (Prajapati)', hi: 'ब्रह्मा (प्रजापति)' },
  { en: 'Soma (Chandra)', hi: 'सोम (चन्द्र)' },
  { en: 'Rudra', hi: 'रुद्र' },
  { en: 'Aditi', hi: 'अदिति' },
  { en: 'Brihaspati', hi: 'बृहस्पति' },
  { en: 'Sarpa (the Nagas)', hi: 'सर्प (नाग)' },
  { en: 'Pitris', hi: 'पितृ' },
  { en: 'Bhaga', hi: 'भग' },
  { en: 'Aryaman', hi: 'अर्यमा' },
  { en: 'Savitar', hi: 'सविता' },
  { en: 'Tvashtar (Vishvakarma)', hi: 'त्वष्टा (विश्वकर्मा)' },
  { en: 'Vayu', hi: 'वायु' },
  { en: 'Indragni', hi: 'इन्द्राग्नि' },
  { en: 'Mitra', hi: 'मित्र' },
  { en: 'Indra', hi: 'इन्द्र' },
  { en: 'Nirriti', hi: 'निऋति' },
  { en: 'Apas', hi: 'आपः' },
  { en: 'Vishvadevas', hi: 'विश्वेदेवा' },
  { en: 'Vishnu', hi: 'विष्णु' },
  { en: 'Vasus', hi: 'वसु' },
  { en: 'Varuna', hi: 'वरुण' },
  { en: 'Aja Ekapada', hi: 'अज एकपाद' },
  { en: 'Ahir Budhnya', hi: 'अहिर्बुध्न्य' },
  { en: 'Pushan', hi: 'पूषा' },
];

const LORDS: Bilingual[] = [
  { en: 'Ketu', hi: 'केतु' },
  { en: 'Venus', hi: 'शुक्र' },
  { en: 'Sun', hi: 'सूर्य' },
  { en: 'Moon', hi: 'चन्द्र' },
  { en: 'Mars', hi: 'मंगल' },
  { en: 'Rahu', hi: 'राहु' },
  { en: 'Jupiter', hi: 'गुरु' },
  { en: 'Saturn', hi: 'शनि' },
  { en: 'Mercury', hi: 'बुध' },
];

const SYMBOLS: [string, string][] = [
  ['Horse’s head', ''],
  ['Yoni', 'Depicted abstractly as the vesica form.'],
  ['Razor / flame', 'The blade is drawn flame-shaped to hold both readings.'],
  ['Ox-cart (chariot)', ''],
  ['Deer’s head', ''],
  ['Teardrop', 'Some sources give a human head or a diamond.'],
  ['Bow and quiver', ''],
  ['Flower bud', 'Others give the cow’s udder or an arrow.'],
  ['Coiled serpent', ''],
  ['Royal throne', ''],
  ['Front legs of a bed', 'Some sources say hammock.'],
  ['Back legs of a bed', 'Some sources say hammock.'],
  ['Open hand', ''],
  ['Bright jewel', 'Sometimes given as a pearl.'],
  ['Swaying sprout', 'Some sources say coral.'],
  ['Triumphal arch (torana)', 'Some sources say a potter’s wheel.'],
  ['Lotus', 'Some sources say a triumphal archway.'],
  ['Parasol and amulet', 'Also given as a circular earring.'],
  ['Tied bunch of roots', 'Some sources say an elephant goad.'],
  ['Winnowing fan', 'Some sources say an elephant tusk.'],
  ['Elephant tusks', 'Some sources say the planks of a bed.'],
  ['Ear', 'Some sources say three footprints.'],
  ['Drum (damaru)', ''],
  ['Empty circle', 'Hundred healers: drawn with a ring of blossoms.'],
  ['Sword', 'Some sources say the front of a funeral cot.'],
  ['Cot (charpoy)', 'Some sources say the back of a funeral cot or twins.'],
  ['Fish', 'Some sources say a drum.'],
];

const GANA: Gana[] = [
  'Deva', 'Manushya', 'Rakshasa', 'Manushya', 'Deva', 'Manushya', 'Deva', 'Deva', 'Rakshasa',
  'Rakshasa', 'Manushya', 'Manushya', 'Deva', 'Rakshasa', 'Deva', 'Rakshasa', 'Deva',
  'Rakshasa', 'Rakshasa', 'Manushya', 'Manushya', 'Deva', 'Rakshasa', 'Rakshasa', 'Manushya',
  'Manushya', 'Deva',
];

const RASHI = [
  'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya',
  'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena',
];

function dm(deg: number): string {
  const total = Math.round(deg * 60);
  const d = Math.floor(total / 60) % 30;
  const m = total % 60;
  return `${d}°${String(m).padStart(2, '0')}′`;
}

function rashiSpan(i: number): string {
  const start = (i * 360) / 27;
  const end = ((i + 1) * 360) / 27;
  const sr = Math.floor(start / 30 + 1e-9);
  const er = Math.floor((end - 1e-9) / 30);
  const endDeg = end - er * 30;
  if (sr === er) return `${dm(start - sr * 30)} – ${dm(endDeg)} ${RASHI[sr]}`;
  return `${dm(start - sr * 30)} ${RASHI[sr]} – ${dm(endDeg)} ${RASHI[er]}`;
}

export const NAKSHATRA_DATA: NakshatraInfo[] = NAMES.map(([name, hindi], i) => ({
  index: i,
  name,
  hindi,
  symbolEn: SYMBOLS[i]![0],
  symbolNote: `Traditions vary. ${SYMBOLS[i]![1]}`.trim(),
  deity: DEITIES[i]!,
  lord: LORDS[i % 9]!,
  gana: GANA[i]!,
  startDeg: i * (360 / 27),
  rashiSpan: rashiSpan(i),
}));
