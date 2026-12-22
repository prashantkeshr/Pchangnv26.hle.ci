import { FILL, GOLD, LINE } from './common';

export function Kanya() {
  const ears = [12, 18, 24, 30];
  return (
    <g>
      <circle cx="26" cy="12" r="4.5" fill={FILL} />
      <path d="M22 9 C22 5 28 4 30 8" />
      <circle cx="23" cy="6.5" r="2" />
      <path d="M26 17 C21 23 19 38 16 56 L40 56 C37 40 35 25 29 17" fill={FILL} />
      <path d="M21 31 H35" />
      <path d="M18 46 C24 49 32 49 38 46" opacity="0.55" />
      <path d="M30 22 L42 28" />
      <path d="M44 56 V12" stroke={GOLD} strokeWidth="1.6" />
      {ears.map((y) => (
        <g key={y} stroke={GOLD}>
          <path d={`M44 ${y + 4} C40 ${y + 3} 39 ${y} 40 ${y - 2} C43 ${y - 1} 44 ${y + 1} 44 ${y + 4} Z`} fill={FILL} />
          <path d={`M44 ${y + 4} C48 ${y + 3} 49 ${y} 48 ${y - 2} C45 ${y - 1} 44 ${y + 1} 44 ${y + 4} Z`} fill={FILL} />
        </g>
      ))}
      <path d="M44 12 C43 9 44 7 44 6 C45 8 45 10 44 12 Z" stroke={GOLD} />
      <circle cx="23.5" cy="12" r="1" fill={LINE} stroke="none" />
    </g>
  );
}


