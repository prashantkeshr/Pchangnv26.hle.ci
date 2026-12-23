import { useMemo } from 'react';
import * as A from 'astronomy-engine';
import { Page, DateBar } from '@/components/ui/Page';
import { MoonPhase, MoonPhaseStrip, phaseName, illuminatedFraction, DayArc, EarthGlobe, subsolarPoint, EclipseDiagram, EclipseDisc, SolarSystemOrbits, SkyWheel, MeteorRadiant, METEOR_SHOWERS } from '@/illustrations/astro';
import { useDayPanchang, toPlace } from '@/utils/panchang';
import { eclipsesBetween } from '@/engine/eclipses';
import { moonSid, moonTrop, sunSid, sunTrop, wrap360 } from '@/engine/astro';
import { computeKundali } from '@/engine/kundali';
import { MONTHS_EN, MONTHS_SHORT } from '@/engine/time';
import './astronomy.css';

const PHASES = ['New Moon', 'First Quarter', 'Full Moon', 'Last Quarter'];
const ORBITS: [string, A.Body, number][] = [['Mercury', A.Body.Mercury, 0.39], ['Venus', A.Body.Venus, 0.72], ['Earth', A.Body.Earth, 1], ['Mars', A.Body.Mars, 1.52], ['Jupiter', A.Body.Jupiter, 5.2], ['Saturn', A.Body.Saturn, 9.54]];

