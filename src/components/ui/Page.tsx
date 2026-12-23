import { useEffect, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useDate } from '@/context/DateContext';

export function Page({ section, title, intro, crumbs, actions, children }: {
  section: string; title: string; intro?: ReactNode; crumbs?: [string, string?][]; actions?: ReactNode; children: ReactNode;
}) {
  useEffect(() => { document.title = `${title} · KAAL`; }, [title]);
  return (
    <main className="k-page" data-section={section}>
      <div className="container">
        <nav aria-label="Breadcrumb" className="k-noprint">
          <ol className="k-crumbs">
            <li><Link to="/">Home</Link></li>
            {(crumbs ?? [[title]]).map(([label, to]) => (
              <li key={label}>{to ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}</li>
            ))}
          </ol>
        </nav>
        <div className="k-head">
          <div>
            <h1>{title}</h1>
            {intro && <p>{intro}</p>}
          </div>
          {actions && <div className="k-bar k-noprint">{actions}</div>}
        </div>
        {children}
      </div>
    </main>
  );
}

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function DateBar() {
  const { selectedDate, setSelectedDate, goToPrevDay, goToNextDay, goToToday, isToday } = useDate();
  return (
    <div className="k-bar k-noprint">
      <button className="k-btn" onClick={goToPrevDay} aria-label="Previous day"><ChevronLeft size={16} /></button>
      <input className="k-input" type="date" aria-label="Choose date" min="1900-01-01" max="2100-12-31" value={iso(selectedDate)}
        onChange={(e) => {
          const [y, m, d] = e.target.value.split('-').map(Number);
          if (y! >= 1900 && y! <= 2100) setSelectedDate(new Date(y!, m! - 1, d!));
        }} />
      <button className="k-btn" onClick={goToNextDay} aria-label="Next day"><ChevronRight size={16} /></button>
      <button className="k-btn" onClick={goToToday} disabled={isToday}>Today</button>
    </div>
  );
}
