import { Link } from 'react-router-dom';
import { KaalLogo } from '@/components/icons/KaalLogo';
import { LotusFlower } from '@/components/decorative/SacredGeometry';
import styles from './Footer.module.css';

const FOOTER_LINKS = [
  {
    heading: 'Daily Panchang',
    links: [
      { label: 'Panchang Detail', path: '/panchang' },
      { label: 'Calendar', path: '/calendar' },
      { label: 'Muhurat', path: '/muhurat' },
      { label: 'Festivals', path: '/festivals' },
    ],
  },
  {
    heading: 'Cosmic Tools',
    links: [
      { label: 'Choghadiya', path: '/choghadiya' },
      { label: 'Hora', path: '/hora' },
      { label: 'Navagraha', path: '/planets' },
      { label: 'Astronomy', path: '/astronomy' },
    ],
  },
  {
    heading: 'Knowledge',
    links: [
      { label: 'Nakshatra', path: '/nakshatra' },
      { label: 'Horoscope', path: '/horoscope' },
      { label: 'Kundli', path: '/kundli' },
      { label: 'Numerology', path: '/numerology' },
    ],
  },
  {
    heading: 'Traditions',
    links: [
      { label: 'Devotional', path: '/devotional' },
      { label: 'Vrat & Upvas', path: '/vrat' },
      { label: 'Temples', path: '/temples' },
      { label: 'Wisdom', path: '/wisdom' },
    ],
  },
];

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.sacredDivider}>
        <span className={styles.dividerLine} />
        <LotusFlower size={36} opacity={0.25} />
        <span className={styles.dividerLine} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Brand column */}
        <div className={styles.brandCol}>
          <Link to="/" className={styles.brand}>
            <KaalLogo size={40} className={styles.brandLogo} />
            <div>
              <div className={styles.brandName}>KAAL</div>
              <div className={styles.brandTagline}>Celestial Intelligence</div>
            </div>
          </Link>
          <p className={styles.brandDesc}>
            Indian Panchang, Calendar, Astronomy &amp; Celestial Intelligence Platform.
            All calculations are performed entirely in your browser.
          </p>
          <p className={styles.brandDescHi}>
            भारतीय पंचांग एवं खगोलीय बुद्धिमत्ता
          </p>
          <div className={styles.badgeRow}>
            <span className={styles.badge}>Client-side</span>
            <span className={styles.badge}>No tracking</span>
            <span className={styles.badge}>Open astronomy</span>
          </div>
        </div>

        {/* Link columns */}
        {FOOTER_LINKS.map((col) => (
          <div key={col.heading} className={styles.linkCol}>
            <h3 className={styles.colHeading}>{col.heading}</h3>
            <ul className={styles.linkList}>
              {col.links.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className={styles.footerLink}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.disclaimer}>
          Astronomical calculations are approximate. Festival dates may vary by region and tradition.
          Astronomical data is for informational purposes only and does not constitute advice.
        </p>
        <p className={styles.copyright}>
          &copy; {new Date().getFullYear()} KAAL. All rights reserved.
          <span className={styles.copySep}>·</span>
          <span className={styles.copyNote}>All astronomical data calculated client-side. No personal data transmitted.</span>
        </p>
      </div>
    </footer>
  );
}
