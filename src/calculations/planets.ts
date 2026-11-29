import * as Astronomy from 'astronomy-engine';

export interface PlanetPosition {
  name: string;
  nameHi: string;
  symbol: string;
  color: string;
  longitude: number;      // sidereal ecliptic longitude 0–360
  rashi: string;
  rashiHi: string;
  rashiSymbol: string;
  degree: number;         // degree within rashi 0–30
  minute: number;         // arc-minute within degree
  isRetrograde: boolean;
  status: string;         // exalted / debilitated / own / friendly / neutral
  statusColor: string;
}

const LAHIRI_AYANAMSA = 24.11;

const RASHIS = [
  { name: 'Aries',       nameHi: 'मेष',     symbol: '♈' },
  { name: 'Taurus',      nameHi: 'वृषभ',    symbol: '♉' },
  { name: 'Gemini',      nameHi: 'मिथुन',   symbol: '♊' },
  { name: 'Cancer',      nameHi: 'कर्क',    symbol: '♋' },
  { name: 'Leo',         nameHi: 'सिंह',    symbol: '♌' },
  { name: 'Virgo',       nameHi: 'कन्या',   symbol: '♍' },
  { name: 'Libra',       nameHi: 'तुला',    symbol: '♎' },
  { name: 'Scorpio',     nameHi: 'वृश्चिक', symbol: '♏' },
  { name: 'Sagittarius', nameHi: 'धनु',     symbol: '♐' },
  { name: 'Capricorn',   nameHi: 'मकर',     symbol: '♑' },
  { name: 'Aquarius',    nameHi: 'कुम्भ',   symbol: '♒' },
  { name: 'Pisces',      nameHi: 'मीन',     symbol: '♓' },
];

// Exaltation/debilitation rashi index (0-based) per planet
// [exalt_rashi, debil_rashi, own_rashi[]]
const PLANET_DIGNITY: Record<string, { exalt: number; debil: number; own: number[] }> = {
  Sun:     { exalt: 0,  debil: 6,  own: [4] },
  Moon:    { exalt: 1,  debil: 7,  own: [3] },
  Mars:    { exalt: 9,  debil: 3,  own: [0, 7] },
  Mercury: { exalt: 5,  debil: 11, own: [2, 5] },
  Jupiter: { exalt: 3,  debil: 9,  own: [8, 11] },
  Venus:   { exalt: 11, debil: 5,  own: [1, 6] },
  Saturn:  { exalt: 6,  debil: 0,  own: [9, 10] },
  Rahu:    { exalt: 1,  debil: 7,  own: [10] },
  Ketu:    { exalt: 7,  debil: 1,  own: [8] },
};

function getDignityStatus(planet: string, rashiIdx: number): { status: string; color: string } {
  const d = PLANET_DIGNITY[planet];
  if (!d) return { status: '', color: '' };
  if (rashiIdx === d.exalt)                return { status: 'Exalted',     color: '#4ade80' };
  if (rashiIdx === d.debil)                return { status: 'Debilitated', color: '#f87171' };
  if (d.own.includes(rashiIdx))            return { status: 'Own Sign',    color: '#facc15' };
  return { status: '', color: '' };
}

function eclipticLongitude(body: Astronomy.Body, time: Astronomy.AstroTime): number {
  const vec = Astronomy.GeoVector(body, time, true);
  const ecl = Astronomy.Ecliptic(vec);
  return ecl.elon;
}

function toSidereal(tropical: number): number {
  let sid = tropical - LAHIRI_AYANAMSA;
  if (sid < 0) sid += 360;
  if (sid >= 360) sid -= 360;
  return sid;
}

function isRetrograde(body: Astronomy.Body, time: Astronomy.AstroTime): boolean {
  const dt = 1 / 24;
  try {
    const lon1 = eclipticLongitude(body, time);
    const timePlus = new Astronomy.AstroTime(time.ut + dt);
    const lon2 = eclipticLongitude(body, timePlus);
    let diff = lon2 - lon1;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    return diff < 0;
  } catch {
    return false;
  }
}

