import { useId } from 'react';
import type { ComponentType } from 'react';
import type { IllustrationProps } from '@/illustrations/types';
import type { ArtProps } from './art/common';
import {
  Ashwini, Bharani, Krittika, Rohini, Mrigashira, Ardra, Punarvasu, Pushya, Ashlesha,
} from './art/set1';
import {
  Magha, PurvaPhalguni, UttaraPhalguni, Hasta, Chitra, Swati, Vishakha, Anuradha, Jyeshtha,
} from './art/set2';
import {
  Mula, PurvaAshadha, UttaraAshadha, Shravana, Dhanishta, Shatabhisha,
  PurvaBhadrapada, UttaraBhadrapada, Revati,
} from './art/set3';

const ART: ComponentType<ArtProps>[] = [
  Ashwini, Bharani, Krittika, Rohini, Mrigashira, Ardra, Punarvasu, Pushya, Ashlesha,
  Magha, PurvaPhalguni, UttaraPhalguni, Hasta, Chitra, Swati, Vishakha, Anuradha, Jyeshtha,
  Mula, PurvaAshadha, UttaraAshadha, Shravana, Dhanishta, Shatabhisha,
  PurvaBhadrapada, UttaraBhadrapada, Revati,
];

export function NakshatraIcon({
  index,
  size = 64,
  className,
  title,
}: IllustrationProps & { index: number }) {
  const uid = useId();
  const i = ((Math.round(index) % 27) + 27) % 27;
  const Art = ART[i]!;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <Art uid={uid} />
    </svg>
  );
}
