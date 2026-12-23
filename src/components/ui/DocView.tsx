import { useState } from 'react';
import { Info, Printer, Download } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Doc, DocSection } from '@/utils/doc';
import { download, toCSV, toHTML, toICS, toJSON, toPNG } from '@/utils/export';

export function Section({ s, tips = true }: { s: DocSection; tips?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  if (!s.rows && !s.table) return <p className="k-prose">{s.note}</p>;
  return (
    <section className="k-sheet">
      {s.heading && <h2 className="k-sheet-title">{s.heading}</h2>}
      <div className="k-scroll">
        <table className="k-table">
          {s.columns && <thead><tr>{s.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>}
          <tbody>
            {s.rows?.map((r, i) => (
              <tr key={i} className={r.tone}>
                <th scope="row">
                  {r.label}
                  {tips && r.tip && (
                    <>
                      <button className="k-tip k-noprint" aria-label={`About ${r.label}`} aria-expanded={open === r.label} title={r.tip} onClick={() => setOpen(open === r.label ? null : r.label)}><Info size={14} /></button>
                      {open === r.label && <span className="k-tipbox">{r.tip}</span>}
                    </>
                  )}
                </th>
                <td>{r.value}</td>
              </tr>
            ))}
            {s.table?.map((r, i) => (
              <tr key={i} className={s.tones?.[i]}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {s.note && <p className="k-prose" style={{ padding: 'var(--space-3)' }}>{s.note}</p>}
    </section>
  );
}

/** Print + downloads for any document. `printTo` is a /print/... URL. */
export function ExportBar({ getDoc, printTo }: { getDoc: () => Doc; printTo: string }) {
  const nav = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const run = async (kind: string) => {
    setError('');
    setBusy(true);
    try {
      const doc = getDoc();
      if (kind === 'csv') download(`${doc.file}.csv`, toCSV(doc), 'text/csv');
      else if (kind === 'ics') download(`${doc.file}.ics`, toICS(doc), 'text/calendar');
      else if (kind === 'json') download(`${doc.file}.json`, toJSON(doc), 'application/json');
      else if (kind === 'html') download(`${doc.file}.html`, toHTML(doc), 'text/html');
      else if (kind === 'png') download(`${doc.file}.png`, await toPNG(doc));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Export failed');
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="k-bar k-noprint">
      <button className="k-btn" onClick={() => nav(printTo)}><Printer size={15} /> Print / PDF</button>
      <label className="k-bar" style={{ gap: 4 }}>
        <Download size={15} aria-hidden />
        <select className="k-input" aria-label="Download as" value="" disabled={busy} onChange={(e) => run(e.target.value)}>
          <option value="" disabled>{busy ? 'Preparing…' : 'Download…'}</option>
          <option value="png">PNG image</option>
          <option value="html">Printable HTML</option>
          <option value="csv">CSV spreadsheet</option>
          <option value="ics">ICS calendar</option>
          <option value="json">JSON data</option>
        </select>
      </label>
      {error && <span role="alert" style={{ color: 'var(--c-vermilion)' }}>{error}</span>}
    </div>
  );
}
