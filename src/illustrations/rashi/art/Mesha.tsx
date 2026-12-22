import { ACC, FILL, LINE } from './common';

export function Mesha() {
  return (
    <g>
      <path d="M9 41 C9 37 13 34 17 30 C21 25 27 21 33 22 C40 24 43 30 44 38 C45 45 45 52 44 58 L26 58 C26 53 22 50 17 49 C12 48 9 45 9 41 Z" fill={FILL} />
      <path d="M31 24 C45 13 59 22 56 36 C54 47 42 50 37 43 C33 37 38 31 43 33 C46 35 45 40 41 40" stroke={ACC} strokeWidth="2" />
      <path d="M33 28 C43 20 52 25 51 34 C50 41 44 43 41 40" stroke={ACC} strokeWidth="0.9" opacity="0.65" />
      <path d="M25 30 C30 28 35 31 36 36 C30 37 26 34 25 30 Z" />
      <path d="M10 43 C14 45 17 45 20 44" />
      <circle cx="21" cy="32.5" r="1.3" fill={LINE} stroke="none" />
      <circle cx="12" cy="40" r="0.9" fill={LINE} stroke="none" />
      <path d="M38 44 C40 46 40 49 38 51 M42 49 C44 51 43 54 41 56" opacity="0.6" />
      <path d="M18 36 C20 37 22 37 23 36" opacity="0.5" />
    </g>
  );
}


