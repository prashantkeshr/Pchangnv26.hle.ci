import { useId, type ComponentType } from 'react';
import type { IllustrationProps } from '@/illustrations/types';
import { Mesha } from './art/Mesha';
import { Vrishabha } from './art/Vrishabha';
import { Mithuna } from './art/Mithuna';
import { Karka } from './art/Karka';
import { Simha } from './art/Simha';
import { Kanya } from './art/Kanya';
import { Tula } from './art/Tula';
import { Vrischika } from './art/Vrischika';
import { Dhanu } from './art/Dhanu';
import { Makara } from './art/Makara';
import { Kumbha } from './art/Kumbha';
import { Meena } from './art/Meena';
import { LINE } from './art/common';
import { RASHI_DATA } from './rashiData';

const ART: ComponentType[] = [Mesha, Vrishabha, Mithuna, Karka, Simha, Kanya, Tula, Vrischika, Dhanu, Makara, Kumbha, Meena];

export function RashiIcon({ index, size = 64, className, title }: IllustrationProps & { index: number }) {
  const id = useId();
  const i = ((Math.round(index) % 12) + 12) % 12;
  const Art = ART[i]!;
  const label = title ?? undefined;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      role={label ? 'img' : undefined}
      aria-hidden={label ? undefined : true}
      aria-labelledby={label ? id : undefined}
      fill="none"
      stroke={LINE}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      data-rashi={RASHI_DATA[i]!.sanskrit}
    >
      {label && <title id={id}>{label}</title>}
      <Art />
    </svg>
  );
}


