import { useState } from 'react';
import { Page } from '@/components/ui/Page';
import { NakshatraIcon, NAKSHATRA_DATA } from '@/illustrations/nakshatra';
import { useDayPanchang } from '@/utils/panchang';
import '../rashi/zodiac.css';

export function NakshatraPage() {
  const { day, hi, t } = useDayPanchang();
  const now = day.nakshatraAtSunrise.index;
  const [sel, setSel] = useState(now);
  const n = NAKSHATRA_DATA[sel]!;

  return (
    <Page section="learn" title={hi ? 'सत्ताईस नक्षत्र' : 'The 27 Nakshatras'}
      intro={`At sunrise the Moon is in ${day.nakshatraAtSunrise.en} (until ${t(day.nakshatraAtSunrise.endMs)}). Each nakshatra spans 13°20′ of the sidereal zodiac.`}>
      <article className="zd-detail" aria-live="polite">
        <NakshatraIcon index={n.index} size={200} />
        <div>
          <h2><span lang="hi">{n.hindi}</span> · {n.name}</h2>
          <div className="k-sheet">
            <table className="k-table"><tbody>
              <tr><th scope="row">Number</th><td>{n.index + 1} of 27</td></tr>
              <tr><th scope="row">Traditional symbol</th><td>{n.symbolEn}{'\n'}<small>{n.symbolNote}</small></td></tr>
              <tr><th scope="row">Deity</th><td>{n.deity.en} · {n.deity.hi}</td></tr>
              <tr><th scope="row">Vimshottari lord</th><td>{n.lord.en} · {n.lord.hi}</td></tr>
              <tr><th scope="row">Gana</th><td>{n.gana}</td></tr>
              <tr><th scope="row">Rashi span</th><td>{n.rashiSpan}</td></tr>
            </tbody></table>
          </div>
        </div>
      </article>
      <ul className="zd-wheel">
        {NAKSHATRA_DATA.map((x) => (
          <li key={x.index}>
            <button aria-pressed={sel === x.index} onClick={() => { setSel(x.index); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <NakshatraIcon index={x.index} size={64} />
              <b lang="hi">{x.hindi}</b>
              <span>{x.index + 1}. {x.name}</span>
              {x.index === now && <i>Moon here</i>}
            </button>
          </li>
        ))}
      </ul>
    </Page>
  );
}
