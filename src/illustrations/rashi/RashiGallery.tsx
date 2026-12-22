import { RashiIcon } from './RashiIcon';
import { RASHI_DATA } from './rashiData';

export function RashiGallery() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
      {RASHI_DATA.map((r) => (
        <div
          key={r.index}
          style={{ background: 'var(--surface-card)', border: '1px solid var(--border-primary)', borderRadius: 12, padding: 16, color: 'var(--text-primary)' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <strong>{r.index + 1}. {r.sanskrit} <span style={{ fontFamily: 'var(--font-deva)', color: 'var(--text-accent)' }}>{r.hindi}</span></strong>
            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{r.symbolEn}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14 }}>
            {[24, 48, 96, 160].map((s) => (
              <RashiIcon key={s} index={r.index} size={s} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}


