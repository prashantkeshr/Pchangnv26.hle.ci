import { Svg, LINE, GOLD, ACCENT2, FONT, formatTimeTz, dayKeyTz, rad, fmt } from './common';

interface Props {
  sunrise: Date | null;
  sunset: Date | null;
  moonrise?: Date | null;
  moonset?: Date | null;
  now?: Date;
  tz?: string;
  size?: number;
  className?: string;
  title?: string;
}

const DAY = 86400000;

/** Horizon-arc diagram: the Sun's daytime path with rise/set/midday ticks, plus the Moon's arc as a secondary dashed path. */
export function DayArc({ sunrise, sunset, moonrise, moonset, now, tz = 'Asia/Kolkata', size = 400, className, title }: Props) {
  const W = 400;
  const H = 214;
  const cx = 200;
  const hy = 146;
  const rx = 148;
  const ry = 96;
  const point = (f: number, rxx: number, ryy: number) => {
    const th = Math.PI * (1 - f);
    return { x: cx + rxx * Math.cos(th), y: hy - ryy * Math.sin(th) };
  };

  let sunF: number | null = null;
  if (sunrise && sunset && now) {
    const f = (now.getTime() - sunrise.getTime()) / (sunset.getTime() - sunrise.getTime());
    if (f >= 0 && f <= 1) sunF = f;
  }

  const mrx = 100;
  const mry = 58;
  let moonF: number | null = null;
  let moonSetNextDay = false;
  if (moonrise && moonset) {
    const rise = moonrise.getTime();
    let set = moonset.getTime();
    const rolled = set < rise;
    if (rolled) set += DAY;
    moonSetNextDay = rolled || dayKeyTz(moonset, tz) !== dayKeyTz(moonrise, tz);
    if (now) {
      for (const shift of [0, -DAY, DAY]) {
        const f = (now.getTime() - shift - rise) / (set - rise);
        if (f >= 0 && f <= 1) {
          moonF = f;
          break;
        }
      }
    }
  }

  const sp = sunF !== null ? point(sunF, rx, ry) : null;
  const mp = moonF !== null ? point(moonF, mrx, mry) : null;
  const sunMid = sunrise && sunset ? new Date((sunrise.getTime() + sunset.getTime()) / 2) : null;

  const tick = (x: number, y1: number, y2: number) => <line x1={x} y1={y1} x2={x} y2={y2} stroke={LINE} strokeWidth={0.9} />;
  const txt = (x: number, y: number, s: string, opts: { size?: number; weight?: number; anchor?: 'start' | 'middle' | 'end'; op?: number; fill?: string } = {}) => (
    <text x={x} y={y} fontSize={opts.size ?? 10} fontWeight={opts.weight ?? 500} fontFamily={FONT} fill={opts.fill ?? LINE} textAnchor={opts.anchor ?? 'middle'} opacity={opts.op ?? 1}>
      {s}
    </text>
  );

  return (
    <Svg width={size} height={Math.round((size * H) / W)} viewBox={`0 0 ${W} ${H}`} className={className} title={title ?? 'Sun and Moon rise, set and current position'}>
      <rect x={20} y={hy} width={360} height={60} fill={LINE} opacity={0.06} />
      <path d={`M${cx - rx} ${hy} A${rx} ${ry} 0 0 1 ${cx + rx} ${hy} Z`} fill={GOLD} opacity={0.1} />
      <path d={`M${cx - rx} ${hy} A${rx} ${ry} 0 0 1 ${cx + rx} ${hy}`} fill="none" stroke={GOLD} strokeWidth={1.6} />
      {moonrise && moonset && <path d={`M${cx - mrx} ${hy} A${mrx} ${mry} 0 0 1 ${cx + mrx} ${hy}`} fill="none" stroke={ACCENT2} strokeWidth={1.1} strokeDasharray="4 3" opacity={0.85} />}
      <line x1={20} y1={hy} x2={380} y2={hy} stroke={LINE} strokeWidth={1.1} />
      {/* sun ticks */}
      {tick(cx - rx, hy - 5, hy + 5)}
      {tick(cx + rx, hy - 5, hy + 5)}
      {txt(cx - rx, hy + 19, 'Sunrise', { size: 9, op: 0.7 })}
      {txt(cx - rx, hy + 32, formatTimeTz(sunrise, tz), { size: 11.5, weight: 700 })}
      {txt(cx + rx, hy + 19, 'Sunset', { size: 9, op: 0.7 })}
      {txt(cx + rx, hy + 32, formatTimeTz(sunset, tz), { size: 11.5, weight: 700 })}
      {sunMid && (
        <>
          {tick(cx, hy - ry - 5, hy - ry + 5)}
          {txt(cx, hy - ry - 18, 'Midday', { size: 9, op: 0.7 })}
          {txt(cx, hy - ry - 7, formatTimeTz(sunMid, tz), { size: 10.5, weight: 700 })}
        </>
      )}
      {/* moon ticks */}
      {moonrise && (
        <>
          {tick(cx - mrx, hy - 4, hy + 4)}
          {txt(cx - mrx, hy + 47, `Moonrise ${formatTimeTz(moonrise, tz)}`, { size: 9.5, fill: ACCENT2, weight: 600 })}
        </>
      )}
      {moonset && (
        <>
          {tick(cx + mrx, hy - 4, hy + 4)}
          {txt(cx + mrx, hy + 47, `Moonset ${formatTimeTz(moonset, tz)}${moonSetNextDay ? ' (+1)' : ''}`, { size: 9.5, fill: ACCENT2, weight: 600 })}
        </>
      )}
      {/* current markers */}
      {sp && (
        <g>
          <circle cx={fmt(sp.x)} cy={fmt(sp.y)} r={10} fill="none" stroke={GOLD} strokeWidth={0.8} />
          <g stroke={GOLD} strokeWidth={1} strokeLinecap="round">
            {Array.from({ length: 12 }, (_, i) => {
              const a = rad(i * 30);
              return <line key={i} x1={fmt(sp.x + Math.cos(a) * 11)} y1={fmt(sp.y + Math.sin(a) * 11)} x2={fmt(sp.x + Math.cos(a) * 14.5)} y2={fmt(sp.y + Math.sin(a) * 14.5)} />;
            })}
          </g>
          <circle cx={fmt(sp.x)} cy={fmt(sp.y)} r={7} fill="#E5AE3F" stroke={GOLD} />
        </g>
      )}
      {mp && (
        <g>
          <circle cx={fmt(mp.x)} cy={fmt(mp.y)} r={6} fill="#F1E8CB" stroke={ACCENT2} strokeWidth={1.2} />
        </g>
      )}
      {now && txt(W - 14, 16, `Now ${formatTimeTz(now, tz)}${sunF === null && sunrise && sunset ? ' · Sun below horizon' : ''}`, { anchor: 'end', size: 10, weight: 600 })}
    </Svg>
  );
}