export function AstronomyPage() {
  const { day, location, t } = useDayPanchang();
  const at = day.sunriseMs;
  const elong = wrap360(moonTrop(at) - sunTrop(at));
  const fmtDay = (ms: number) => new Intl.DateTimeFormat('en-IN', { timeZone: location.tz, day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(ms);

  const quarters = useMemo(() => {
    const out: { phase: number; ms: number }[] = [];
    let q = A.SearchMoonQuarter(new Date(at));
    for (let i = 0; i < 4; i++) { out.push({ phase: q.quarter, ms: q.time.date.getTime() }); q = A.NextMoonQuarter(q); }
    return out;
  }, [at]);
  const eclipses = useMemo(() => eclipsesBetween(at - 86400000, at + 730 * 86400000, toPlace(location)), [at, location]);
  const bodies = useMemo(() => ORBITS.map(([name, body, radiusAu]) => ({ name, radiusAu, helioLon: A.EclipticLongitude(body, new Date(at)) })), [at]);
  const planets = useMemo(() => {
    const iso = new Date(at).toISOString();
    const k = computeKundali({ date: iso.slice(0, 10), time: iso.slice(11, 16), lat: location.lat, lng: location.lng, tz: 'UTC' });
    return k.grahas.filter((g) => !['Sun', 'Moon'].includes(g.key)).map((g) => ({ name: g.key as never, lon: g.lon }));
  }, [at, location]);
  const showers = useMemo(() => {
    const y = day.civil.y;
    return METEOR_SHOWERS.map((s) => {
      let when = Date.UTC(y, s.peakMonth - 1, s.peakDayStart);
      if (when < at - 3 * 86400000) when = Date.UTC(y + 1, s.peakMonth - 1, s.peakDayStart);
      const e = wrap360(moonTrop(when) - sunTrop(when));
      return { ...s, when, moon: illuminatedFraction(e) };
    }).sort((a, b) => a.when - b.when);
  }, [at, day.civil.y]);
  const ss = subsolarPoint(new Date(at));

  return (
    <Page section="astro" title="Astronomy" intro={`Computed for sunrise on the selected day at ${location.name}. This page is astronomy; it makes no astrological claims.`} actions={<DateBar />}>
      <div className="k-split even">
        <section>
          <h2 className="k-h2">The Moon</h2>
          <div className="as-moon">
            <MoonPhase elongation={elong} size={168} />
            <div>
              <p className="as-big">{phaseName(elong)}</p>
              <p className="k-prose">{Math.round(illuminatedFraction(elong) * 100)}% illuminated<br />Rises {t(day.moonriseMs)} · sets {t(day.moonsetMs)}</p>
            </div>
          </div>
          <MoonPhaseStrip />
          <div className="k-sheet"><table className="k-table"><tbody>
            {quarters.map((q) => <tr key={q.ms}><th scope="row">{PHASES[q.phase]}</th><td>{fmtDay(q.ms)}</td></tr>)}
          </tbody></table></div>
        </section>
        <section>
          <h2 className="k-h2">Day and night on Earth</h2>
          <div className="as-center">
            <EarthGlobe subsolarLat={ss.lat} subsolarLon={ss.lon} centerLat={location.lat} centerLon={location.lng} markers={[{ lat: location.lat, lon: location.lng, label: location.name }]} size={300} />
          </div>
          <p className="k-prose">Sub-solar point {ss.lat.toFixed(1)}°, {ss.lon.toFixed(1)}°. The graticule shows the day–night terminator; coastlines are not drawn.</p>
          <DayArc sunrise={new Date(day.sunriseMs)} sunset={new Date(day.sunsetMs)} moonrise={day.moonriseMs ? new Date(day.moonriseMs) : null} moonset={day.moonsetMs ? new Date(day.moonsetMs) : null} tz={location.tz} size={520} />
        </section>
      </div>

      <h2 className="k-h2">Eclipses in the next two years</h2>
      <div className="as-eclipses">
        {eclipses.map((e) => (
          <article key={e.peakMs} className={e.visible ? 'is-visible' : ''}>
            <EclipseDisc kind={e.kind} magnitude={e.kind === 'solar' ? Math.max(0.05, e.magnitude) : e.subtype === 'total' ? 1.05 : Math.max(0.3, e.magnitude)} annular={e.subtype === 'annular'} penumbral={e.subtype === 'penumbral'} size={72} />
            <div>
              <strong>{e.civil.d} {MONTHS_SHORT[e.civil.m - 1]} {e.civil.y}</strong>
              <span>{e.subtype} {e.kind} eclipse</span>
              <small>Maximum {fmtDay(e.peakMs)}</small>
              <small>{e.visible ? `Visible from ${location.name}` : `Not visible from ${location.name}`}</small>
            </div>
          </article>
        ))}
      </div>
      <div className="k-split even">
        <figure><EclipseDiagram kind="solar" size={560} /><figcaption className="k-prose">Solar eclipse: the Moon between Sun and Earth, only at new Moon. Schematic, not to scale.</figcaption></figure>
        <figure><EclipseDiagram kind="lunar" size={560} /><figcaption className="k-prose">Lunar eclipse: the Moon passes through Earth’s shadow, only at full Moon.</figcaption></figure>
      </div>

      <div className="k-split even">
        <section>
          <h2 className="k-h2">Sidereal sky: Rashi and Nakshatra</h2>
          <div className="as-center"><SkyWheel sunSidereal={sunSid(at)} moonSidereal={moonSid(at)} planets={planets} size={480} /></div>
        </section>
        <section>
          <h2 className="k-h2">Planets around the Sun</h2>
          <div className="as-center"><SolarSystemOrbits bodies={bodies} size={480} /></div>
          <p className="k-prose">Heliocentric longitudes are accurate; orbit radii are compressed to fit.</p>
        </section>
      </div>

      <h2 className="k-h2">Meteor showers</h2>
      <div className="as-showers">
        <MeteorRadiant size={240} />
        <div className="k-sheet k-scroll"><table className="k-table">
          <thead><tr><th>Shower</th><th>Peak (approx.)</th><th>Typical ZHR</th><th>Moonlight</th></tr></thead>
          <tbody>{showers.map((s) => (
            <tr key={s.name}><td>{s.name}</td><td>{s.peakDayStart}{s.peakDayEnd !== s.peakDayStart ? `–${s.peakDayEnd}` : ''} {MONTHS_EN[s.peakMonth - 1]} {new Date(s.when).getUTCFullYear()}</td><td>{s.zhr ?? 'variable'}</td><td>{Math.round(s.moon * 100)}%</td></tr>
          ))}</tbody>
        </table></div>
      </div>
    </Page>
  );
}
