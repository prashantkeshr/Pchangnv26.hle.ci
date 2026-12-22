import { Svg, LINE, ACCENT, FONT, rad, fmt } from './common';

export interface OrbitBody {
  name: string;
  /** Heliocentric ecliptic longitude in degrees (counter-clockwise seen from the north ecliptic pole). */
  helioLon: number;
  radiusAu: number;
}

interface Props {
  bodies: OrbitBody[];
  size?: number;
  className?: string;
  title?: string;
}

/** Top-down orbit diagram. Radii are symlog-scaled (compressed) so inner and outer planets share one view. */
export function SolarSystemOrbits({ bodies, size = 320, className, title }: Props) {
  const c = 150;
  const Rmax = 128;
  const a0 = 0.3;
  const amax = Math.max(1, ...bodies.map((b) => b.radiusAu));
  const scale = (a: number) => (Rmax * Math.log(1 + a / a0)) / Math.log(1 + amax / a0);
  return (
    <Svg width={size} height={size} viewBox="0 0 300 300" className={className} title={title ?? 'Heliocentric positions of the planets (compressed radial scale)'}>
      <line x1={c} y1={c} x2={c + Rmax + 12} y2={c} stroke={LINE} strokeWidth={0.6} strokeDasharray="2 3" opacity={0.5} />
      <text x={c + Rmax + 12} y={c - 4} fontSize={7} fontFamily={FONT} fill={LINE} textAnchor="end" opacity={0.7}>
        0° (J2000 equinox)
      </text>
      {bodies.map((b) => {
        const r = scale(b.radiusAu);
        const earth = b.name === 'Earth';
        return <circle key={`o-${b.name}`} cx={c} cy={c} r={fmt(r)} fill="none" stroke={earth ? ACCENT : LINE} strokeWidth={earth ? 0.9 : 0.5} opacity={earth ? 0.8 : 0.35} />;
      })}
      <circle cx={c} cy={c} r={5.5} fill="#E5AE3F" stroke={ACCENT} strokeOpacity={0.5} strokeWidth={0.8} />
      {bodies.map((b) => {
        const r = scale(b.radiusAu);
        const a = rad(b.helioLon);
        const x = c + r * Math.cos(a);
        const y = c - r * Math.sin(a);
        const earth = b.name === 'Earth';
        const cosA = Math.cos(a);
        const anchor = cosA > 0.35 ? 'start' : cosA < -0.35 ? 'end' : 'middle';
        const lx = c + r * cosA + (anchor === 'start' ? 7 : anchor === 'end' ? -7 : 0);
        const ly = c - r * Math.sin(a) + (anchor === 'middle' ? (Math.sin(a) >= 0 ? -8 : 13) : 3);
        return (
          <g key={b.name}>
            {earth && <circle cx={fmt(x)} cy={fmt(y)} r={7.5} fill="none" stroke={ACCENT} strokeWidth={0.9} />}
            <circle cx={fmt(x)} cy={fmt(y)} r={earth ? 3.6 : 2.8} fill={earth ? ACCENT : LINE} stroke="var(--bg-primary, #F5EFE3)" strokeWidth={0.8} />
            {size >= 220 && (
              <text x={fmt(lx)} y={fmt(ly)} fontSize={7.5} fontFamily={FONT} fill={earth ? ACCENT : LINE} fontWeight={earth ? 700 : 500} textAnchor={anchor}>
                {b.name}
              </text>
            )}
          </g>
        );
      })}
      {size >= 220 && <text x={c} y={292} fontSize={7} fontFamily={FONT} fill={LINE} textAnchor="middle" opacity={0.65}>
        Radial scale compressed (log) — angular positions are true
      </text>}
    </Svg>
  );
}
