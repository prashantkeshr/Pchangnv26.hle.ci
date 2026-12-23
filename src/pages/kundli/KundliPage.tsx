import { useMemo, useState } from 'react';
import { Page } from '@/components/ui/Page';
import { ExportBar, Section } from '@/components/ui/DocView';
import { KundaliChart } from '@/components/ui/KundaliChart';
import { RashiIcon } from '@/illustrations/rashi';
import { NakshatraIcon } from '@/illustrations/nakshatra';
import { useLocation } from '@/context/LocationContext';
import { usePrefs } from '@/context/PrefsContext';
import { computeKundali, type BirthInput } from '@/engine/kundali';
import { NAKSHATRA_EN, NAKSHATRA_HI, RASHI_EN, RASHI_HI } from '@/engine/names';
import { kundaliDoc } from '@/utils/doc';
import './kundli.css';

const ZONES = ['Asia/Kolkata', 'Asia/Kathmandu', 'Asia/Colombo', 'Asia/Dubai', 'Asia/Singapore', 'Asia/Hong_Kong', 'Asia/Tokyo', 'Australia/Sydney', 'Africa/Nairobi', 'Africa/Johannesburg', 'Europe/London', 'Europe/Paris', 'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'America/Toronto', 'Pacific/Auckland', 'UTC'];
const SAVE = 'kaal-kundali';

export function KundliPage() {
  const { location, cities } = useLocation();
  const prefs = usePrefs();
  const hi = prefs.lang === 'hi';
  const [style, setStyle] = useState<'north' | 'south'>('north');
  const [form, setForm] = useState<BirthInput>(() => {
    try {
      const s = localStorage.getItem(SAVE);
      if (s) return JSON.parse(s);
    } catch { /* ignore */ }
    return { name: '', date: '2000-01-01', time: '06:00', place: location.name, lat: location.lat, lng: location.lng, tz: location.tz };
  });
  const [saved, setSaved] = useState('');
  const set = (p: Partial<BirthInput>) => { setForm((f) => ({ ...f, ...p })); setSaved(''); };

  const valid = /^\d{4}-\d{2}-\d{2}$/.test(form.date) && /^\d{2}:\d{2}/.test(form.time) && Math.abs(form.lat) <= 66 && Math.abs(form.lng) <= 180;
  const k = useMemo(() => (valid ? computeKundali(form) : null), [form, valid]);
  const params = new URLSearchParams({ date: form.date, time: form.time, lat: String(form.lat), lng: String(form.lng), tz: form.tz, name: form.name ?? '', place: form.place ?? '' });
  const moon = k?.grahas.find((g) => g.key === 'Moon');
  const sun = k?.grahas.find((g) => g.key === 'Sun');

  return (
    <Page section="kundli" title={hi ? 'जन्म कुंडली' : 'Janma Kundali'} intro="Birth chart with sidereal (Lahiri) positions, in North and South Indian layouts. Everything is calculated on your device."
      actions={k && <ExportBar getDoc={() => kundaliDoc(form, hi)} printTo={`/print/kundali?${params}`} />}>
      <form className="kd-form k-noprint" onSubmit={(e) => { e.preventDefault(); try { localStorage.setItem(SAVE, JSON.stringify(form)); setSaved('Saved on this device.'); } catch { setSaved('Could not save.'); } }}>
        <label className="k-field">Name (optional)<input className="k-input" value={form.name} onChange={(e) => set({ name: e.target.value })} /></label>
        <label className="k-field">Date of birth<input className="k-input" type="date" min="1900-01-01" max="2100-12-31" value={form.date} onChange={(e) => set({ date: e.target.value })} required /></label>
        <label className="k-field">Time of birth (local)<input className="k-input" type="time" value={form.time} onChange={(e) => set({ time: e.target.value })} required /></label>
        <label className="k-field">City preset
          <select className="k-input" value="" onChange={(e) => { const c = cities.find((x) => x.name === e.target.value); if (c) set({ place: c.name, lat: c.lat, lng: c.lng, tz: c.tz }); }}>
            <option value="">Choose a city…</option>
            {cities.map((c) => <option key={c.name}>{c.name}</option>)}
          </select>
        </label>
        <label className="k-field">Place of birth<input className="k-input" value={form.place} onChange={(e) => set({ place: e.target.value })} /></label>
        <label className="k-field">Latitude (N +)<input className="k-input" type="number" step="0.0001" min={-66} max={66} value={form.lat} onChange={(e) => set({ lat: Number(e.target.value) })} required /></label>
        <label className="k-field">Longitude (E +)<input className="k-input" type="number" step="0.0001" min={-180} max={180} value={form.lng} onChange={(e) => set({ lng: Number(e.target.value) })} required /></label>
        <label className="k-field">Time zone
          <select className="k-input" value={form.tz} onChange={(e) => set({ tz: e.target.value })}>
            {(ZONES.includes(form.tz) ? ZONES : [form.tz, ...ZONES]).map((z) => <option key={z}>{z}</option>)}
          </select>
        </label>
        <button className="k-btn is-primary" type="submit">Save details</button>
        <span role="status" className="k-prose">{saved}</span>
      </form>

      {!k && <p className="k-empty" role="alert">Enter a date, time and a latitude between 66°S and 66°N.</p>}
      {k && moon && sun && (
        <>
          <div className="kd-summary">
            {([['Lagna', k.lagna.rashi, k.lagna.deg], ['Chandra Rashi', moon.rashi, moon.deg], ['Surya Rashi', sun.rashi, sun.deg]] as const).map(([label, r, deg]) => (
              <figure key={label}><RashiIcon index={r} size={72} /><figcaption><small>{label}</small><b>{hi ? RASHI_HI[r] : RASHI_EN[r]}</b><span>{deg.toFixed(1)}°</span></figcaption></figure>
            ))}
            <figure><NakshatraIcon index={moon.nakshatra} size={72} /><figcaption><small>Janma Nakshatra</small><b>{hi ? NAKSHATRA_HI[moon.nakshatra] : NAKSHATRA_EN[moon.nakshatra]}</b><span>Pada {moon.pada}</span></figcaption></figure>
          </div>
          <div className="k-split even">
            <div className="kd-chart">
              <div className="k-seg" role="group" aria-label="Chart style">
                <button className="k-btn" aria-pressed={style === 'north'} onClick={() => setStyle('north')}>North Indian</button>
                <button className="k-btn" aria-pressed={style === 'south'} onClick={() => setStyle('south')}>South Indian</button>
              </div>
              <KundaliChart k={k} style={style} hi={hi} />
              <p className="k-prose">{style === 'north' ? 'Houses are fixed (top centre is the 1st house, counted anticlockwise); red numbers are rashi numbers.' : 'Signs are fixed (Meena top-left, running clockwise); the diagonal stroke marks the Lagna.'} ℞ = retrograde.</p>
            </div>
            <div><Section s={kundaliDoc(form, hi).sections[0]!} /></div>
          </div>
          <p className="k-prose" style={{ marginTop: 'var(--space-6)' }}>{kundaliDoc(form, hi).sections[1]!.note}</p>
        </>
      )}
    </Page>
  );
}
