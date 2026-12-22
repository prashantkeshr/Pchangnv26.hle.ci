import { elementSpans } from './elements.ts';

export interface Window {
  startMs: number;
  endMs: number;
}

// Weekday (0=Sun) → 1-based eighth of the daytime (verified against Drik Panchang, Dec 2026).
const RAHU = [8, 2, 7, 5, 6, 4, 3];
const YAMA = [5, 4, 3, 2, 1, 7, 6];
const GULIKA = [7, 6, 5, 4, 3, 2, 1];
// Weekday → 1-based day-muhurta (1/15 of daytime) that are Dur Muhurta.
const DUR_MUHURTA: number[][] = [[14], [9, 12], [4], [8], [6, 12], [4, 9], [1]];

const eighth = (sr: number, ss: number, n: number): Window => {
  const s = (ss - sr) / 8;
  return { startMs: sr + s * (n - 1), endMs: sr + s * n };
};

export interface DayTimings {
  rahuKaal: Window;
  yamaganda: Window;
  gulika: Window;
  abhijit: Window | null;
  vijaya: Window;
  brahma: Window;
  pratahSandhya: Window;
  sayahnaSandhya: Window;
  nishita: Window;
  durMuhurta: Window[];
  dinamanaMs: number;
  ratrimanaMs: number;
  madhyahnaMs: number;
}

export function dayTimings(weekday: number, sunrise: number, sunset: number, nextSunrise: number): DayTimings {
  const day = sunset - sunrise;
  const night = nextSunrise - sunset;
  const dm = day / 15;
  const nm = night / 15;
  const mid = sunrise + day / 2;
  const midnight = sunset + night / 2;
  return {
    rahuKaal: eighth(sunrise, sunset, RAHU[weekday]!),
    yamaganda: eighth(sunrise, sunset, YAMA[weekday]!),
    gulika: eighth(sunrise, sunset, GULIKA[weekday]!),
    abhijit: weekday === 3 ? null : { startMs: mid - dm / 2, endMs: mid + dm / 2 },
    vijaya: { startMs: sunrise + 10 * dm, endMs: sunrise + 11 * dm },
    brahma: { startMs: sunrise - 2 * nm, endMs: sunrise - nm },
    pratahSandhya: { startMs: sunrise - 1.5 * nm, endMs: sunrise },
    sayahnaSandhya: { startMs: sunset, endMs: sunset + 1.5 * nm },
    nishita: { startMs: midnight - nm / 2, endMs: midnight + nm / 2 },
    durMuhurta: DUR_MUHURTA[weekday]!.map((n) => ({ startMs: sunrise + (n - 1) * dm, endMs: sunrise + n * dm })),
    dinamanaMs: day,
    ratrimanaMs: night,
    madhyahnaMs: mid,
  };
}

// Traditional ghati offsets (of 60) into each nakshatra. Verified for Ashwini, Rohini, Mrigashira,
// Ardra and Punarvasu against published Panchang values.
const VARJYAM_GHATI = [50, 24, 30, 40, 14, 21, 30, 20, 32, 30, 20, 18, 22, 20, 14, 14, 10, 14, 20, 24, 20, 10, 10, 18, 16, 24, 30];
const AMRIT_GHATI = [42, 48, 54, 52, 38, 35, 54, 44, 56, 54, 44, 40, 42, 40, 38, 38, 34, 38, 44, 48, 44, 34, 34, 42, 40, 52, 50];

export interface NakshatraTimed {
  index: number;
  startMs: number;
  endMs: number;
}

/** Varjyam & Amrit Kalam windows for nakshatra spans, kept if they overlap [fromMs, toMs]. */
export function nakshatraWindows(spans: NakshatraTimed[], fromMs: number, toMs: number) {
  const varjyam: Window[] = [];
  const amrit: Window[] = [];
  for (const s of spans) {
    const dur = s.endMs - s.startMs;
    const mk = (g: number): Window => ({ startMs: s.startMs + (g / 60) * dur, endMs: s.startMs + ((g + 4) / 60) * dur });
    const v = mk(VARJYAM_GHATI[s.index]!);
    const a = mk(AMRIT_GHATI[s.index]!);
    if (v.endMs > fromMs && v.startMs < toMs) varjyam.push(v);
    if (a.endMs > fromMs && a.startMs < toMs) amrit.push(a);
  }
  return { varjyam, amrit };
}

export { elementSpans };
