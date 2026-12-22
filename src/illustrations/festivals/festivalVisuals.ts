export type FestivalCategory =
  | 'national' | 'hindu' | 'regional' | 'islamic' | 'christian' | 'sikh' | 'buddhist' | 'jain' | 'astro' | 'vrat';

export type ArtKey = string;

export interface FestivalVisual {
  label: string;
  labelHi: string;
  category: FestivalCategory;
  art: ArtKey;
  accent: string;
  alias?: boolean;
}

const v = (
  label: string,
  labelHi: string,
  category: FestivalCategory,
  art: ArtKey,
  accent: string,
  alias = false,
): FestivalVisual => ({ label, labelHi, category, art, accent, ...(alias ? { alias } : {}) });

const NAT = 'var(--ev-national, #1F6B44)';
const SAF = 'var(--k-saffron, #B9631A)';
const VER = 'var(--k-vermilion, #A92D1D)';
const IND = 'var(--k-indigo, #27356D)';
const PLM = 'var(--k-plum, #6A2F6B)';
const GRN = 'var(--k-green, #2F6B3F)';
const TEA = 'var(--k-teal, #1C6B6C)';
const GLD = 'var(--k-gold, #8F6A27)';
const BLU = 'var(--k-blue, #36579B)';

export const FESTIVAL_VISUALS: Record<string, FestivalVisual> = {
  'republic-day': v('Republic Day', 'गणतंत्र दिवस', 'national', 'republic-day', NAT),
  'independence-day': v('Independence Day', 'स्वतंत्रता दिवस', 'national', 'independence-day', NAT),
  'gandhi-jayanti': v('Gandhi Jayanti', 'गांधी जयंती', 'national', 'gandhi-jayanti', NAT),
  diwali: v('Diwali', 'दीपावली', 'hindu', 'diwali', SAF),
  dhanteras: v('Dhanteras', 'धनतेरस', 'hindu', 'dhanteras', GLD),
  holi: v('Holi', 'होली', 'hindu', 'holi', VER),
  navratri: v('Navratri', 'नवरात्रि', 'hindu', 'navratri', VER),
  'durga-puja': v('Durga Puja', 'दुर्गा पूजा', 'hindu', 'durga-puja', VER),
  dussehra: v('Dussehra', 'दशहरा', 'hindu', 'dussehra', SAF),
  chhath: v('Chhath Puja', 'छठ पूजा', 'regional', 'chhath', SAF),
  'makar-sankranti': v('Makar Sankranti', 'मकर संक्रांति', 'hindu', 'makar-sankranti', SAF),
  pongal: v('Pongal', 'पोंगल', 'regional', 'pongal', SAF),
  onam: v('Onam', 'ओणम', 'regional', 'onam', PLM),
  lohri: v('Lohri', 'लोहड़ी', 'regional', 'lohri', VER),
  baisakhi: v('Baisakhi', 'बैसाखी', 'sikh', 'baisakhi', GLD),
  ugadi: v('Ugadi', 'उगादी', 'regional', 'ugadi', GRN),
  'gudi-padwa': v('Gudi Padwa', 'गुड़ी पड़वा', 'regional', 'ugadi', GRN),
  eid: v('Eid', 'ईद', 'islamic', 'eid', TEA),
  christmas: v('Christmas', 'क्रिसमस', 'christian', 'christmas', 'var(--ev-christian, #8A2A52)'),
  'good-friday': v('Good Friday', 'गुड फ्राइडे', 'christian', 'good-friday', 'var(--ev-christian, #8A2A52)'),
  'buddha-purnima': v('Buddha Purnima', 'बुद्ध पूर्णिमा', 'buddhist', 'buddha-purnima', 'var(--ev-buddhist, #0F6C8C)'),
  'mahavir-jayanti': v('Mahavir Jayanti', 'महावीर जयंती', 'jain', 'mahavir-jayanti', 'var(--ev-jain, #A8660A)'),
  'guru-nanak-jayanti': v('Guru Nanak Jayanti', 'गुरु नानक जयंती', 'sikh', 'guru-nanak-jayanti', 'var(--ev-sikh, #4A3B9A)'),
  'ganesh-chaturthi': v('Ganesh Chaturthi', 'गणेश चतुर्थी', 'hindu', 'ganesh-chaturthi', SAF),
  'raksha-bandhan': v('Raksha Bandhan', 'रक्षा बंधन', 'hindu', 'raksha-bandhan', VER),
  janmashtami: v('Janmashtami', 'जन्माष्टमी', 'hindu', 'janmashtami', BLU),
  'ram-navami': v('Ram Navami', 'राम नवमी', 'hindu', 'ram-navami', SAF),
  'hanuman-jayanti': v('Hanuman Jayanti', 'हनुमान जयंती', 'hindu', 'hanuman-jayanti', VER),
  'maha-shivaratri': v('Maha Shivaratri', 'महा शिवरात्रि', 'hindu', 'maha-shivaratri', IND),
  'guru-purnima': v('Guru Purnima', 'गुरु पूर्णिमा', 'hindu', 'guru-purnima', GLD),
  'vasant-panchami': v('Vasant Panchami', 'वसंत पंचमी', 'hindu', 'vasant-panchami', GLD),
  ekadashi: v('Ekadashi', 'एकादशी', 'vrat', 'ekadashi', GRN),
  purnima: v('Purnima', 'पूर्णिमा', 'vrat', 'purnima', GLD),
  amavasya: v('Amavasya', 'अमावस्या', 'vrat', 'amavasya', IND),
  'sankashti-chaturthi': v('Sankashti Chaturthi', 'संकष्टी चतुर्थी', 'vrat', 'sankashti-chaturthi', SAF),
  'karwa-chauth': v('Karwa Chauth', 'करवा चौथ', 'hindu', 'karwa-chauth', VER),
  'bhai-dooj': v('Bhai Dooj', 'भाई दूज', 'hindu', 'bhai-dooj', VER),
  'rath-yatra': v('Rath Yatra', 'रथ यात्रा', 'regional', 'rath-yatra', VER),
  'solar-eclipse': v('Solar Eclipse', 'सूर्य ग्रहण', 'astro', 'solar-eclipse', BLU),
  'lunar-eclipse': v('Lunar Eclipse', 'चंद्र ग्रहण', 'astro', 'lunar-eclipse', BLU),

  // category fallbacks
  national: v('National holiday', 'राष्ट्रीय अवकाश', 'national', 'national', NAT),
  hindu: v('Hindu festival', 'हिंदू पर्व', 'hindu', 'hindu', SAF),
  regional: v('Regional festival', 'क्षेत्रीय पर्व', 'regional', 'regional', PLM),
  islamic: v('Islamic observance', 'इस्लामी पर्व', 'islamic', 'eid', TEA),
  christian: v('Christian observance', 'ईसाई पर्व', 'christian', 'christian', 'var(--ev-christian, #8A2A52)'),
  sikh: v('Sikh observance', 'सिख पर्व', 'sikh', 'guru-nanak-jayanti', 'var(--ev-sikh, #4A3B9A)'),
  buddhist: v('Buddhist observance', 'बौद्ध पर्व', 'buddhist', 'buddha-purnima', 'var(--ev-buddhist, #0F6C8C)'),
  jain: v('Jain observance', 'जैन पर्व', 'jain', 'mahavir-jayanti', 'var(--ev-jain, #A8660A)'),
  generic: v('Observance', 'पर्व', 'hindu', 'generic', GLD),

  // aliases (spellings and ids used elsewhere in the app)
  'maha-shivratri': v('Maha Shivaratri', 'महा शिवरात्रि', 'hindu', 'maha-shivaratri', IND, true),
  'eid-ul-fitr': v('Eid ul-Fitr', 'ईद उल-फ़ित्र', 'islamic', 'eid', TEA, true),
  'eid-ul-adha': v('Eid ul-Adha', 'ईद उल-अज़हा', 'islamic', 'eid', TEA, true),
  'navratri-start': v('Navratri', 'नवरात्रि', 'hindu', 'navratri', VER, true),
  'makar-sankranti-uttarayan': v('Uttarayan', 'उत्तरायण', 'regional', 'makar-sankranti', SAF, true),
  'purnima-vrat': v('Purnima', 'पूर्णिमा', 'vrat', 'purnima', GLD, true),
  'amavasya-vrat': v('Amavasya', 'अमावस्या', 'vrat', 'amavasya', IND, true),
};

export const FESTIVAL_IDS: string[] = Object.keys(FESTIVAL_VISUALS);

export function visualForFestival(id: string, category?: string): FestivalVisual {
  const key = (id || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  const hit = FESTIVAL_VISUALS[key];
  if (hit) return hit;
  const cat = (category || '').toLowerCase();
  const byCat = FESTIVAL_VISUALS[cat];
  if (byCat) return byCat;
  return FESTIVAL_VISUALS.generic!;
}
