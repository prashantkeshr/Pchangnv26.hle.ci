import { ACC, FILL, LINE } from './common';

export function Vrishabha() {
  return (
    <g>
      <path d="M22 25 C21 36 25 46 28 52 C30 56 34 56 36 52 C39 46 43 36 42 25 C38 22 26 22 22 25 Z" fill={FILL} />
      <path d="M22 26 C12 27 5 21 8 8 C11 16 16 20 24 21" stroke={ACC} strokeWidth="1.8" fill={FILL} />
      <path d="M42 26 C52 27 59 21 56 8 C53 16 48 20 40 21" stroke={ACC} strokeWidth="1.8" fill={FILL} />
      <path d="M22 28 C17 26 13 29 13 33 C17 34 21 33 24 31" />
      <path d="M42 28 C47 26 51 29 51 33 C47 34 43 33 40 31" />
      <ellipse cx="32" cy="49" rx="7.5" ry="4.5" />
      <circle cx="29.5" cy="49.5" r="1" fill={LINE} stroke="none" />
      <circle cx="34.5" cy="49.5" r="1" fill={LINE} stroke="none" />
      <circle cx="26.5" cy="33" r="1.2" fill={LINE} stroke="none" />
      <circle cx="37.5" cy="33" r="1.2" fill={LINE} stroke="none" />
      <path d="M29 24 C30 27 31 27 32 25 C33 27 34 27 35 24" />
      <path d="M32 29 L32 44" opacity="0.5" />
    </g>
  );
}


