import { Svg, LINE } from './common';

export type PlanetName = 'Sun' | 'Moon' | 'Mars' | 'Mercury' | 'Jupiter' | 'Venus' | 'Saturn' | 'Rahu' | 'Ketu';

export const PLANET_NAMES: PlanetName[] = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

export function isPlanetName(n: string): n is PlanetName {
  return (PLANET_NAMES as string[]).includes(n);
}

/** Classical glyph strokes in a 24×24 box. Render inside any <svg>; set stroke on the parent. */
export function GlyphPaths({ body }: { body: PlanetName }) {
  switch (body) {
    case 'Sun':
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        </>
      );
    case 'Moon':
      return <path d="M15 4.6 A8 8 0 1 0 15 19.4 A7.5 7.5 0 0 1 15 4.6 Z" />;
    case 'Mars':
      return (
        <>
          <circle cx="10" cy="14" r="5.5" />
          <path d="M14 10 L20.5 3.5 M14.5 3.5 H20.5 V9.5" />
        </>
      );
    case 'Mercury':
      return (
        <>
          <path d="M7.5 2.5 A4.5 4.5 0 0 0 16.5 2.5" />
          <circle cx="12" cy="11" r="4" />
          <path d="M12 15 V22 M9 19 H15" />
        </>
      );
    case 'Jupiter':
      return <path d="M6.5 4.5 C10.5 2 15 6 11.2 11 C9.6 13 7.2 14 4.5 14.5 H20 M15.5 5 V21" />;
    case 'Venus':
      return (
        <>
          <circle cx="12" cy="9" r="5" />
          <path d="M12 14 V22 M8.5 18 H15.5" />
        </>
      );
    case 'Saturn':
      return <path d="M6 5.5 H12 M9 3 V16 M9 9.5 C12 6.5 17 8 16.5 12.5 C16.2 15.5 13.2 17.5 13.8 21" />;
    case 'Rahu':
      return (
        <>
          <path d="M6.5 17 C6.5 9 9 5 12 5 C15 5 17.5 9 17.5 17" />
          <circle cx="6.5" cy="18.5" r="1.8" />
          <circle cx="17.5" cy="18.5" r="1.8" />
        </>
      );
    case 'Ketu':
      return (
        <g transform="rotate(180 12 12)">
          <path d="M6.5 17 C6.5 9 9 5 12 5 C15 5 17.5 9 17.5 17" />
          <circle cx="6.5" cy="18.5" r="1.8" />
          <circle cx="17.5" cy="18.5" r="1.8" />
        </g>
      );
  }
}

export function PlanetGlyph({ body, size = 24, className, title }: { body: PlanetName; size?: number; className?: string; title?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" className={className} title={title ?? undefined}>
      <g fill="none" stroke={LINE} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" color={LINE}>
        <GlyphPaths body={body} />
      </g>
    </Svg>
  );
}
