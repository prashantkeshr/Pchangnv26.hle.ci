import { Link } from 'react-router-dom';
import { KaalLockup } from '@/components/icons/KaalLogo';
import styles from './Footer.module.css';

const COLS: [string, [string, string][]][] = [
  ['Panchang', [['Daily Panchang', '/panchang'], ['Calendar', '/calendar'], ['Muhurat', '/muhurat'], ['Choghadiya', '/choghadiya'], ['Hora', '/hora']]],
  ['Observances', [['Festivals', '/festivals'], ['Vrat & Upvas', '/vrat'], ['Devotional', '/devotional'], ['Temples', '/temples']]],
  ['Jyotisha & sky', [['Kundali', '/kundli'], ['Rashi', '/rashi'], ['Nakshatra', '/nakshatra'], ['Astronomy', '/astronomy']]],
  ['Print', [['Today', '/print/day'], ['This month', '/print/month'], ['Year', '/print/year'], ['Holiday list', '/print/holidays']]],
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <KaalLockup size={52} />
          <p className={styles.note} lang="hi">काल — भारतीय पंचांग, पर्व और खगोल</p>
          <p className={styles.note}>Calculated in your browser. No accounts, no tracking.</p>
        </div>
        {COLS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className={styles.head}>{title}</h2>
            {links.map(([label, to]) => <Link key={to} to={to} className={styles.link}>{label}</Link>)}
          </nav>
        ))}
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>Timings and festival dates are astronomical calculations. Family and regional traditions, and official notifications, take precedence. Astrological content is traditional belief, not scientific prediction.</p>
        <p>© {new Date().getFullYear()} KAAL</p>
      </div>
    </footer>
  );
}
