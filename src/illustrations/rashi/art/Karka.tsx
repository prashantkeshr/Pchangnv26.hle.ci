import { ACC, FILL, LINE } from './common';

export function Karka() {
  return (
    <g>
      <ellipse cx="32" cy="40" rx="14" ry="10" fill={FILL} />
      <path d="M22 36 C26 33 38 33 42 36" opacity="0.55" />
      <path d="M24 44 C28 47 36 47 40 44" opacity="0.55" />
      <path d="M26 31 L25 26 M38 31 L39 26" />
      <circle cx="25" cy="25" r="1.8" fill={LINE} />
      <circle cx="39" cy="25" r="1.8" fill={LINE} />
      <path d="M22 36 C15 36 11 31 11 24" />
      <path d="M11 24 C6 20 6 11 12 7 C14 12 17 14 19 18 C16 18 13 20 11 24 Z" stroke={ACC} fill={FILL} />
      <path d="M42 36 C49 36 53 31 53 24" />
      <path d="M53 24 C58 20 58 11 52 7 C50 12 47 14 45 18 C48 18 51 20 53 24 Z" stroke={ACC} fill={FILL} />
      <path d="M19 40 L11 40 L7 47 L8 54" />
      <path d="M20 44 L12 49 L10 58" />
      <path d="M45 40 L53 40 L57 47 L56 54" />
      <path d="M44 44 L52 49 L54 58" />
      <path d="M22 47 L17 55" />
      <path d="M42 47 L47 55" />
    </g>
  );
}


