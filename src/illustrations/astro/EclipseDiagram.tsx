import { useId } from 'react';
import { Svg, LINE, GOLD, ACCENT, FONT, OCEAN, cssId, fmt } from './common';

export type EclipseKind = 'solar' | 'lunar';
export type EclipseSubtype = 'total' | 'annular' | 'partial' | 'penumbral';

interface EclipseDiagramProps {
  kind: EclipseKind;
  subtype?: EclipseSubtype;
  size?: number;
  className?: string;
  title?: string;
}

const MOON = '#8A8266';
const W = 420;
const H = 180;
const AX = 90;

function Label({ x, y, children, anchor = 'middle' }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <text x={x} y={y} fontSize={9.5} fontFamily={FONT} fill={LINE} textAnchor={anchor} opacity={0.85}>
      {children}
    </text>
  );
}

const poly = (pts: [number, number][]) => pts.map(([x, y]) => `${fmt(x)},${fmt(y)}`).join(' ');

/** Schematic geometry of an eclipse. Sizes and distances are deliberately not to scale. */
export function EclipseDiagram({ kind, subtype, size = 420, className, title }: EclipseDiagramProps) {
  const uid = cssId(useId());
  const st: EclipseSubtype = subtype ?? (kind === 'solar' ? 'total' : 'total');
  return (
    <Svg width={size} height={Math.round((size * H) / W)} viewBox={`0 0 ${W} ${H}`} className={className} title={title ?? `${st} ${kind} eclipse geometry (schematic)`}>
      <defs>
        <clipPath id={`${uid}-c`}>
          <rect x={0} y={0} width={W} height={H} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${uid}-c)`}>{kind === 'solar' ? <Solar st={st} /> : <Lunar st={st} />}</g>
    </Svg>
  );
}

function Solar({ st }: { st: EclipseSubtype }) {
  const xs = 50;
  const Rs = 42;
  const xm = 250;
  const xe = 350;
  const re = 20;
  const d = xm - xs;
  const xEnd = 410;
  // Moon radius chosen so the umbra apex lands where the diagram needs it.
  const apex = st === 'total' ? 334 : st === 'annular' ? 300 : 312;
  const rm = st === 'partial' || st === 'penumbral' ? 10 : (Rs * (apex - xm)) / (d + apex - xm);
  const apexReal = xm + (rm * d) / (Rs - rm);
  const k = rm / (apexReal - xm);
  const c = xs + (d * Rs) / (Rs + rm);
  const m = Rs / (c - xs);
  const earthY = st === 'partial' || st === 'penumbral' ? AX + 44 : AX;
  const note =
    st === 'total'
      ? 'Total: the Moon’s umbra reaches Earth — the Sun is fully covered inside it.'
      : st === 'annular'
        ? 'Annular: the umbra tip falls short of Earth; inside the antumbra a ring of Sun remains.'
        : 'Partial: only the penumbra reaches Earth — the Sun is partly covered.';
  const head = st === 'total' ? 'Total solar eclipse' : st === 'annular' ? 'Annular solar eclipse' : 'Partial solar eclipse';
  const umbraTip = apexReal <= xEnd;
  return (
    <>
      <Label x={14} y={16} anchor="start">{head}</Label>
      {/* penumbra */}
      <polygon points={poly([[c, AX], [xEnd, AX - m * (xEnd - c)], [xEnd, AX + m * (xEnd - c)]])} fill={GOLD} opacity={0.22} />
      <polyline points={poly([[xEnd, AX - m * (xEnd - c)], [c, AX], [xEnd, AX + m * (xEnd - c)]])} fill="none" stroke={GOLD} strokeWidth={0.8} strokeDasharray="3 2" />
      {/* umbra */}
      <polygon points={poly([[xm, AX - rm], [apexReal, AX], [xm, AX + rm]])} fill={LINE} opacity={0.6} />
      {/* antumbra */}
      {umbraTip && <polygon points={poly([[apexReal, AX], [xEnd, AX - k * (xEnd - apexReal)], [xEnd, AX + k * (xEnd - apexReal)]])} fill={LINE} opacity={0.16} />}
      {/* tangent construction lines */}
      <g stroke={LINE} strokeWidth={0.6} opacity={0.45}>
        <line x1={xs} y1={AX - Rs} x2={xm} y2={AX - rm} />
        <line x1={xs} y1={AX + Rs} x2={xm} y2={AX + rm} />
        <line x1={xs} y1={AX - Rs} x2={xm} y2={AX + rm} />
        <line x1={xs} y1={AX + Rs} x2={xm} y2={AX - rm} />
        <line x1={14} y1={AX} x2={xEnd} y2={AX} strokeDasharray="1 4" />
      </g>
      <circle cx={xs} cy={AX} r={Rs} fill="#E5AE3F" stroke={ACCENT} strokeOpacity={0.5} />
      <circle cx={xm} cy={AX} r={rm} fill={MOON} stroke={LINE} strokeWidth={0.8} />
      <circle cx={xe} cy={earthY} r={re} fill="var(--bg-primary, #F5EFE3)" />
      <circle cx={xe} cy={earthY} r={re} fill={OCEAN} stroke={LINE} strokeWidth={1} />
      <Label x={xs} y={AX + Rs + 14}>Sun</Label>
      <Label x={xm} y={AX - rm - 8}>Moon</Label>
      <Label x={xe} y={st === 'annular' ? earthY - re - 7 : earthY + re + 13}>Earth</Label>
      {st !== 'partial' && st !== 'penumbral' && <Label x={(xm + apexReal) / 2} y={AX + rm + 14}>umbra</Label>}
      <Label x={xm + 60} y={AX - m * (xm + 60 - c) + 14}>penumbra</Label>
      {st === 'annular' && <Label x={W - 6} y={AX + 40} anchor="end">antumbra</Label>}
      <Label x={14} y={H - 8} anchor="start">{note}</Label>
      <Label x={W - 8} y={16} anchor="end">Schematic — not to scale</Label>
    </>
  );
}

function Lunar({ st }: { st: EclipseSubtype }) {
  const xs = 40;
  const Rs = 20;
  const xe = 170;
  const re = 14;
  const L = 307;
  const c = xs + ((xe - xs) * Rs) / (Rs + re);
  const m = Rs / (c - xs);
  const xEnd = 410;
  const xm = 270;
  const um = re * (1 - (xm - xe) / L);
  const off = st === 'total' ? 0 : st === 'partial' ? um : um + 14;
  const moonY = AX + off;
  const head = st === 'total' ? 'Total lunar eclipse' : st === 'partial' ? 'Partial lunar eclipse' : 'Penumbral lunar eclipse';
  const note =
    st === 'total'
      ? 'Total: the whole Moon passes through Earth’s umbra, dimmed to a coppery red.'
      : st === 'partial'
        ? 'Partial: part of the Moon enters the umbra while the rest stays in penumbra.'
        : 'Penumbral: the Moon crosses only the penumbra — a subtle dimming.';
  return (
    <>
      <Label x={14} y={16} anchor="start">{head}</Label>
      <polygon points={poly([[c, AX], [xEnd, AX - m * (xEnd - c)], [xEnd, AX + m * (xEnd - c)]])} fill={LINE} opacity={0.1} />
      <polyline points={poly([[xEnd, AX - m * (xEnd - c)], [c, AX], [xEnd, AX + m * (xEnd - c)]])} fill="none" stroke={LINE} strokeWidth={0.7} strokeDasharray="3 2" opacity={0.6} />
      <polygon points={poly([[xe, AX - re], [xEnd, AX - re * (1 - (xEnd - xe) / L)], [xEnd, AX + re * (1 - (xEnd - xe) / L)], [xe, AX + re]])} fill={LINE} opacity={0.34} />
      <g stroke={LINE} strokeWidth={0.6} opacity={0.4}>
        <line x1={xs} y1={AX - Rs} x2={xe} y2={AX - re} />
        <line x1={xs} y1={AX + Rs} x2={xe} y2={AX + re} />
        <line x1={14} y1={AX} x2={xEnd} y2={AX} strokeDasharray="1 4" />
      </g>
      <circle cx={xs} cy={AX} r={Rs} fill="#E5AE3F" stroke={ACCENT} strokeOpacity={0.5} />
      <circle cx={xe} cy={AX} r={re} fill="var(--bg-primary, #F5EFE3)" />
      <circle cx={xe} cy={AX} r={re} fill={OCEAN} stroke={LINE} strokeWidth={1} />
      <circle cx={xm} cy={moonY} r={6} fill={st === 'total' ? '#A5543A' : MOON} stroke={LINE} strokeWidth={0.8} />
      <Label x={xs} y={AX + Rs + 14}>Sun</Label>
      <Label x={xe} y={AX + re + 14}>Earth</Label>
      <Label x={xm} y={moonY - 11}>Moon</Label>
      <Label x={xe + 60} y={AX + 22}>umbra</Label>
      <Label x={xm + 80} y={AX - m * (xm + 80 - c) + 14}>penumbra</Label>
      <Label x={14} y={H - 8} anchor="start">{note}</Label>
      <Label x={W - 8} y={16} anchor="end">Schematic — not to scale</Label>
    </>
  );
}

interface EclipseDiscProps {
  kind: EclipseKind;
  /** Solar: fraction of the Sun's diameter covered (≥1 = total). Lunar: umbral magnitude (≥1 = total); when `penumbral`, the penumbral magnitude. */
  magnitude: number;
  /** Solar only: Moon centred but too small to cover the Sun. */
  annular?: boolean;
  /** Lunar only: Moon inside the penumbra, not the umbra. */
  penumbral?: boolean;
  size?: number;
  className?: string;
  title?: string;
}

/** Close-up of the disc overlap at a given magnitude (not to angular scale for the lunar penumbra). */
export function EclipseDisc({ kind, magnitude, annular, penumbral, size = 96, className, title }: EclipseDiscProps) {
  const uid = cssId(useId());
  const label = title ?? `${kind} eclipse, magnitude ${magnitude.toFixed(2)}`;
  if (kind === 'solar') {
    const rs = 24;
    const total = !annular && magnitude >= 1;
    const rm = annular ? rs * Math.min(0.97, Math.max(0.8, magnitude)) : total ? rs * 1.03 : rs;
    // Keep the Sun/Moon pair centred so it never clips: each body sits half the separation from the origin.
    const dist = annular || total ? 0 : 2 * rs * (1 - Math.max(0, magnitude));
    const ox = (dist / 2) * Math.cos(0.7);
    const oy = (dist / 2) * Math.sin(0.7);
    return (
      <Svg width={size} height={size} viewBox="-50 -50 100 100" className={className} title={label}>
        {total && (
          <g stroke={GOLD} strokeLinecap="round" opacity={0.75}>
            {Array.from({ length: 24 }, (_, i) => {
              const a = (i / 24) * Math.PI * 2;
              const r2 = i % 2 ? 36 : 44;
              return <line key={i} x1={fmt(Math.cos(a) * 27)} y1={fmt(Math.sin(a) * 27)} x2={fmt(Math.cos(a) * r2)} y2={fmt(Math.sin(a) * r2)} strokeWidth={i % 2 ? 0.7 : 1.1} />;
            })}
          </g>
        )}
        {!total && <circle cx={fmt(-ox)} cy={fmt(oy)} r={rs} fill="#E5AE3F" />}
        <circle cx={fmt(-ox)} cy={fmt(oy)} r={rs} fill="none" stroke={ACCENT} strokeOpacity={0.5} />
        <circle cx={fmt(ox)} cy={fmt(-oy)} r={rm} fill="#1B2136" stroke={LINE} strokeOpacity={0.6} strokeWidth={0.8} />
        {total && <circle r={rs + 0.5} fill="none" stroke="#FFF3CF" strokeOpacity={0.5} strokeWidth={0.8} />}
      </Svg>
    );
  }
  const rmn = 18;
  const ru = rmn * 2.7;
  const centered = !penumbral && magnitude >= 1;
  const dist = Math.max(0, ru + rmn - 2 * rmn * magnitude);
  const ux = -dist * Math.cos(0.35);
  const uy = dist * Math.sin(0.35);
  const depth = Math.min(1, Math.max(0, magnitude));
  return (
    <Svg width={size} height={size} viewBox="-50 -50 100 100" className={className} title={label}>
      <defs>
        <clipPath id={`${uid}-moon`}>
          <circle r={rmn} />
        </clipPath>
      </defs>
      <circle r={rmn} fill="#F1E8CB" />
      <g clipPath={`url(#${uid}-moon)`}>
        {penumbral ? (
          <rect x={-30} y={-30} width={60} height={60} fill="#2A2438" opacity={0.12 + 0.3 * depth} />
        ) : centered ? (
          <rect x={-30} y={-30} width={60} height={60} fill="#7A2E1C" opacity={0.78} />
        ) : (
          <circle cx={fmt(ux)} cy={fmt(uy)} r={ru} fill="#4A1C14" opacity={0.62} />
        )}
      </g>
      {!penumbral && <circle cx={centered ? 0 : fmt(ux)} cy={centered ? 0 : fmt(uy)} r={ru} fill="none" stroke={LINE} strokeOpacity={0.55} strokeWidth={0.8} strokeDasharray="2.5 2.5" />}
      <circle r={rmn} fill="none" stroke={LINE} strokeOpacity={0.7} strokeWidth={1} />
    </Svg>
  );
}
