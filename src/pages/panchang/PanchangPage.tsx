import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Page, DateBar } from '@/components/ui/Page';
import { Section, ExportBar } from '@/components/ui/DocView';
import { MoonPhase, DayArc } from '@/illustrations/astro';
import { RashiIcon } from '@/illustrations/rashi';
import { NakshatraIcon } from '@/illustrations/nakshatra';
import { usePrefs } from '@/context/PrefsContext';
import { dayDoc, panchangSections, type DocCtx, type DocSection } from '@/utils/doc';
import { longDate, toPlace, useDayPanchang } from '@/utils/panchang';
import { moonTrop, sunTrop, wrap360 } from '@/engine/astro';
import { civilKey } from '@/engine/time';
import { RASHI_EN, RASHI_HI } from '@/engine/names';
import './panchang.css';

type Mode = 'traditional' | 'compact' | 'detailed';

export function PanchangPage() {
  const { day, location, hi } = useDayPanchang();
  const prefs = usePrefs();
  const nav = useNavigate();
  const [mode, setMode] = useState<Mode>(() => (localStorage.getItem('kaal-view') as Mode) || 'traditional');
  const pick = (m: Mode) => { setMode(m); try { localStorage.setItem('kaal-view', m); } catch { /* ignore */ } };

  const ctx: DocCtx = { place: toPlace(location), hour12: prefs.hour12, hi, masaSystem: prefs.masaSystem, region: prefs.region };
  const s = Object.fromEntries(panchangSections(day, ctx).map((x) => [x.id, x])) as Record<string, DocSection>;
  const printTo = `/print/day?date=${civilKey(day.civil)}&mode=${mode === 'compact' ? 'compact' : 'full'}`;
  const t = day.tithiAtSunrise;
  const nak = day.nakshatraAtSunrise;
  const moonRashi = day.moonRashis[0]!.index;

  return (
    <Page section="panchang" title={hi ? 'दैनिक पंचांग' : 'Daily Panchang'} intro={`${longDate(day.civil, hi)} · ${location.name} · ${hi ? 'दिन सूर्योदय से सूर्योदय तक' : 'the day runs sunrise to sunrise'}`}
      actions={<ExportBar getDoc={() => dayDoc(day.civil, ctx)} printTo={printTo} />}>
      <div className="pg-controls">
        <DateBar />
        <div className="k-seg k-noprint" role="group" aria-label="View mode">
          {(['traditional', 'compact', 'detailed'] as Mode[]).map((m) => (
            <button key={m} className="k-btn" aria-pressed={mode === m} onClick={() => pick(m)}>{m[0]!.toUpperCase() + m.slice(1)}</button>
          ))}
          <button className="k-btn" onClick={() => nav(printTo)}>Print view</button>
        </div>
      </div>

      <div className="pg-masthead k-sheet">
        <div className="pg-mast-date">
          <span className="pg-mast-num">{day.civil.d}</span>
          <span>{hi ? day.vaarHi : day.vaarEn}</span>
        </div>
        <div className="pg-mast-main">
          <p className="pg-mast-hindu" lang="hi">{day.masa[`${prefs.masaSystem}Hi`]} {day.paksha === 'Shukla' ? 'शुक्ल' : 'कृष्ण'} {t.hi}</p>
          <p>{day.masa[`${prefs.masaSystem}En`]} {day.paksha} {t.en} · {nak.en} · VS {day.samvat.vikram} · Shaka {day.samvat.shaka}</p>
        </div>
        <div className="pg-mast-sym">
          <figure><MoonPhase elongation={wrap360(moonTrop(day.sunriseMs) - sunTrop(day.sunriseMs))} size={56} /><figcaption>{hi ? t.hi : t.en}</figcaption></figure>
          <figure><NakshatraIcon index={nak.index} size={56} /><figcaption>{hi ? nak.hi : nak.en}</figcaption></figure>
          <figure><RashiIcon index={moonRashi} size={56} /><figcaption>{hi ? RASHI_HI[moonRashi] : RASHI_EN[moonRashi]}</figcaption></figure>
        </div>
      </div>

      {mode === 'compact' ? (
        <div className="k-cols"><Section s={s.angas!} /><Section s={s.sky!} /><Section s={s.bad!} /></div>
      ) : (
        <div className="k-cols">
          {['angas', 'calendar', 'sky', 'good', 'bad', 'bala'].map((id) => <Section key={id} s={s[id]!} />)}
        </div>
      )}

      {mode === 'detailed' && (
        <>
          <h2 className="k-h2">{hi ? 'सूर्य और चन्द्र का पथ' : 'The day across the sky'}</h2>
          <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <DayArc sunrise={new Date(day.sunriseMs)} sunset={new Date(day.sunsetMs)} moonrise={day.moonriseMs ? new Date(day.moonriseMs) : null}
              moonset={day.moonsetMs ? new Date(day.moonsetMs) : null} tz={location.tz} size={640} />
          </div>
          <h2 className="k-h2">How these are calculated</h2>
          <p className="k-prose">
            Sun and Moon positions come from the astronomy-engine ephemeris. Nakshatra, Yoga and Rashi are sidereal with the Lahiri ayanamsa
            ({day.ayanamsa.toFixed(4)}° today). Tithi and Karana depend only on the Moon–Sun separation. Times are for {location.name} and use its
            time zone. Varjyam and Amrit Kalam follow traditional ghati tables; regional almanacs can differ by a few minutes.
          </p>
        </>
      )}
    </Page>
  );
}
