export type SolarRule = 'tamil' | 'malayalam' | 'bengali' | 'sameDay';
export interface Region {
  id: string;
  name: string;
  native: string;
  lang: string;
  kind: 'amanta' | 'purnimanta' | 'solar';
  solarRule?: SolarRule;
  /** lunar: Chaitra-first; solar: Mesha-first */
  months: string[];
  era: 'vikram' | 'shaka' | 'gujarati' | 'kollam' | 'bangabda';
  note: string;
}

const HI = ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ़', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'];

export const REGIONS: Region[] = [
  { id: 'north', name: 'North Indian', native: 'विक्रम पंचांग', lang: 'hi', kind: 'purnimanta', era: 'vikram', months: HI,
    note: 'Purnimanta lunar months: each month ends on Purnima. Vikram Samvat begins at Chaitra Shukla Pratipada.' },
  { id: 'marathi', name: 'Marathi', native: 'मराठी दिनदर्शिका', lang: 'mr', kind: 'amanta', era: 'shaka',
    months: ['चैत्र', 'वैशाख', 'ज्येष्ठ', 'आषाढ', 'श्रावण', 'भाद्रपद', 'आश्विन', 'कार्तिक', 'मार्गशीर्ष', 'पौष', 'माघ', 'फाल्गुन'],
    note: 'Amanta lunar months (ending on Amavasya). The year starts on Gudi Padwa.' },
  { id: 'gujarati', name: 'Gujarati', native: 'ગુજરાતી પંચાંગ', lang: 'gu', kind: 'amanta', era: 'gujarati',
    months: ['ચૈત્ર', 'વૈશાખ', 'જેઠ', 'અષાઢ', 'શ્રાવણ', 'ભાદરવો', 'આસો', 'કારતક', 'માગશર', 'પોષ', 'મહા', 'ફાગણ'],
    note: 'Amanta months; the Gujarati Vikram year begins in Kartik, the day after Diwali.' },
  { id: 'telugu', name: 'Telugu', native: 'తెలుగు పంచాంగం', lang: 'te', kind: 'amanta', era: 'shaka',
    months: ['చైత్రం', 'వైశాఖం', 'జ్యేష్ఠం', 'ఆషాఢం', 'శ్రావణం', 'భాద్రపదం', 'ఆశ్వయుజం', 'కార్తీకం', 'మార్గశిరం', 'పుష్యం', 'మాఘం', 'ఫాల్గుణం'],
    note: 'Amanta lunar months with the 60-year Samvatsara name. The year starts on Ugadi.' },
  { id: 'kannada', name: 'Kannada', native: 'ಕನ್ನಡ ಪಂಚಾಂಗ', lang: 'kn', kind: 'amanta', era: 'shaka',
    months: ['ಚೈತ್ರ', 'ವೈಶಾಖ', 'ಜ್ಯೇಷ್ಠ', 'ಆಷಾಢ', 'ಶ್ರಾವಣ', 'ಭಾದ್ರಪದ', 'ಆಶ್ವಯುಜ', 'ಕಾರ್ತಿಕ', 'ಮಾರ್ಗಶಿರ', 'ಪುಷ್ಯ', 'ಮಾಘ', 'ಫಾಲ್ಗುಣ'],
    note: 'Amanta lunar months with the 60-year Samvatsara name. The year starts on Ugadi.' },
  { id: 'tamil', name: 'Tamil', native: 'தமிழ் நாட்காட்டி', lang: 'ta', kind: 'solar', solarRule: 'tamil', era: 'shaka',
    months: ['சித்திரை', 'வைகாசி', 'ஆனி', 'ஆடி', 'ஆவணி', 'புரட்டாசி', 'ஐப்பசி', 'கார்த்திகை', 'மார்கழி', 'தை', 'மாசி', 'பங்குனி'],
    note: 'Solar months. A month starts the same day if the Sun changes sign before sunset, otherwise the next day.' },
  { id: 'malayalam', name: 'Malayalam', native: 'കൊല്ലവർഷം', lang: 'ml', kind: 'solar', solarRule: 'malayalam', era: 'kollam',
    months: ['മേടം', 'ഇടവം', 'മിഥുനം', 'കർക്കടകം', 'ചിങ്ങം', 'കന്നി', 'തുലാം', 'വൃശ്ചികം', 'ധനു', 'മകരം', 'കുംഭം', 'മീനം'],
    note: 'Solar Kollam Era; the year begins with Chingam. A sankranti after mid-afternoon (aparahna) starts the month next day.' },
  { id: 'bengali', name: 'Bengali', native: 'বাংলা পঞ্জিকা', lang: 'bn', kind: 'solar', solarRule: 'bengali', era: 'bangabda',
    months: ['বৈশাখ', 'জ্যৈষ্ঠ', 'আষাঢ়', 'শ্রাবণ', 'ভাদ্র', 'আশ্বিন', 'কার্তিক', 'অগ্রহায়ণ', 'পৌষ', 'মাঘ', 'ফাল্গুন', 'চৈত্র'],
    note: 'Solar months (West Bengal panjika convention): the month starts the day after the sankranti. Bangladesh uses a different, fixed civil calendar.' },
  { id: 'odia', name: 'Odia', native: 'ଓଡ଼ିଆ ପଞ୍ଜିକା', lang: 'or', kind: 'solar', solarRule: 'sameDay', era: 'shaka',
    months: ['ମେଷ', 'ବୃଷ', 'ମିଥୁନ', 'କର୍କଟ', 'ସିଂହ', 'କନ୍ୟା', 'ତୁଳା', 'ବିଛା', 'ଧନୁ', 'ମକର', 'କୁମ୍ଭ', 'ମୀନ'],
    note: 'Solar months starting on the day of the sankranti.' },
  { id: 'punjabi', name: 'Punjabi', native: 'ਪੰਜਾਬੀ ਜੰਤਰੀ', lang: 'pa', kind: 'solar', solarRule: 'sameDay', era: 'vikram',
    months: ['ਵੈਸਾਖ', 'ਜੇਠ', 'ਹਾੜ', 'ਸਾਵਣ', 'ਭਾਦੋਂ', 'ਅੱਸੂ', 'ਕੱਤਕ', 'ਮੱਘਰ', 'ਪੋਹ', 'ਮਾਘ', 'ਫੱਗਣ', 'ਚੇਤ'],
    note: 'Traditional solar (Bikrami) months from each sankranti. The fixed-date Nanakshahi calendar is different.' },
];

export const regionById = (id: string) => REGIONS.find((r) => r.id === id) ?? REGIONS[0]!;
