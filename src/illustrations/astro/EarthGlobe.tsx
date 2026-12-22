import { useId } from 'react';
import * as Astronomy from 'astronomy-engine';
import { Svg, LINE, ACCENT, GOLD, OCEAN, FONT, cssId, rad, fmt } from './common';

/** Sub-solar point (where the Sun is at the zenith) for an instant. Longitude east-positive, -180..180. */
export function subsolarPoint(date: Date): { lat: number; lon: number } {
  const t = Astronomy.MakeTime(date);
  const eq = Astronomy.Equator(Astronomy.Body.Sun, t, new Astronomy.Observer(0, 0, 0), true, true);
  const gast = Astronomy.SiderealTime(t); // hours
  let lon = (eq.ra - gast) * 15;
  lon = ((((lon + 180) % 360) + 360) % 360) - 180;
  return { lat: eq.dec, lon };
}

interface Marker {
  lat: number;
  lon: number;
  label?: string;
}

interface EarthGlobeProps {
  subsolarLat: number;
  subsolarLon: number;
  centerLat?: number;
  centerLon?: number;
  size?: number;
  markers?: Marker[];
  className?: string;
  title?: string;
}

/**
 * Orthographic graticule globe with a computed day/night terminator.
 * Continent outlines are intentionally omitted: this is an astronomical diagram, not a map,
 * and hand-drawn coastlines would add inaccuracy without adding information.
 */
