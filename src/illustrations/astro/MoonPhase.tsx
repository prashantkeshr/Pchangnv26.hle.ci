import { useId } from 'react';
import { Svg, LINE, FONT, cssId, rad, fmt, norm360 } from './common';

const MOON_LIT = '#F1E8CB';
const MARIA = '#8A8266';

/** Near-side maria in unit-disc coordinates (x right, y down), as seen from the northern hemisphere. */
const MARIA_SHAPES: { cx: number; cy: number; rx: number; ry: number; rot?: number }[] = [
  { cx: -0.52, cy: -0.02, rx: 0.3, ry: 0.46, rot: -12 }, // Oceanus Procellarum
  { cx: -0.26, cy: -0.46, rx: 0.27, ry: 0.23, rot: 10 }, // Mare Imbrium
  { cx: 0.12, cy: -0.4, rx: 0.17, ry: 0.15 }, // Serenitatis
  { cx: 0.33, cy: -0.1, rx: 0.24, ry: 0.17, rot: 12 }, // Tranquillitatis
  { cx: 0.7, cy: -0.27, rx: 0.1, ry: 0.07 }, // Crisium
  { cx: 0.6, cy: 0.14, rx: 0.12, ry: 0.1, rot: 40 }, // Fecunditatis
  { cx: 0.0, cy: -0.13, rx: 0.09, ry: 0.09 }, // Vaporum
  { cx: -0.2, cy: 0.46, rx: 0.19, ry: 0.13 }, // Nubium
  { cx: -0.5, cy: 0.5, rx: 0.09, ry: 0.09 }, // Humorum
];

export function phaseName(elongation: number): string {
  const e = norm360(elongation);
  if (e < 11.25 || e >= 348.75) return 'New Moon';
  if (e < 78.75) return 'Waxing Crescent';
  if (e < 101.25) return 'First Quarter';
  if (e < 168.75) return 'Waxing Gibbous';
  if (e < 191.25) return 'Full Moon';
  if (e < 258.75) return 'Waning Gibbous';
  if (e < 281.25) return 'Last Quarter';
  return 'Waning Crescent';
}

export function illuminatedFraction(elongation: number): number {
  return (1 - Math.cos(rad(elongation))) / 2;
}

interface MoonPhaseProps {
  /** Moon–Sun ecliptic elongation in degrees: 0 new, 90 first quarter, 180 full, 270 last quarter. */
  elongation: number;
  size?: number;
  className?: string;
  title?: string;
  showLabel?: boolean;
}

export function MoonPhase({ elongation, size = 96, className, title, showLabel }: MoonPhaseProps) {
  const uid = cssId(useId());
  const e = norm360(elongation);
  const waxing = e <= 180;
  const ee = waxing ? e : 360 - e; // 0..180, mirrored for waning
  const r = 46;
  const c = 50;
  const rx = Math.max(Math.abs(Math.cos(rad(ee))) * r, 0.0001);
  // Lit region (waxing orientation: right side lit). Right semicircle top→bottom, then the terminator
  // ellipse arc bottom→top: it bulges right (crescent, sweep 0) before quarter, left (gibbous, sweep 1) after.
  const sweep = ee < 90 ? 0 : 1;
  const lit = `M ${c} ${c - r} A ${r} ${r} 0 0 1 ${c} ${c + r} A ${fmt(rx)} ${r} 0 0 ${sweep} ${c} ${c - r} Z`;
  const flip = waxing ? undefined : `translate(${2 * c} 0) scale(-1 1)`;
  const strokeW = size < 40 ? 3 : 1.6;
  const mariaOn = (fill: string, opacity: number) => (
    <g fill={fill} opacity={opacity}>
      {MARIA_SHAPES.map((m, i) => (
        <ellipse
          key={i}
          cx={c + m.cx * r}
          cy={c + m.cy * r}
          rx={m.rx * r}
          ry={m.ry * r}
          transform={m.rot ? `rotate(${m.rot} ${c + m.cx * r} ${c + m.cy * r})` : undefined}
        />
      ))}
    </g>
  );
  const pct = Math.round(illuminatedFraction(e) * 100);
  const label = `${phaseName(e)} · ${pct}%`;

  const svg = (
    <Svg width={size} height={size} viewBox="0 0 100 100" className={className} title={title ?? (showLabel ? undefined : label)}>
      <defs>
        <clipPath id={`${uid}-disc`}>
          <circle cx={c} cy={c} r={r} />
        </clipPath>
        <filter id={`${uid}-blur`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={size < 40 ? 0.8 : 1.6} />
        </filter>
        <filter id={`${uid}-edge`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={size < 40 ? 0.5 : 1.1} />
        </filter>
        <mask id={`${uid}-lit`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
          <path d={lit} transform={flip} fill="#fff" filter={`url(#${uid}-edge)`} />
        </mask>
        <radialGradient id={`${uid}-limb`} cx="50%" cy="50%" r="50%">
          <stop offset="0.62" stopColor="#6F6140" stopOpacity="0" />
          <stop offset="1" stopColor="#6F6140" stopOpacity="0.42" />
        </radialGradient>
      </defs>
      {/* dark limb with earthshine */}
      <circle cx={c} cy={c} r={r} fill={LINE} opacity={0.15} />
      <g clipPath={`url(#${uid}-disc)`} filter={`url(#${uid}-blur)`}>{mariaOn(LINE, 0.1)}</g>
      {/* lit portion */}
      <g mask={`url(#${uid}-lit)`}>
        <circle cx={c} cy={c} r={r} fill={MOON_LIT} />
        <g clipPath={`url(#${uid}-disc)`} filter={`url(#${uid}-blur)`}>{mariaOn(MARIA, 0.42)}</g>
        <circle cx={c} cy={c} r={r} fill={`url(#${uid}-limb)`} />
      </g>
      <circle cx={c} cy={c} r={r} fill="none" stroke={LINE} strokeOpacity={0.7} strokeWidth={strokeW} />
    </Svg>
  );

  if (!showLabel) return svg;
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
      {svg}
      <span style={{ fontFamily: FONT, fontSize: 12, color: LINE, textAlign: 'center' }}>{label}</span>
    </span>
  );
}

const STRIP: { e: number; name: string }[] = [
  { e: 0, name: 'New' },
  { e: 45, name: 'Waxing crescent' },
  { e: 90, name: 'First quarter' },
  { e: 135, name: 'Waxing gibbous' },
  { e: 180, name: 'Full' },
  { e: 225, name: 'Waning gibbous' },
  { e: 270, name: 'Last quarter' },
  { e: 315, name: 'Waning crescent' },
];

export function MoonPhaseStrip({ size = 56, className }: { size?: number; className?: string }) {
  return (
    <div className={className} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-start' }}>
      {STRIP.map((p) => (
        <span key={p.e} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 4, width: size + 24 }}>
          <MoonPhase elongation={p.e} size={size} title={`${p.name} (${p.e}°)`} />
          <span style={{ fontFamily: FONT, fontSize: 11, color: LINE, textAlign: 'center', lineHeight: 1.2 }}>{p.name}</span>
        </span>
      ))}
    </div>
  );
}
