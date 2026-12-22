import { Svg, LINE, ACCENT, ACCENT2, GOLD, FONT, rad, fmt, norm360 } from './common';
import { GlyphPaths, isPlanetName } from './PlanetGlyph';

export const RASHI_NAMES = ['Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya', 'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena'];

export const NAKSHATRA_NAMES = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha',
  'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha',
  'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
];

const NAK_SPAN = 360 / 27;

interface Mark {
  name: string;
  lon: number;
}

interface Props {
  sunSidereal: number;
  moonSidereal: number;
  planets?: Mark[];
  size?: number;
  className?: string;
  title?: string;
}

/*
 * Chart convention: sidereal longitude increases clockwise and 0° (start of Mesha) sits at 9 o'clock,
 * so Mesha occupies the upper-left, as in South-Indian-style layouts.
 * The 27 nakshatra segments are the equal 13°20′ divisions only — individual stars are not plotted.
 */
export function SkyWheel({ sunSidereal, moonSidereal, planets = [], size = 400, className, title }: Props) {
  const c = 200;
  const ang = (lon: number) => rad(180 + lon);
  const pt = (lon: number, r: number) => ({ x: c + r * Math.cos(ang(lon)), y: c + r * Math.sin(ang(lon)) });
  const seg = (a: number, b: number, r1: number, r2: number) => {
    const p1 = pt(a, r2);
    const p2 = pt(b, r2);
    const p3 = pt(b, r1);
    const p4 = pt(a, r1);
    return `M${fmt(p1.x)} ${fmt(p1.y)} A${r2} ${r2} 0 0 1 ${fmt(p2.x)} ${fmt(p2.y)} L${fmt(p3.x)} ${fmt(p3.y)} A${r1} ${r1} 0 0 0 ${fmt(p4.x)} ${fmt(p4.y)} Z`;
  };

  const moon = norm360(moonSidereal);
  const moonRashi = Math.floor(moon / 30);
  const moonNak = Math.floor(moon / NAK_SPAN);
  const pada = Math.floor((moon % NAK_SPAN) / (NAK_SPAN / 4)) + 1;

  // Marker placement with simple collision avoidance (stagger inward).
  const marks: (Mark & { r: number })[] = [
    { name: 'Sun', lon: norm360(sunSidereal) },
    { name: 'Moon', lon: moon },
    ...planets.map((p) => ({ ...p, lon: norm360(p.lon) })),
  ]
    .sort((a, b) => a.lon - b.lon)
    .reduce<(Mark & { r: number })[]>((acc, m) => {
      let r = 112;
      const near = acc.filter((o) => Math.min(Math.abs(o.lon - m.lon), 360 - Math.abs(o.lon - m.lon)) < 9);
      if (near.length) r = Math.min(...near.map((o) => o.r)) - 17;
      if (r < 52) r = 112 - ((acc.length % 3) * 17);
      acc.push({ ...m, r });
      return acc;
    }, []);

  return (
    <Svg width={size} height={size} viewBox="0 0 400 400" className={className} title={title ?? `Sidereal zodiac wheel — Moon in ${RASHI_NAMES[moonRashi]}, ${NAKSHATRA_NAMES[moonNak]} nakshatra`}>
      {/* rashi ring */}
      {RASHI_NAMES.map((n, i) => {
        const on = i === moonRashi;
        const mid = pt(i * 30 + 15, 174);
        return (
          <g key={n}>
            <path d={seg(i * 30, (i + 1) * 30, 158, 192)} fill={on ? ACCENT : 'none'} fillOpacity={on ? 0.22 : 0} stroke={LINE} strokeWidth={0.8} strokeOpacity={0.6} />
            <text x={fmt(mid.x)} y={fmt(mid.y - 3)} fontSize={9.5} fontFamily={FONT} fontWeight={on ? 700 : 500} fill={LINE} textAnchor="middle">
              {n}
            </text>
            <text x={fmt(mid.x)} y={fmt(mid.y + 9)} fontSize={8} fontFamily={FONT} fill={LINE} textAnchor="middle" opacity={0.6}>
              {i + 1}
            </text>
          </g>
        );
      })}
      {/* nakshatra ring */}
      {NAKSHATRA_NAMES.map((n, i) => {
        const on = i === moonNak;
        const mid = pt(i * NAK_SPAN + NAK_SPAN / 2, 144.5);
        return (
          <g key={n}>
            <path d={seg(i * NAK_SPAN, (i + 1) * NAK_SPAN, 132, 157)} fill={on ? GOLD : 'none'} fillOpacity={on ? 0.35 : 0} stroke={LINE} strokeWidth={0.5} strokeOpacity={0.45}>
              <title>{n}</title>
            </path>
            <text x={fmt(mid.x)} y={fmt(mid.y + 2.5)} fontSize={7} fontFamily={FONT} fill={LINE} textAnchor="middle" fontWeight={on ? 700 : 400} opacity={on ? 1 : 0.7}>
              {i + 1}
            </text>
          </g>
        );
      })}
      <circle cx={c} cy={c} r={130} fill="none" stroke={LINE} strokeWidth={0.6} opacity={0.4} />
      {/* markers */}
      {marks.map((m) => {
        const outer = pt(m.lon, 132);
        const p = pt(m.lon, m.r);
        const isLum = m.name === 'Sun' || m.name === 'Moon';
        const col = m.name === 'Sun' ? GOLD : m.name === 'Moon' ? ACCENT2 : LINE;
        return (
          <g key={m.name}>
            <line x1={fmt(outer.x)} y1={fmt(outer.y)} x2={fmt(p.x)} y2={fmt(p.y)} stroke={col} strokeWidth={0.7} opacity={0.6} />
            <circle cx={fmt(p.x)} cy={fmt(p.y)} r={9.5} fill="var(--bg-primary, #F5EFE3)" stroke={col} strokeWidth={isLum ? 1.4 : 1} />
            {isPlanetName(m.name) ? (
              <g transform={`translate(${fmt(p.x - 7)} ${fmt(p.y - 7)}) scale(${14 / 24})`} fill="none" stroke={col} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" color={col}>
                <GlyphPaths body={m.name} />
              </g>
            ) : (
              <text x={fmt(p.x)} y={fmt(p.y + 3)} fontSize={8} fontFamily={FONT} fill={col} textAnchor="middle" fontWeight={700}>
                {m.name.slice(0, 2)}
              </text>
            )}
          </g>
        );
      })}
      {/* centre readout */}
      <text x={c} y={c - 6} fontSize={11} fontFamily={FONT} fill={LINE} textAnchor="middle" fontWeight={700}>
        Moon · {RASHI_NAMES[moonRashi]}
      </text>
      <text x={c} y={c + 10} fontSize={9.5} fontFamily={FONT} fill={LINE} textAnchor="middle" opacity={0.85}>
        {NAKSHATRA_NAMES[moonNak]}
      </text>
      <text x={c} y={c + 23} fontSize={8.5} fontFamily={FONT} fill={LINE} textAnchor="middle" opacity={0.65}>
        pada {pada} · {(moon % 30).toFixed(1)}°
      </text>
    </Svg>
  );
}
