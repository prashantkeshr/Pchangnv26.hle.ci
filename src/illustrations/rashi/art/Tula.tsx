import { ACC, FILL, GOLD } from './common';

export function Tula() {
  return (
    <g>
      <circle cx="32" cy="8" r="2.6" stroke={GOLD} fill={FILL} />
      <path d="M32 10.5 V52" />
      <path d="M8 18 C16 14 24 16 32 16 C40 16 48 14 56 18" />
      <circle cx="8" cy="18" r="1.4" fill={ACC} stroke={ACC} />
      <circle cx="56" cy="18" r="1.4" fill={ACC} stroke={ACC} />
      <path d="M8 18 L1.5 38 M8 18 L14.5 38" opacity="0.8" />
      <path d="M56 18 L49.5 38 M56 18 L62.5 38" opacity="0.8" />
      <path d="M1.5 38 H14.5 C14 43 10.5 46 8 46 C5.5 46 2 43 1.5 38 Z" stroke={GOLD} fill={FILL} />
      <path d="M49.5 38 H62.5 C62 43 58.5 46 56 46 C53.5 46 50 43 49.5 38 Z" stroke={GOLD} fill={FILL} />
      <path d="M24 56 C25 51 28 50 32 50 C36 50 39 51 40 56 Z" fill={FILL} />
      <path d="M21 56 H43" />
      <path d="M29 22 H35" opacity="0.6" />
    </g>
  );
}


