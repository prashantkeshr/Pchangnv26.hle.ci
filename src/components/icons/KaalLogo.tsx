/*
 * KAAL symbol: the wheel of time.
 * 27 outer marks (nakshatras), 12 inner spokes-ends (rashis / months), a waxing crescent and the bindu-sun.
 */
const ticks = (n: number, r1: number, r2: number) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const p = (r: number) => `${(32 + r * Math.cos(a)).toFixed(2)} ${(32 + r * Math.sin(a)).toFixed(2)}`;
    return `M${p(r1)}L${p(r2)}`;
  }).join('');

export function KaalLogo({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" className={className} role="img" aria-label="KAAL">
      <circle cx="32" cy="32" r="30.5" stroke="currentColor" strokeWidth="1.6" />
      <path d={ticks(27, 26.5, 30)} stroke="currentColor" strokeWidth="1.3" />
      <circle cx="32" cy="32" r="23.5" stroke="currentColor" strokeWidth="1" />
      <path d={ticks(12, 20.5, 23.5)} stroke="currentColor" strokeWidth="1.6" />
      <path d="M29 14.5a17.7 17.7 0 1 0 19.6 23.8A14.6 14.6 0 0 1 29 14.5Z" fill="currentColor" />
      <circle cx="39" cy="26" r="5.2" fill="var(--k-gold-fill, #B8914A)" />
    </svg>
  );
}

/** Full lockup: symbol + bilingual wordmark. */
export function KaalLockup({ size = 40, tagline = 'Time, Tradition & Cosmos' }: { size?: number; tagline?: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <KaalLogo size={size} />
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
        <span style={{ display: 'flex', gap: 7, alignItems: 'baseline' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: size * 0.55, letterSpacing: '0.12em' }}>KAAL</span>
          <span lang="hi" style={{ fontFamily: 'var(--font-deva)', fontSize: size * 0.42, fontWeight: 700 }}>काल</span>
        </span>
        {tagline && <span className="kl-tagline" style={{ fontSize: 10.5, opacity: 0.8 }}>{tagline}</span>}
      </span>
    </span>
  );
}
