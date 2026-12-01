import { useId } from 'react';

interface KaalLogoProps {
  size?: number;
  className?: string;
}

export function KaalLogo({ size = 40, className }: KaalLogoProps) {
  const id = useId();
  const maskId = `kaal-eclipse-${id.replace(/:/g, '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="KAAL"
      role="img"
    >
      <defs>
        <mask id={maskId}>
          <rect width="40" height="40" fill="white" />
          <circle cx="22" cy="20" r="11.5" fill="black" />
        </mask>
        <radialGradient id={`${maskId}-glow`} cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.7" />
        </radialGradient>
      </defs>

      {/* Outer orbit ring */}
      <circle
        cx="17"
        cy="20"
        r="16"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        opacity="0.2"
      />

      {/* Tilted equatorial ring for orbital depth */}
      <ellipse
        cx="17"
        cy="20"
        rx="16"
        ry="5"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.14"
        transform="rotate(-18 17 20)"
      />

      {/* Eclipse disc — main crescent body */}
      <circle
        cx="15"
        cy="20"
        r="12"
        fill={`url(#${maskId}-glow)`}
        mask={`url(#${maskId})`}
      />

      {/* Crescent edge highlight */}
      <circle
        cx="15"
        cy="20"
        r="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        opacity="0.25"
        mask={`url(#${maskId})`}
      />

      {/* Primary orbiting body */}
      <circle cx="31" cy="10" r="2.2" fill="currentColor" opacity="0.55" />

      {/* Secondary accent dot */}
      <circle cx="6" cy="29" r="1.1" fill="currentColor" opacity="0.3" />
    </svg>
  );
}

/* Standalone wordmark-only variant */
export function KaalWordmark({ className, fontSize = 22 }: { className?: string; fontSize?: number }) {
  return (
    <span
      className={className}
      style={{
        fontFamily: 'var(--font-heading)',
        fontSize,
        fontWeight: 800,
        letterSpacing: '0.08em',
        background: 'linear-gradient(135deg, var(--text-primary) 20%, var(--accent-primary) 100%)',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        lineHeight: 1,
      }}
    >
      KAAL
    </span>
  );
}
