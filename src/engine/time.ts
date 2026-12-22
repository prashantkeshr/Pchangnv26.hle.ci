export interface CivilDate {
  y: number;
  m: number; // 1-12
  d: number;
}

const pad = (n: number, w = 2) => String(n).padStart(w, '0');

export const civilKey = (c: CivilDate) => `${c.y}-${pad(c.m)}-${pad(c.d)}`;
export const civilFromKey = (k: string): CivilDate => {
  const [y, m, d] = k.split('-').map(Number);
  return { y: y!, m: m!, d: d! };
};
export const civilToUTCms = (c: CivilDate) => Date.UTC(c.y, c.m - 1, c.d);
export const civilFromUTCms = (ms: number): CivilDate => {
  const dt = new Date(ms);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
};
export const addDays = (c: CivilDate, n: number): CivilDate => civilFromUTCms(civilToUTCms(c) + n * 86400000);
export const diffDays = (a: CivilDate, b: CivilDate) => Math.round((civilToUTCms(a) - civilToUTCms(b)) / 86400000);
export const dayOfWeek = (c: CivilDate) => new Date(civilToUTCms(c)).getUTCDay();
export const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();
export const sameCivil = (a: CivilDate, b: CivilDate) => a.y === b.y && a.m === b.m && a.d === b.d;
export const cmpCivil = (a: CivilDate, b: CivilDate) => civilToUTCms(a) - civilToUTCms(b);

const dtfCache = new Map<string, Intl.DateTimeFormat>();
function dtf(tz: string): Intl.DateTimeFormat {
  let f = dtfCache.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    dtfCache.set(tz, f);
  }
  return f;
}

/** Offset of `tz` from UTC at the given instant, in ms (positive east). */
export function tzOffsetMs(tz: string, atMs: number): number {
  const parts = dtf(tz).formatToParts(new Date(atMs));
  const g = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const h = g('hour') % 24;
  const asUTC = Date.UTC(g('year'), g('month') - 1, g('day'), h, g('minute'), g('second'));
  return asUTC - Math.floor(atMs / 1000) * 1000;
}

/** UTC instant (ms) of 00:00 local time on the civil date in `tz`. */
export function zonedMidnightMs(c: CivilDate, tz: string): number {
  const base = civilToUTCms(c);
  const off1 = tzOffsetMs(tz, base);
  const guess = base - off1;
  const off2 = tzOffsetMs(tz, guess);
  return base - off2;
}

/** Civil date of an instant as seen in `tz`. */
export function civilFromInstant(ms: number, tz: string): CivilDate {
  return civilFromUTCms(ms + tzOffsetMs(tz, ms));
}

export interface ClockOpts {
  hour12?: boolean;
  seconds?: boolean;
}

export function fmtClock(ms: number | Date | null | undefined, tz: string, o: ClockOpts = {}): string {
  if (ms == null) return '—';
  const t = typeof ms === 'number' ? ms : ms.getTime();
  const s = new Intl.DateTimeFormat('en-GB', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    second: o.seconds ? '2-digit' : undefined,
    hourCycle: o.hour12 === false ? 'h23' : 'h12',
  }).format(new Date(t));
  return o.hour12 === false ? s : s.replace(/\s?([ap])m/i, (_, x: string) => ` ${x.toUpperCase()}M`);
}

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Clock string; appends ", Dec 23" when the instant falls on a different civil date than `ref`. */
export function fmtClockRef(ms: number | Date | null | undefined, tz: string, ref: CivilDate, o: ClockOpts = {}): string {
  if (ms == null) return '—';
  const t = typeof ms === 'number' ? ms : ms.getTime();
  const c = civilFromInstant(t, tz);
  const clock = fmtClock(t, tz, o);
  return sameCivil(c, ref) ? clock : `${clock}, ${MON[c.m - 1]} ${c.d}`;
}

export const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const MONTHS_SHORT = MON;
export const WEEKDAYS_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const WEEKDAYS_HI = ['रविवार', 'सोमवार', 'मंगलवार', 'बुधवार', 'गुरुवार', 'शुक्रवार', 'शनिवार'];
export const WEEKDAYS_SHORT_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAYS_SHORT_HI = ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'];
