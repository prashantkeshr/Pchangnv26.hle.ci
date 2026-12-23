import { useMemo, useState } from 'react';
import { Page } from '@/components/ui/Page';
import { RashiIcon, RASHI_DATA } from '@/illustrations/rashi';
import { NakshatraIcon, NAKSHATRA_DATA } from '@/illustrations/nakshatra';
import { useDayPanchang } from '@/utils/panchang';
import './zodiac.css';

export function RashiPage() {
  const { day, hi } = useDayPanchang();
  const moonNow = day.moonRashis[0]!.index;
  const [sel, setSel] = useState(moonNow);
  const r = RASHI_DATA[sel]!;
  const naks = useMemo(() => NAKSHATRA_DATA.filter((n) => n.startDeg < r.startDeg + 30 - 0.01 && n.startDeg + 360 / 27 > r.startDeg + 0.01), [r]);

  return (
    <Page section="learn" title={hi ? 'बारह राशियाँ' : 'The Twelve Rashis'} intro="Sidereal signs of 30° each. The Moon’s sign at sunrise is marked for the selected day.">
      <ul className="zd-wheel">
        {RASHI_DATA.map((x) => (
          <li key={x.index}>
            <button aria-pressed={sel === x.index} onClick={() => setSel(x.index)}>
              <RashiIcon index={x.index} size={88} />
              <b lang="hi">{x.hindi}</b>
              <span>{x.sanskrit}</span>
              {x.index === moonNow && <i>Moon here</i>}
              {x.index === day.sunRashi && <i>Sun here</i>}
            </button>
          </li>
        ))}
      </ul>
      <article className="zd-detail" aria-live="polite">
        <RashiIcon index={r.index} size={220} />
        <div>
          <h2><span lang="hi">{r.hindi}</span> · {r.sanskrit}</h2>
          <div className="k-sheet">
            <table className="k-table"><tbody>
              <tr><th scope="row">Western name</th><td>{r.western}</td></tr>
              <tr><th scope="row">Symbol</th><td>{r.symbolEn} · {r.symbolHi}</td></tr>
              <tr><th scope="row">Lord (graha)</th><td>{r.lord.en} · {r.lord.hi}</td></tr>
              <tr><th scope="row">Element</th><td>{r.element}</td></tr>
              <tr><th scope="row">Quality</th><td>{r.quality}</td></tr>
              <tr><th scope="row">Sidereal span</th><td>{r.startDeg}° – {r.startDeg + 30}°</td></tr>
            </tbody></table>
          </div>
          <h3 className="k-h2">Nakshatras in this sign</h3>
          <ul className="zd-naks">{naks.map((n) => <li key={n.index}><NakshatraIcon index={n.index} size={40} /><span>{n.name}<small>{n.rashiSpan}</small></span></li>)}</ul>
        </div>
      </article>
      <p className="k-prose">Rashi attributes are from classical Jyotisha tradition. They are cultural knowledge, distinct from the astronomical positions.</p>
    </Page>
  );
}
