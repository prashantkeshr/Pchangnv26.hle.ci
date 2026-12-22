import type { ReactNode } from 'react';

export const LINE = 'var(--ill-line, #1C2238)';
export const ACCENT = 'var(--ill-accent, #A92D1D)';
export const ACCENT2 = 'var(--ill-accent-2, #27356D)';
export const GOLD = 'var(--ill-gold, #B8914A)';
export const TEAL = 'var(--k-teal, #1C6B6C)';
export const BLUE = 'var(--k-blue, #36579B)';
export const OCEAN = 'color-mix(in srgb, var(--k-blue, #36579B) 22%, transparent)';
export const FONT = 'var(--font-sans, Inter, system-ui, sans-serif)';

export const rad = (d: number) => (d * Math.PI) / 180;
export const deg = (r: number) => (r * 180) / Math.PI;
export const norm360 = (d: number) => ((d % 360) + 360) % 360;
export const cssId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '');
export const fmt = (n: number) => Math.round(n * 100) / 100;

interface SvgProps {
  width: number;
  height: number;
  viewBox: string;
  className?: string;
  title?: string;
  children: ReactNode;
}

export function Svg({ width, height, viewBox, className, title, children }: SvgProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox={viewBox}
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      style={{ display: 'block', maxWidth: '100%', height: 'auto' }}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function formatTimeTz(d: Date | null | undefined, tz = 'Asia/Kolkata'): string {
  if (!d) return '--:--';
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: tz,
  }).format(d);
}

export function dayKeyTz(d: Date, tz = 'Asia/Kolkata'): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: tz }).format(d);
}
