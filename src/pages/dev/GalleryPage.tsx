import { useState } from 'react';
import { RashiGallery } from '@/illustrations/rashi/RashiGallery';
import { NakshatraGallery } from '@/illustrations/nakshatra/NakshatraGallery';
import { FestivalGallery } from '@/illustrations/festivals/FestivalGallery';
import { AstroGallery } from '@/illustrations/astro/AstroGallery';

const TABS = {
  rashi: RashiGallery,
  nakshatra: NakshatraGallery,
  festivals: FestivalGallery,
  astro: AstroGallery,
} as const;

type Tab = keyof typeof TABS;

export function GalleryPage() {
  const initial = (new URLSearchParams(window.location.search).get('tab') as Tab) || 'rashi';
  const [tab, setTab] = useState<Tab>(initial in TABS ? initial : 'rashi');
  const Current = TABS[tab];
  return (
    <main style={{ flex: 1, padding: '24px 0 80px' }}>
      <div className="container">
        <h1 style={{ fontSize: 'var(--text-2xl)', marginBottom: 12 }}>Illustration library</h1>
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {(Object.keys(TABS) as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '6px 14px',
                border: '1px solid var(--border-secondary)',
                borderRadius: 999,
                background: t === tab ? 'var(--surface-active)' : 'transparent',
                fontWeight: t === tab ? 700 : 500,
              }}
            >
              {t}
            </button>
          ))}
        </div>
        <Current />
      </div>
    </main>
  );
}
