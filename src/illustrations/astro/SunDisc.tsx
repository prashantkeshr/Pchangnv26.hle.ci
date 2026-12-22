import { useId } from 'react';
import type { IllustrationProps } from '@/illustrations/types';
import { Svg, GOLD, ACCENT, cssId, rad, fmt } from './common';

/** Solar disc with a restrained, chart-like corona: fine alternating rays and two hairline rings. */
export function SunDisc({ size = 96, className, title }: IllustrationProps) {
  const uid = cssId(useId());
  const c = 50;
  const rays = Array.from({ length: 36 }, (_, i) => {
    const a = rad(i * 10);
    const long = i % 3 === 0;
    const r1 = 31;
    const r2 = long ? 47 : 39;
    return (
      <line
        key={i}
        x1={fmt(c + Math.cos(a) * r1)}
        y1={fmt(c + Math.sin(a) * r1)}
        x2={fmt(c + Math.cos(a) * r2)}
        y2={fmt(c + Math.sin(a) * r2)}
        strokeWidth={long ? 1.4 : 0.8}
        opacity={long ? 0.95 : 0.6}
      />
    );
  });
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" className={className} title={title}>
      <defs>
        <radialGradient id={`${uid}-g`} cx="42%" cy="40%" r="70%">
          <stop offset="0" stopColor="#F6D98A" />
          <stop offset="0.7" stopColor="#E0A93A" />
          <stop offset="1" stopColor="#C98A22" />
        </radialGradient>
      </defs>
      <g stroke={GOLD} strokeLinecap="round" fill="none">
        {rays}
        <circle cx={c} cy={c} r={36.5} strokeWidth={0.6} opacity={0.7} />
      </g>
      <circle cx={c} cy={c} r={26} fill={`url(#${uid}-g)`} stroke={ACCENT} strokeOpacity={0.55} strokeWidth={1} />
    </Svg>
  );
}
