import * as A from 'astronomy-engine';

const J2000_MS = 946728000000;
const DAY = 86400000;

const norm = (x: number) => ((x % 360) + 360) % 360;
export const wrap360 = norm;
export const wrap180 = (x: number) => {
  const v = norm(x);
  return v > 180 ? v - 360 : v;
};

const T = (ms: number) => new A.AstroTime((ms - J2000_MS) / DAY);

/**
 * Lahiri (Chitrapaksha) ayanamsa in degrees. Anchored at J2000 (23°51'11") and advanced by
 * general precession in longitude (IAU 1976 polynomial).
 */
export const AYANAMSA_J2000 = 23.863856; // calibrated so 2026-12-22 = 24.2406 (published Lahiri value)
export function ayanamsa(ms: number): number {
  const t = (ms - J2000_MS) / DAY / 36525;
  return AYANAMSA_J2000 + (5028.796195 * t + 1.1054348 * t * t) / 3600;
}

export const sunTrop = (ms: number) => norm(A.SunPosition(T(ms)).elon);
export const moonTrop = (ms: number) => norm(A.EclipticGeoMoon(T(ms)).lon);
export const sunSid = (ms: number) => norm(sunTrop(ms) - ayanamsa(ms));
export const moonSid = (ms: number) => norm(moonTrop(ms) - ayanamsa(ms));

export interface Site {
  lat: number;
  lng: number;
  elev?: number;
}
const obs = (s: Site) => new A.Observer(s.lat, s.lng, s.elev ?? 0);

export function riseSet(body: 'Sun' | 'Moon', dir: 1 | -1, fromMs: number, limitDays: number, site: Site): number | null {
  // Moon: centre of disc crossing the geometric horizon (matches Drik Panchang to the minute).
  const r = body === 'Sun'
    ? A.SearchRiseSet(A.Body.Sun, obs(site), dir, T(fromMs), limitDays)
    : A.SearchAltitude(A.Body.Moon, obs(site), dir, T(fromMs), limitDays, 0);
  return r ? r.date.getTime() : null;
}

/** New-moon instants (ms) between two instants. */
export function newMoonsBetween(startMs: number, endMs: number): number[] {
  const out: number[] = [];
  let q = A.SearchMoonPhase(0, T(startMs), 40);
  while (q && q.date.getTime() <= endMs) {
    out.push(q.date.getTime());
    q = A.SearchMoonPhase(0, new A.AstroTime(q.ut + 20), 40);
  }
  return out;
}

export function moonPhaseAngle(ms: number): number {
  return A.MoonPhase(T(ms));
}

export function searchPhase(angle: number, fromMs: number, limitDays = 40): number | null {
  const q = A.SearchMoonPhase(angle, T(fromMs), limitDays);
  return q ? q.date.getTime() : null;
}

/**
 * Solve f(t) ≡ target (mod 360) for t near `startMs`, assuming f increases monotonically with
 * mean rate `rate` (deg/ms). Secant iteration on the wrapped residual.
 */
export function solveAngle(f: (ms: number) => number, target: number, startMs: number, rate: number): number {
  let t = startMs;
  let r = wrap180(target - f(t));
  let slope = rate;
  for (let i = 0; i < 14; i++) {
    const dt = r / slope;
    const tn = t + dt;
    if (Math.abs(dt) < 200) return tn;
    const rn = wrap180(target - f(tn));
    const ds = (r - rn) / (tn - t);
    if (ds > rate * 0.5 && ds < rate * 1.6) slope = ds;
    t = tn;
    r = rn;
  }
  return t;
}
