import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Page } from '@/components/ui/Page';
import { ExportBar, Section } from '@/components/ui/DocView';
import { MoonPhase, EclipseDisc } from '@/illustrations/astro';
import { FestivalGlyph, FestivalArt } from '@/illustrations/festivals';
import { useDate } from '@/context/DateContext';
import { useLocation } from '@/context/LocationContext';
import { usePrefs } from '@/context/PrefsContext';
import { REGIONS, regionById } from '@/data/regions';
import { computeDay, type DayPanchang } from '@/engine/day';
import { festivalsForYear, type Occurrence } from '@/engine/festivals';
import { eclipsesBetween } from '@/engine/eclipses';
import { daysInMonth, dayOfWeek, MONTHS_EN, WEEKDAYS_SHORT_EN, WEEKDAYS_SHORT_HI } from '@/engine/time';
import { monthDoc, panchangSections, type DocCtx } from '@/utils/doc';
import { longDate, makeFmt, regionalDate, toCivil, toPlace } from '@/utils/panchang';
import './calendar.css';

export function CalendarPage() {
  const { selectedDate, setSelectedDate } = useDate();
  const { location } = useLocation();
  const prefs = usePrefs();
  const hi = prefs.lang === 'hi';
  const [q] = useSearchParams();
  const wanted = q.get('region');
  useEffect(() => { if (wanted) prefs.setPrefs({ region: regionById(wanted).id }); }, [wanted]); // eslint-disable-line react-hooks/exhaustive-deps

  const y = selectedDate.getFullYear();
  const m = selectedDate.getMonth() + 1;
  const place = useMemo(() => toPlace(location), [location]);
  const region = regionById(prefs.region);
  const [open, setOpen] = useState<DayPanchang | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (open && !dialog.current?.open) dialog.current?.showModal(); }, [open]);

  const cells = useMemo(() => Array.from({ length: daysInMonth(y, m) }, (_, i) => computeDay({ y, m, d: i + 1 }, place)), [y, m, place]);
  const fest = useMemo(() => festivalsForYear(y, place).filter((o) => o.civil.m === m), [y, m, place]);
  const eclipses = useMemo(() => eclipsesBetween(Date.UTC(y, m - 1, 1) - 86400000, Date.UTC(y, m, 1) + 86400000, place).filter((e) => e.civil.m === m), [y, m, place]);
  const byKey = useMemo(() => {
    const map = new Map<string, Occurrence[]>();
    for (const o of fest) map.set(o.key, [...(map.get(o.key) ?? []), o]);
    return map;
  }, [fest]);

  const ctx: DocCtx = { place, hour12: prefs.hour12, hi, masaSystem: prefs.masaSystem, region: prefs.region };
  const move = (delta: number) => setSelectedDate(new Date(y, m - 1 + delta, 1));
  const first = dayOfWeek({ y, m, d: 1 });
  const today = toCivil(new Date());
  const headA = regionalDate(cells[0]!, region.id);
  const headB = regionalDate(cells[cells.length - 1]!, region.id);
  const span = headA.month === headB.month ? `${headA.month} ${headA.year}` : `${headA.month} – ${headB.month} ${headB.year}`;

  return (
    <Page section="calendar" title={hi ? 'भारतीय पंचांग कैलेंडर' : 'Indian Panchang Calendar'} intro={region.note}
      actions={<ExportBar getDoc={() => monthDoc(y, m, ctx)} printTo={`/print/month?y=${y}&m=${m}&date=${y}-${m}-1`} />}>
      <div className="cal-controls k-noprint">
        <div className="k-bar">
          <button className="k-btn" aria-label="Previous month" onClick={() => move(-1)}><ChevronLeft size={16} /></button>
          <select className="k-input" aria-label="Month" value={m} onChange={(e) => setSelectedDate(new Date(y, Number(e.target.value) - 1, 1))}>
            {MONTHS_EN.map((n, i) => <option key={n} value={i + 1}>{n}</option>)}
          </select>
          <input className="k-input" type="number" aria-label="Year" min={1900} max={2100} value={y} style={{ width: 92 }}
            onChange={(e) => { const v = Number(e.target.value); if (v >= 1900 && v <= 2100) setSelectedDate(new Date(v, m - 1, 1)); }} />
          <button className="k-btn" aria-label="Next month" onClick={() => move(1)}><ChevronRight size={16} /></button>
          <button className="k-btn" onClick={() => setSelectedDate(new Date())}>Today</button>
        </div>
        <div className="k-bar">
          <label className="k-bar">Regional style
            <select className="k-input" value={region.id} onChange={(e) => prefs.setPrefs({ region: e.target.value })}>
              {REGIONS.map((r) => <option key={r.id} value={r.id}>{r.name} — {r.native}</option>)}
            </select>
          </label>
          <Link className="k-btn" to={`/print/year?y=${y}`}>Year</Link>
        </div>
      </div>

      <div className="cal k-sheet">
        <div className="cal-title">
          <strong>{MONTHS_EN[m - 1]} {y}</strong>
          <span lang={region.lang}>{region.native} · {span}</span>
        </div>
        <div className="cal-grid" role="grid" aria-label={`${MONTHS_EN[m - 1]} ${y}`}>
          {(hi ? WEEKDAYS_SHORT_HI : WEEKDAYS_SHORT_EN).map((w, i) => <div key={w} role="columnheader" className={`cal-wd ${i === 0 ? 'is-red' : ''}`}>{w}</div>)}
          {Array.from({ length: first }, (_, i) => <div key={`b${i}`} className="cal-blank" />)}
          {cells.map((day) => {
            const occ = byKey.get(day.key) ?? [];
            const main = occ.filter((o) => o.cat !== 'vrat' && o.cat !== 'sankranti');
            const vrat = occ.filter((o) => o.cat === 'vrat');
            const holiday = day.weekday === 0 || occ.some((o) => o.gazetted);
            const reg = regionalDate(day, region.id);
            const t = day.tithiAtSunrise;
            const ec = eclipses.find((e) => e.civil.d === day.civil.d);
            const isToday = day.civil.y === today.y && day.civil.m === today.m && day.civil.d === today.d;
            return (
              <button key={day.key} role="gridcell" className={`cal-cell ${holiday ? 'is-red' : ''} ${isToday ? 'is-today' : ''}`} onClick={() => setOpen(day)}
                aria-label={`${longDate(day.civil)}, ${t.paksha} ${t.en}, ${day.nakshatraAtSunrise.en}${occ.length ? ', ' + occ.map((o) => o.en).join(', ') : ''}`}>
                <span className="cal-num">{day.civil.d}</span>
                <span className="cal-reg" lang={region.lang}>{region.kind === 'solar' ? reg.dayLabel : `${t.paksha === 'Shukla' ? 'शु' : 'कृ'} ${t.inPaksha}`}</span>
                {region.kind === 'solar' && reg.dayLabel === '1' && <span className="cal-newmonth" lang={region.lang}>{reg.month}</span>}
                <span className="cal-tithi">
                  {day.isPurnima && <MoonPhase elongation={180} size={13} />}
                  {day.isAmavasya && <MoonPhase elongation={0} size={13} />}
                  <span>{hi ? t.hi : t.en}</span>
                </span>
                <span className="cal-nak">{hi ? day.nakshatraAtSunrise.hi : day.nakshatraAtSunrise.en}</span>
                {main.slice(0, 2).map((o) => <span key={o.id} className={`cal-fest ${o.gazetted ? 'is-gz' : ''}`}><FestivalGlyph id={o.id} category={o.cat} size={16} /><span>{hi ? o.hi : o.en}</span></span>)}
                <span className="cal-marks">
                  {vrat.length > 0 && <i className="cal-vrat" title={vrat.map((v) => v.en).join(', ')}>व्रत</i>}
                  {main.length > 2 && <i>+{main.length - 2}</i>}
                  {ec && <span title={`${ec.subtype} ${ec.kind} eclipse`}><EclipseDisc kind={ec.kind} magnitude={ec.kind === 'solar' ? Math.max(0.5, ec.magnitude) : 1} penumbral={ec.subtype === 'penumbral'} size={16} /></span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <ul className="k-legend">
        <li><span className="k-dot" style={{ background: 'var(--c-vermilion)' }} /> Red date: Sunday or gazetted holiday</li>
        <li><MoonPhase elongation={180} size={13} /> Purnima</li>
        <li><MoonPhase elongation={0} size={13} /> Amavasya</li>
        <li><i className="cal-vrat">व्रत</i> Fast / Vrat</li>
        <li>शु / कृ = Shukla / Krishna tithi number</li>
        <li>Tithi and Nakshatra are those at sunrise in {location.name}</li>
      </ul>

      <h2 className="k-h2">Festivals, Vrat and eclipses this month</h2>
      <div className="k-sheet k-scroll">
        <table className="k-table">
          <tbody>
            {eclipses.map((e) => (
              <tr key={e.peakMs}><th scope="row">{e.civil.d} {MONTHS_EN[m - 1]}</th><td>{e.subtype} {e.kind} eclipse — {e.visible ? `visible from ${location.name}` : `not visible from ${location.name}`}</td></tr>
            ))}
            {fest.map((o) => (
              <tr key={o.id + o.key} className={o.gazetted ? 'holiday' : ''}><th scope="row">{o.civil.d} {MONTHS_EN[m - 1]}</th><td>{hi ? o.hi : o.en}{o.approximate ? ' (subject to moon sighting)' : ''}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <dialog ref={dialog} className="k-dialog" onClose={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }} aria-label={longDate(open.civil)}>
          <div className="k-bar" style={{ justifyContent: 'space-between' }}>
            <strong>{longDate(open.civil, hi)}</strong>
            <button className="k-btn" aria-label="Close" onClick={() => dialog.current?.close()}><X size={16} /></button>
          </div>
          {(byKey.get(open.key) ?? []).map((o) => (
            <div key={o.id} className="cal-dlg-fest"><FestivalArt id={o.id} category={o.cat} size={72} /><span><b lang="hi">{o.hi}</b><br />{o.en}{o.note ? <><br /><small>{o.note}</small></> : null}</span></div>
          ))}
          <div style={{ display: 'grid', gap: 'var(--space-4)', margin: 'var(--space-4) 0' }}>
            {panchangSections(open, ctx).filter((s) => s.id === 'angas' || s.id === 'sky').map((s) => <Section key={s.id} s={s} tips={false} />)}
          </div>
          <p className="k-prose">Rahu Kaal {makeFmt(open, prefs.hour12).w(open.timings.rahuKaal)}</p>
          <Link className="k-btn is-primary" to="/panchang" onClick={() => setSelectedDate(new Date(open.civil.y, open.civil.m - 1, open.civil.d))}>Full Panchang</Link>
        </dialog>
      )}
    </Page>
  );
}
