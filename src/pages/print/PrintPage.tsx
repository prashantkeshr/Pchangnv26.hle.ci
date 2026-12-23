import { useEffect, useMemo } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Printer, ArrowLeft } from 'lucide-react';
import { Section } from '@/components/ui/DocView';
import { KundaliChart } from '@/components/ui/KundaliChart';
import { KaalLogo } from '@/components/icons/KaalLogo';
import { useLocation } from '@/context/LocationContext';
import { usePrefs } from '@/context/PrefsContext';
import { useDate } from '@/context/DateContext';
import { computeKundali, type BirthInput } from '@/engine/kundali';
import { dayDoc, kundaliDoc, listDoc, monthDoc, muhuratDoc, type Doc, type DocCtx, type ListKind } from '@/utils/doc';
import { toCivil, toPlace } from '@/utils/panchang';
import './print.css';

export function PrintPage() {
  const { kind = 'day' } = useParams();
  const [q] = useSearchParams();
  const nav = useNavigate();
  const { location } = useLocation();
  const prefs = usePrefs();
  const { selectedDate } = useDate();

  const ctx: DocCtx = useMemo(() => ({ place: toPlace(location), hour12: prefs.hour12, hi: prefs.lang === 'hi', masaSystem: prefs.masaSystem, region: prefs.region }), [location, prefs.hour12, prefs.lang, prefs.masaSystem, prefs.region]);

  const { doc, birth } = useMemo((): { doc: Doc; birth?: BirthInput } => {
    const date = q.get('date');
    const [y, m, d] = (date ?? '').split('-').map(Number);
    const civil = date ? { y: y!, m: m!, d: d! } : toCivil(selectedDate);
    const year = Number(q.get('y')) || civil.y;
    if (kind === 'kundali') {
      const b: BirthInput = {
        date: q.get('date') ?? '2000-01-01', time: q.get('time') ?? '06:00', lat: Number(q.get('lat') ?? location.lat),
        lng: Number(q.get('lng') ?? location.lng), tz: q.get('tz') ?? location.tz, name: q.get('name') ?? '', place: q.get('place') ?? '',
      };
      return { doc: kundaliDoc(b, ctx.hi), birth: b };
    }
    if (kind === 'month') return { doc: monthDoc(year, Number(q.get('m')) || civil.m, ctx) };
    if (kind === 'muhurat') return { doc: muhuratDoc(civil, ctx) };
    if (['year', 'festivals', 'vrat', 'holidays'].includes(kind)) return { doc: listDoc(kind as ListKind, year, ctx) };
    return { doc: dayDoc(civil, ctx, q.get('mode') === 'compact' ? 'compact' : 'full') };
  }, [kind, q, ctx, selectedDate, location]);

  useEffect(() => {
    document.title = `${doc.title} · KAAL`;
    const st = document.createElement('style');
    st.textContent = `@page { size: A4 ${doc.landscape ? 'landscape' : 'portrait'}; margin: 10mm; }`;
    document.head.appendChild(st);
    document.body.classList.add('printing');
    return () => { st.remove(); document.body.classList.remove('printing'); };
  }, [doc]);

  return (
    <main className={`pr ${doc.landscape ? 'pr-land' : ''}`} data-section="panchang">
      <div className="k-bar k-noprint pr-tools">
        <button className="k-btn" onClick={() => nav(-1)}><ArrowLeft size={15} /> Back</button>
        <button className="k-btn is-primary" onClick={() => window.print()}><Printer size={15} /> Print / Save as PDF</button>
        <span className="k-prose">For a PDF, choose “Save as PDF” as the printer. Paper: A4 {doc.landscape ? 'landscape' : 'portrait'}.</span>
      </div>
      <article className="pr-sheet">
        <header className="pr-head">
          <KaalLogo size={40} />
          <div>
            <h1>{doc.title}</h1>
            <p>{doc.subtitle}</p>
          </div>
        </header>
        {birth && (
          <div className="pr-charts">
            <KundaliChart k={computeKundali(birth)} style="north" hi={ctx.hi} />
            <KundaliChart k={computeKundali(birth)} style="south" hi={ctx.hi} />
          </div>
        )}
        <div className={kind === 'day' ? 'pr-cols' : ''}>
          {doc.sections.map((s) => <Section key={s.id} s={s} tips={false} />)}
        </div>
        <p className="pr-foot">KAAL · tithi.hle.co.in · Calculated astronomically for the location shown; local traditions may differ.</p>
      </article>
    </main>
  );
}
