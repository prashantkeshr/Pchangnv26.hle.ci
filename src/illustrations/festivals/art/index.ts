import type { ArtDef } from './common';
import { NATIONAL } from './national';
import { HINDU_A } from './hindu1';
import { HINDU_B } from './hindu2';
import { REGIONAL } from './regional';
import { OTHER } from './other';
import { ASTRO } from './astro';

export const ART: Record<string, ArtDef> = {
  ...NATIONAL,
  ...HINDU_A,
  ...HINDU_B,
  ...REGIONAL,
  ...OTHER,
  ...ASTRO,
};
export type { ArtDef, DrawCtx } from './common';
