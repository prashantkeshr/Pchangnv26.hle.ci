import { useMemo, useState } from 'react';
import { Page } from '@/components/ui/Page';
import { ExportBar } from '@/components/ui/DocView';
import { FestivalArt, FestivalGlyph } from '@/illustrations/festivals';
import { useDate } from '@/context/DateContext';
import { useLocation } from '@/context/LocationContext';
import { usePrefs } from '@/context/PrefsContext';
import { festivalsForYear, type FestivalCategory, type Occurrence } from '@/engine/festivals';
import { dayOfWeek, MONTHS_EN, WEEKDAYS_EN, civilKey } from '@/engine/time';
import { listDoc, type DocCtx, type ListKind } from '@/utils/doc';
import { toCivil, toPlace } from '@/utils/panchang';
import './festivals.css';

const CATS: [FestivalCategory, string, string][] = [
  ['national', 'National', 'var(--ev-national)'], ['major', 'Major Hindu', 'var(--ev-hindu)'], ['regional', 'Regional', 'var(--ev-regional)'],
  ['vrat', 'Vrat', 'var(--ev-vrat)'], ['islamic', 'Islamic', 'var(--ev-islamic)'], ['christian', 'Christian', 'var(--ev-christian)'],
  ['sikh', 'Sikh', 'var(--ev-sikh)'], ['buddhist', 'Buddhist', 'var(--ev-buddhist)'], ['jain', 'Jain', 'var(--ev-jain)'], ['sankranti', 'Sankranti', 'var(--ev-astro)'],
];
type Tab = 'festivals' | 'holidays' | 'vrat';

export function FestivalsPage({ initial = 'festivals' }: { initial?: Tab }) {
  const { selectedDate } = useDate();
  const { location } = useLocation();
  const prefs = usePrefs();
  const hi = prefs.lang === 'hi';
  const [year, setYear] = useState(selectedDate.getFullYear());
  const [tab, setTab] = useState<Tab>(initial);
  const [cat, setCat] = useState<FestivalCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const place = useMemo(() => toPlace(location), [location]);
  const all = useMemo(() => festivalsForYear(year, place), [year, place]);
  const todayKey = civilKey(toCivil(new Date()));
  const q = query.trim().toLowerCase();
  const list = all.filter((o) =>
    (tab === 'holidays' ? o.gazetted : tab === 'vrat' ? o.cat === 'vrat' : o.cat !== 'vrat' && o.cat !== 'sankranti') &&
    (cat === 'all' || o.cat === cat) &&
    (!q || o.en.toLowerCase().includes(q) || o.hi.includes(query.trim())));
  const months = Array.from({ length: 12 }, (_, i) => list.filter((o) => o.civil.m === i + 1));
  const next: Occurrence | undefined = list.find((o) => o.key >= todayKey);
  const ctx: DocCtx = { place, hour12: prefs.hour12, hi, masaSystem: prefs.masaSystem, region: prefs.region };
  const kind: ListKind = tab;
  const colour = (c: FestivalCategory) => CATS.find((x) => x[0] === c)![2];

  return (
    <Page section={tab === 'vrat' ? 'vrat' : 'festival'} title={hi ? 'त्यौहार, व्रत व अवकाश' : 'Festivals, Vrat & Holidays'}
      intro={`Dates are calculated from tithi, nakshatra and sankranti for ${location.name}, following Smarta observance rules.`}
      actions={<ExportBar getDoc={() => listDoc(kind, year, ctx)} printTo={`/print/${kind}?y=${year}`} />}>
      <div className="fs-controls k-noprint">
        <div className="k-seg" role="group" aria-label="List">
          {([['festivals', 'Festivals'], ['holidays', 'Gazetted holidays'], ['vrat', 'Vrat & Upvas']] as [Tab, string][]).map(([k, label]) => (
            <button key={k} className="k-btn" aria-pressed={tab === k} onClick={() => { setTab(k); setCat('all'); }}>{label}</button>
          ))}
        </div>
        <div className="k-bar">
          <input className="k-input" type="search" placeholder="Search a festival" aria-label="Search festivals" value={query} onChange={(e) => setQuery(e.target.value)} />
          {tab !== 'vrat' && (
            <select className="k-input" aria-label="Category" value={cat} onChange={(e) => setCat(e.target.value as FestivalCategory | 'all')}>
              <option value="all">All categories</option>
              {CATS.filter(([c]) => c !== 'vrat' && c !== 'sankranti').map(([c, label]) => <option key={c} value={c}>{label}</option>)}
            </select>
          )}
          <input className="k-input" type="number" aria-label="Year" min={1900} max={2100} value={year} style={{ width: 92 }}
            onChange={(e) => { const v = Number(e.target.value); if (v >= 1900 && v <= 2100) setYear(v); }} />
        </div>
      </div>

      <ul className="k-legend">
        {CATS.filter(([c]) => c !== 'sankranti').map(([c, label, col]) => <li key={c}><span className="k-dot" style={{ background: col }} />{label}</li>)}
      </ul>

      {next && (
        <section className="fs-next" style={{ borderColor: colour(next.cat) }}>
          <FestivalArt id={next.id} category={next.cat} size={200} />
          <div>
            <p className="fs-kicker">Next observance</p>
            <h2 lang="hi">{next.hi}</h2>
            <p className="fs-en">{next.en}</p>
            <p>{WEEKDAYS_EN[dayOfWeek(next.civil)]}, {next.civil.d} {MONTHS_EN[next.civil.m - 1]} {next.civil.y}</p>
          </div>
        </section>
      )}

      {list.length === 0 && <p className="k-empty">No observances match this filter.</p>}

      {months.map((items, i) => items.length > 0 && (
        <section key={i}>
          <h2 className="k-h2">{MONTHS_EN[i]} {year}</h2>
          <ol className="fs-timeline">
            {items.map((o) => (
              <li key={o.id + o.key} className={o.key < todayKey ? 'is-past' : ''} style={{ borderColor: colour(o.cat) }}>
                <time dateTime={o.key}><b>{o.civil.d}</b>{WEEKDAYS_EN[dayOfWeek(o.civil)]!.slice(0, 3)}</time>
                <FestivalGlyph id={o.id} category={o.cat} size={40} />
                <div>
                  <strong>{hi ? o.hi : o.en}</strong>
                  <span lang={hi ? 'en' : 'hi'}>{hi ? o.en : o.hi}</span>
                  {(o.gazetted || o.approximate) && <small>{o.gazetted ? 'Gazetted holiday' : ''}{o.gazetted && o.approximate ? ' · ' : ''}{o.approximate ? 'subject to moon sighting' : ''}</small>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <h2 className="k-h2">Sources and method</h2>
      <p className="k-prose">
        Lunar festivals follow the tithi prevailing at the traditional observance time (sunrise, midday, pradosh, midnight or moonrise).
        Spot-checked against Drik Panchang for 2025 and 2026. “Gazetted” follows the usual Central Government list; confirm the official
        DoPT circular for a given year. Islamic dates use the tabular Hijri calendar and depend on moon sighting. State holidays vary and are not listed.
      </p>
    </Page>
  );
}