export function EarthGlobe({
  subsolarLat,
  subsolarLon,
  centerLat = 20,
  centerLon = 78,
  size = 240,
  markers = [],
  className,
  title,
}: EarthGlobeProps) {
  const uid = cssId(useId());
  const cx = 120;
  const cy = 120;
  const R = 100;
  const lat0 = rad(centerLat);

  // View-space: x right, y up, z toward viewer.
  const proj = (latD: number, lonD: number, lon0D = centerLon) => {
    const phi = rad(latD);
    const dl = rad(lonD - lon0D);
    return {
      x: Math.cos(phi) * Math.sin(dl),
      y: Math.cos(lat0) * Math.sin(phi) - Math.sin(lat0) * Math.cos(phi) * Math.cos(dl),
      z: Math.sin(lat0) * Math.sin(phi) + Math.cos(lat0) * Math.cos(phi) * Math.cos(dl),
    };
  };
  const sx = (p: { x: number }) => fmt(cx + R * p.x);
  const sy = (p: { y: number }) => fmt(cy - R * p.y);

  const visiblePaths = (pts: { x: number; y: number; z: number }[]) => {
    const out: string[] = [];
    let cur = '';
    for (const p of pts) {
      if (p.z >= 0) cur += `${cur ? 'L' : 'M'}${sx(p)} ${sy(p)}`;
      else if (cur) {
        out.push(cur);
        cur = '';
      }
    }
    if (cur) out.push(cur);
    return out;
  };

  const meridian = (lon: number) => visiblePaths(Array.from({ length: 61 }, (_, i) => proj(-90 + i * 3, lon)));
  const parallel = (lat: number) => visiblePaths(Array.from({ length: 121 }, (_, i) => proj(lat, -180 + i * 3)));

  const tropic = 23.44;
  const polar = 66.56;
  const regularParallels = [-75, -60, -45, -30, -15, 15, 30, 45, 60, 75].filter((l) => Math.abs(Math.abs(l) - polar) > 3 && Math.abs(Math.abs(l) - tropic) > 3);
  const meridians = Array.from({ length: 12 }, (_, i) => -180 + i * 30);

  // Night region.
  const s = proj(subsolarLat, subsolarLon);
  const n = Math.hypot(s.x, s.y);
  let nightD: string | null = null;
  let terminator: string | null = null;
  if (n < 1e-6) {
    if (s.z < 0) nightD = `M ${cx - R} ${cy} A ${R} ${R} 0 1 0 ${cx + R} ${cy} A ${R} ${R} 0 1 0 ${cx - R} ${cy} Z`;
  } else {
    const ux = -s.y / n;
    const uy = s.x / n;
    const vx = -s.z * uy;
    const vy = s.z * ux;
    const pts: string[] = [];
    for (let i = 0; i <= 90; i++) {
      const t = (i / 90) * Math.PI;
      const x = ux * Math.cos(t) + vx * Math.sin(t);
      const y = uy * Math.cos(t) + vy * Math.sin(t);
      pts.push(`${fmt(cx + R * x)} ${fmt(cy - R * y)}`);
    }
    terminator = `M${pts.join('L')}`;
    // Visible terminator runs A=u → B=-u; the clockwise limb arc from B back to A bounds the night side.
    nightD = `M${pts.join('L')} A ${R} ${R} 0 0 1 ${pts[0]} Z`;
  }

  const north = proj(90, 0);
  const axis = { x1: cx - 1.1 * R * north.x, y1: cy + 1.1 * R * north.y, x2: cx + 1.1 * R * north.x, y2: cy - 1.1 * R * north.y };
  const northVisible = north.z >= 0;

  const vis = markers.map((m) => ({ ...m, p: proj(m.lat, m.lon) })).filter((m) => m.p.z >= 0);

  return (
    <Svg width={size} height={size} viewBox="0 0 240 240" className={className} title={title}>
      <defs>
        <clipPath id={`${uid}-disc`}>
          <circle cx={cx} cy={cy} r={R} />
        </clipPath>
        <filter id={`${uid}-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <circle cx={cx} cy={cy} r={R} fill={OCEAN} />
      {nightD && (
        <g clipPath={`url(#${uid}-disc)`}>
          <path d={nightD} fill="#0B1226" opacity={0.22} filter={`url(#${uid}-soft)`} />
          <path d={nightD} fill="#0B1226" opacity={0.26} />
        </g>
      )}
      <g clipPath={`url(#${uid}-disc)`} fill="none" strokeLinecap="round">
        <g stroke={LINE} strokeWidth={0.5} opacity={0.38}>
          {meridians.flatMap((l) => meridian(l).map((d, i) => <path key={`m${l}-${i}`} d={d} />))}
          {regularParallels.flatMap((l) => parallel(l).map((d, i) => <path key={`p${l}-${i}`} d={d} />))}
        </g>
        <g stroke={LINE} strokeWidth={0.7} opacity={0.5} strokeDasharray="1.5 2.5">
          {[polar, -polar].flatMap((l) => parallel(l).map((d, i) => <path key={`pc${l}-${i}`} d={d} />))}
        </g>
        <g stroke={GOLD} strokeWidth={0.9} opacity={0.9} strokeDasharray="4 2.5">
          {[tropic, -tropic].flatMap((l) => parallel(l).map((d, i) => <path key={`t${l}-${i}`} d={d} />))}
        </g>
        <g stroke={ACCENT} strokeWidth={1.1} opacity={0.85}>
          {parallel(0).map((d, i) => (
            <path key={`eq${i}`} d={d} />
          ))}
        </g>
        {terminator && <path d={terminator} stroke={LINE} strokeWidth={0.6} opacity={0.45} />}
      </g>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={LINE} strokeWidth={1.2} opacity={0.8} />
      <line {...axis} stroke={LINE} strokeWidth={0.7} strokeDasharray="3 2" opacity={0.6} />
      {northVisible && (
        <text x={fmt(axis.x2)} y={fmt(axis.y2 - 4)} fontSize={9} fontFamily={FONT} fill={LINE} textAnchor="middle" fontWeight={600}>
          N
        </text>
      )}
      {s.z >= 0 && (
        <g>
          <circle cx={sx(s)} cy={sy(s)} r={6.5} fill="none" stroke={GOLD} strokeWidth={1} />
          <circle cx={sx(s)} cy={sy(s)} r={3} fill={GOLD} />
        </g>
      )}
      {vis.map((m, i) => (
        <g key={i}>
          <circle cx={sx(m.p)} cy={sy(m.p)} r={3.2} fill={ACCENT} stroke="#fff" strokeWidth={0.8} />
          {m.label && (
            <text x={fmt(cx + R * m.p.x + 6)} y={fmt(cy - R * m.p.y + 3)} fontSize={9} fontFamily={FONT} fill={LINE} fontWeight={600}>
              {m.label}
            </text>
          )}
        </g>
      ))}
    </Svg>
  );
}