const PLANET_DEFS: Array<{ name: string; nameHi: string; symbol: string; color: string; body: Astronomy.Body | 'Rahu' | 'Ketu' }> = [
  { name: 'Sun',     nameHi: 'सूर्य',       symbol: '☉', color: '#fb923c', body: Astronomy.Body.Sun },
  { name: 'Moon',    nameHi: 'चन्द्र',      symbol: '☽', color: '#e2e8f0', body: Astronomy.Body.Moon },
  { name: 'Mercury', nameHi: 'बुध',         symbol: '☿', color: '#34d399', body: Astronomy.Body.Mercury },
  { name: 'Venus',   nameHi: 'शुक्र',       symbol: '♀', color: '#a78bfa', body: Astronomy.Body.Venus },
  { name: 'Mars',    nameHi: 'मंगल',        symbol: '♂', color: '#f87171', body: Astronomy.Body.Mars },
  { name: 'Jupiter', nameHi: 'बृहस्पति',   symbol: '♃', color: '#facc15', body: Astronomy.Body.Jupiter },
  { name: 'Saturn',  nameHi: 'शनि',         symbol: '♄', color: '#94a3b8', body: Astronomy.Body.Saturn },
  { name: 'Rahu',    nameHi: 'राहु',        symbol: '☊', color: '#c084fc', body: 'Rahu' },
  { name: 'Ketu',    nameHi: 'केतु',        symbol: '☋', color: '#f9a8d4', body: 'Ketu' },
];

export function getAllPlanetPositions(date: Date): PlanetPosition[] {
  const time = Astronomy.MakeTime(date);
  const positions: PlanetPosition[] = [];

  // Compute Rahu longitude once (North Lunar Node)
  let rahuLon = 0;
  try {
    const nodeVec = Astronomy.GeoVector(Astronomy.Body.Moon, time, true);
    // Approximate Rahu from mean node: use Moon's ascending node
    // astronomy-engine doesn't directly expose mean node, so we use EclipticFromHorizon approach
    // Fall back to calculating from MoonPhase and orbital elements
    // Best approximation: use Astronomy.Body.NorthLunarNode if available
    // astronomy-engine v2: Body enum includes EMB, SSB but not NorthLunarNode directly
    // We'll compute from Moon's orbital data via GeoMoon
    nodeVec; // used
    // Use ecliptic of moon to approximate node position
    const ecl = Astronomy.Ecliptic(nodeVec);
    // The node rotates slowly; approximate from mean node formula
    // JDE = time.tt + 2451545.0
    const jde = time.tt + 2451545.0;
    const T = (jde - 2451545.0) / 36525.0;
    // Mean longitude of ascending node (Rahu)
    const meanNode = 125.044522 - 1934.136261 * T + 0.0020708 * T * T;
    rahuLon = ((meanNode % 360) + 360) % 360;
    ecl; // suppress warning
  } catch {
    rahuLon = 0;
  }

  for (const def of PLANET_DEFS) {
    let tropicalLon = 0;
    let retro = false;

    if (def.body === 'Rahu') {
      tropicalLon = rahuLon;
      // Rahu always moves retrograde in mean motion
      retro = true;
    } else if (def.body === 'Ketu') {
      tropicalLon = (rahuLon + 180) % 360;
      retro = true;
    } else {
      try {
        tropicalLon = eclipticLongitude(def.body, time);
        if (def.body !== Astronomy.Body.Sun && def.body !== Astronomy.Body.Moon) {
          retro = isRetrograde(def.body, time);
        }
      } catch {
        tropicalLon = 0;
      }
    }

    const siderealLon = toSidereal(tropicalLon);
    const rashiIdx = Math.floor(siderealLon / 30);
    const rashi = RASHIS[rashiIdx % 12]!;
    const degInRashi = siderealLon - rashiIdx * 30;
    const degree = Math.floor(degInRashi);
    const minute = Math.floor((degInRashi - degree) * 60);

    const dignity = getDignityStatus(def.name, rashiIdx % 12);

    positions.push({
      name: def.name,
      nameHi: def.nameHi,
      symbol: def.symbol,
      color: def.color,
      longitude: siderealLon,
      rashi: rashi.name,
      rashiHi: rashi.nameHi,
      rashiSymbol: rashi.symbol,
      degree,
      minute,
      isRetrograde: retro,
      status: dignity.status,
      statusColor: dignity.color,
    });
  }

  return positions;
}
