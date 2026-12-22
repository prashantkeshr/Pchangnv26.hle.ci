import { NakshatraIcon } from './NakshatraIcon';
import { NAKSHATRA_DATA } from './nakshatraData';
import styles from './NakshatraGallery.module.css';

export function NakshatraGallery() {
  return (
    <div className={styles.grid}>
      {NAKSHATRA_DATA.map((n) => (
        <article key={n.index} className={styles.card}>
          <div className={styles.top}>
            <NakshatraIcon index={n.index} size={160} title={`${n.name}: ${n.symbolEn}`} className={styles.big} />
            <div className={styles.meta}>
              <div className={styles.num}>{n.index + 1}</div>
              <h3 className={styles.name}>{n.name}</h3>
              <div className={styles.hindi}>{n.hindi}</div>
              <dl className={styles.dl}>
                <dt>Symbol</dt>
                <dd>{n.symbolEn}</dd>
                <dt>Deity</dt>
                <dd>{n.deity.en} · <span className={styles.hi}>{n.deity.hi}</span></dd>
                <dt>Lord</dt>
                <dd>{n.lord.en} · <span className={styles.hi}>{n.lord.hi}</span></dd>
                <dt>Gana</dt>
                <dd>{n.gana}</dd>
                <dt>Span</dt>
                <dd>{n.rashiSpan}</dd>
              </dl>
            </div>
          </div>
          <div className={styles.sizes}>
            {[24, 48, 96].map((s) => (
              <div key={s} className={styles.sz}>
                <NakshatraIcon index={n.index} size={s} />
                <span>{s}px</span>
              </div>
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}
