import { ACC, FILL, GOLD, LINE } from './common';

function Fish() {
  return (
    <g>
      <path d="M-19 0 C-11 -10 6 -10 14 -2 L21 -9 C20 -4 20 4 21 9 L14 2 C6 10 -11 10 -19 0 Z" fill={FILL} />
      <path d="M-4 -7.5 C0 -13 6 -12 8 -6" stroke={GOLD} />
      <path d="M-9 -5 C-6 -1 -6 1 -9 5" />
      <path d="M-1 -3 C1 -1 1 1 -1 3 M5 -3 C7 -1 7 1 5 3" opacity="0.55" />
      <circle cx="-14" cy="-1.5" r="1.1" fill={LINE} stroke="none" />
      <path d="M-3 6 C0 9.5 4 9.5 6 6.5" stroke={GOLD} opacity="0.8" />
    </g>
  );
}

export function Meena() {
  return (
    <g>
      <g transform="translate(30 17) rotate(-8) scale(0.9)">
        <Fish />
      </g>
      <g transform="translate(34 47) scale(-0.9 0.9) rotate(-8)">
        <Fish />
      </g>
      <path d="M11 20 C1 26 1 42 13 47" stroke={ACC} strokeWidth="1.2" />
      <path d="M53 17 C63 24 63 40 54 47" stroke={ACC} strokeWidth="1.2" />
    </g>
  );
}


