import { useMemo, type ReactNode } from 'react';
import * as Astronomy from 'astronomy-engine';
import { getSunData, getMoonData } from '@/calculations/astronomy';
import {
  MoonPhase, MoonPhaseStrip, SunDisc, EarthGlobe, subsolarPoint, EclipseDiagram, EclipseDisc,
  SolarSystemOrbits, SkyWheel, DayArc, MeteorRadiant, METEOR_SHOWERS, PlanetGlyph, PLANET_NAMES,
} from './index';
import type { OrbitBody } from './index';

const BODIES = [Astronomy.Body.Mercury, Astronomy.Body.Venus, Astronomy.Body.Earth, Astronomy.Body.Mars, Astronomy.Body.Jupiter, Astronomy.Body.Saturn] as const;

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section style={{ marginBottom: 36 }}>
      <h2 style={{ fontSize: 'var(--text-lg)', marginBottom: 4 }}>{title}</h2>
      {note && <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 12 }}>{note}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>{children}</div>
    </section>
  );
}

const lahiri = (jd: number) => 23.853 + ((jd - 2451545) / 365.25) * (50.2788 / 3600);

export function AstroGallery() {
  const data = useMemo(() => {
    const now = new Date();
    const t = Astronomy.MakeTime(now);
    const elong = Astronomy.MoonPhase(t);
    const sub = subsolarPoint(now);
    const solstice = subsolarPoint(new Date(Date.UTC(2026, 5, 21, 12, 0, 0)));
    const equinox = subsolarPoint(new Date(Date.UTC(2026, 2, 20, 12, 0, 0)));
    const bodies: OrbitBody[] = BODIES.map((b) => ({
      name: b,
      helioLon: Astronomy.EclipticLongitude(b, t),
      radiusAu: Astronomy.HelioDistance(b, t),
    }));
    const ay = lahiri(t.ut + 2451545);
    const sid = (l: number) => (((l - ay) % 360) + 360) % 360;
    const sunLon = Astronomy.SunPosition(t).elon;
    const moonLon = Astronomy.EclipticGeoMoon(t).lon;
    const planets = [Astronomy.Body.Mars, Astronomy.Body.Mercury, Astronomy.Body.Jupiter, Astronomy.Body.Venus, Astronomy.Body.Saturn].map((b) => ({
      name: b as string,
      lon: sid(Astronomy.Ecliptic(Astronomy.GeoVector(b, t, true)).elon),
    }));
    const meanNode = 125.044522 - 1934.136261 * ((t.ut) / 36525);
    planets.push({ name: 'Rahu', lon: sid(meanNode) }, { name: 'Ketu', lon: sid(meanNode + 180) });
    const sun = getSunData(now, 28.6139, 77.209);
    const moon = getMoonData(now, 28.6139, 77.209);
    return { now, elong, sub, solstice, equinox, bodies, sunSid: sid(sunLon), moonSid: sid(moonLon), planets, sun, moon };
  }, []);

  return (
    <div>
      <Section title="MoonPhase" note={`Live elongation ${data.elong.toFixed(1)}°. Sizes 24 / 48 / 200; then eight principal phases, then verification angles.`}>
        <MoonPhase elongation={data.elong} size={24} title="small" />
        <MoonPhase elongation={data.elong} size={48} title="medium" />
        <MoonPhase elongation={data.elong} size={200} showLabel />
      </Section>
      <Section title="MoonPhaseStrip">
        <MoonPhaseStrip size={64} />
      </Section>
      <Section title="Verification angles (45, 90, 135, 225, 270, 315)" note="Waxing: right-lit. Waning: left-lit.">
        {[45, 90, 135, 225, 270, 315].map((e) => (
          <MoonPhase key={e} elongation={e} size={90} showLabel />
        ))}
      </Section>
      <Section title="SunDisc">
        <SunDisc size={24} title="Sun" />
        <SunDisc size={64} />
        <SunDisc size={180} />
      </Section>
      <Section title="PlanetGlyph" note="Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu">
        {PLANET_NAMES.map((p) => (
          <span key={p} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4, fontSize: 11 }}>
            <PlanetGlyph body={p} size={56} title={p} />
            {p}
          </span>
        ))}
        {PLANET_NAMES.map((p) => (
          <PlanetGlyph key={`s${p}`} body={p} size={20} />
        ))}
      </Section>
      <Section
        title="EarthGlobe"
        note={`Now: sub-solar ${data.sub.lat.toFixed(2)}°, ${data.sub.lon.toFixed(2)}° (centred on India). Then June solstice 2026 12:00 UTC (expect lat ≈ +23.4°, lon ≈ 0°) and March equinox (lat ≈ 0°) centred on 0°, 0°.`}
      >
        <EarthGlobe subsolarLat={data.sub.lat} subsolarLon={data.sub.lon} size={260} markers={[{ lat: 28.61, lon: 77.21, label: 'Delhi' }]} title="Earth now" />
        <EarthGlobe subsolarLat={data.solstice.lat} subsolarLon={data.solstice.lon} centerLat={0} centerLon={0} size={260} title="June solstice" />
        <EarthGlobe subsolarLat={data.equinox.lat} subsolarLon={data.equinox.lon} centerLat={0} centerLon={0} size={160} title="March equinox" />
        <EarthGlobe subsolarLat={data.sub.lat} subsolarLon={data.sub.lon} size={72} />
        <EarthGlobe subsolarLat={-20} subsolarLon={180} centerLat={60} centerLon={0} size={160} title="far side" />
      </Section>
      <Section title="EclipseDiagram — solar">
        <EclipseDiagram kind="solar" subtype="total" size={420} />
        <EclipseDiagram kind="solar" subtype="annular" size={420} />
        <EclipseDiagram kind="solar" subtype="partial" size={420} />
      </Section>
      <Section title="EclipseDiagram — lunar">
        <EclipseDiagram kind="lunar" subtype="total" size={420} />
        <EclipseDiagram kind="lunar" subtype="partial" size={420} />
        <EclipseDiagram kind="lunar" subtype="penumbral" size={420} />
      </Section>
      <Section title="EclipseDisc" note="Solar: 0.4, 0.8, annular 0.93, total 1.05. Lunar: 0.3, 0.7, total 1.3, penumbral 0.5.">
        <EclipseDisc kind="solar" magnitude={0.4} size={110} />
        <EclipseDisc kind="solar" magnitude={0.8} size={110} />
        <EclipseDisc kind="solar" magnitude={0.93} annular size={110} />
        <EclipseDisc kind="solar" magnitude={1.05} size={110} />
        <EclipseDisc kind="lunar" magnitude={0.3} size={110} />
        <EclipseDisc kind="lunar" magnitude={0.7} size={110} />
        <EclipseDisc kind="lunar" magnitude={1.3} size={110} />
        <EclipseDisc kind="lunar" magnitude={0.5} penumbral size={110} />
        <EclipseDisc kind="solar" magnitude={0.8} size={24} />
        <EclipseDisc kind="lunar" magnitude={0.7} size={24} />
      </Section>
      <Section title="SolarSystemOrbits" note="Heliocentric longitudes now, from astronomy-engine.">
        <SolarSystemOrbits bodies={data.bodies} size={340} />
        <SolarSystemOrbits bodies={data.bodies} size={160} />
      </Section>
      <Section title="SkyWheel" note="Sidereal (Lahiri) positions now, with nodes from the mean-node formula.">
        <SkyWheel sunSidereal={data.sunSid} moonSidereal={data.moonSid} planets={data.planets} size={420} />
        <SkyWheel sunSidereal={data.sunSid} moonSidereal={data.moonSid} size={200} />
      </Section>
      <Section title="DayArc" note="New Delhi, now.">
        <DayArc sunrise={data.sun.sunrise} sunset={data.sun.sunset} moonrise={data.moon.moonrise} moonset={data.moon.moonset} now={data.now} size={440} />
        <DayArc sunrise={data.sun.sunrise} sunset={data.sun.sunset} moonrise={data.moon.moonrise} moonset={data.moon.moonset} now={data.sun.sunrise ? new Date(data.sun.sunrise.getTime() + 4 * 3600000) : data.now} size={300} />
      </Section>
      <Section title="MeteorRadiant + METEOR_SHOWERS">
        <MeteorRadiant size={96} />
        <MeteorRadiant size={24} />
        <table style={{ fontSize: 'var(--text-sm)', borderCollapse: 'collapse' }}>
          <tbody>
            {METEOR_SHOWERS.map((m) => (
              <tr key={m.name} style={{ borderBottom: '1px solid var(--border-primary)' }}>
                <td style={{ padding: '3px 14px 3px 0', fontWeight: 600 }}>{m.name}</td>
                <td style={{ padding: '3px 14px 3px 0' }}>
                  {m.peakMonth}/{m.peakDayStart}
                  {m.peakDayEnd !== m.peakDayStart ? `–${m.peakDayEnd}` : ''}
                </td>
                <td>{m.zhr ?? 'variable'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>
    </div>
  );
}
