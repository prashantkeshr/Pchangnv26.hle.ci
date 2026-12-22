import type { CSSProperties } from 'react';
import { FestivalArt } from './FestivalArt';
import { FestivalGlyph } from './FestivalGlyph';
import { FESTIVAL_VISUALS } from './festivalVisuals';

const PAPER_VARS = {
  '--bg-primary': '#F5EFE3',
  '--ill-line': '#1C2238',
  '--ill-fill': 'rgba(143,106,39,0.14)',
  '--ill-accent': '#A92D1D',
  '--ill-accent-2': '#27356D',
  '--ill-gold': '#B8914A',
  '--k-vermilion': '#A92D1D',
  '--k-saffron': '#B9631A',
  '--k-gold': '#8F6A27',
  '--k-indigo': '#27356D',
  '--k-teal': '#1C6B6C',
  '--k-blue': '#36579B',
  '--k-green': '#2F6B3F',
  '--k-plum': '#6A2F6B',
  color: '#1C2238',
  background: '#F5EFE3',
} as CSSProperties;

const DARK_VARS = {
  '--bg-primary': '#090E1C',
  '--ill-line': '#DCE3F5',
  '--ill-fill': 'rgba(210,174,107,0.16)',
  '--ill-accent': '#E4604A',
  '--ill-accent-2': '#9FB0F0',
  '--ill-gold': '#D2AE6B',
  '--k-vermilion': '#E4604A',
  '--k-saffron': '#EDA550',
  '--k-gold': '#D2AE6B',
  '--k-indigo': '#9FB0F0',
  '--k-teal': '#55B8B4',
  '--k-blue': '#86A3E6',
  '--k-green': '#6CC08A',
  '--k-plum': '#C48BC6',
  '--ev-national': '#5FC48C',
  '--ev-christian': '#E283AE',
  '--ev-sikh': '#A99BF0',
  '--ev-buddhist': '#5CC0E3',
  '--ev-jain': '#E5A347',
  '--k-ink': '#1C2238',
  color: '#E7EBF6',
  background: '#090E1C',
} as CSSProperties;

function Tile({ id, vars }: { id: string; vars: CSSProperties }) {
  const acc = FESTIVAL_VISUALS[id]!.accent;
  return (
    <div style={{ ...vars, padding: 12, borderRadius: 10, border: '1px solid rgba(128,128,128,0.25)' }}>
      <FestivalArt id={id} size={160} />
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 10 }}>
        <FestivalGlyph id={id} size={14} />
        <FestivalGlyph id={id} size={20} />
        <FestivalGlyph id={id} size={32} />
        <span style={{ color: acc, display: 'flex' }}>
          <FestivalGlyph id={id} size={24} />
        </span>
      </div>
    </div>
  );
}

export function FestivalGallery() {
  const ids = Object.keys(FESTIVAL_VISUALS).filter((k) => !FESTIVAL_VISUALS[k]!.alias);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 20 }}>
      {ids.map((id) => {
        const vis = FESTIVAL_VISUALS[id]!;
        return (
          <div key={id} style={{ border: '1px solid var(--border-primary)', borderRadius: 12, padding: 14 }}>
            <div style={{ marginBottom: 10 }}>
              <strong style={{ fontSize: 14 }}>{vis.label}</strong>{' '}
              <span style={{ fontFamily: 'var(--font-deva)', color: 'var(--text-accent)' }}>{vis.labelHi}</span>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>
                {id} · {vis.category}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Tile id={id} vars={PAPER_VARS} />
              <Tile id={id} vars={DARK_VARS} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
