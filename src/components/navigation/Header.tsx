import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation as useRoute } from 'react-router-dom';
import { Menu, X, Sun, Moon, Search, Settings, Home, Sunrise, Calendar, Sparkles, ChevronDown } from 'lucide-react';
import { KaalLockup } from '@/components/icons/KaalLogo';
import { useTheme } from '@/context/ThemeContext';
import { useLocation } from '@/context/LocationContext';
import { usePrefs } from '@/context/PrefsContext';
import styles from './Header.module.css';

const PRIMARY: [string, string, string][] = [
  ['/panchang', 'Panchang', 'पंचांग'], ['/calendar', 'Calendar', 'कैलेंडर'], ['/festivals', 'Festivals', 'त्यौहार'],
  ['/muhurat', 'Muhurat', 'मुहूर्त'], ['/kundli', 'Kundali', 'कुंडली'],
];
const GROUPS: [string, [string, string, string][]][] = [
  ['Time & sky', [['/choghadiya', 'Choghadiya', 'चौघड़िया'], ['/hora', 'Hora', 'होरा'], ['/planets', 'Navagraha', 'नवग्रह'], ['/astronomy', 'Astronomy', 'खगोल'], ['/samvat', 'Samvat converter', 'संवत्']]],
  ['Jyotisha', [['/rashi', 'Rashi', 'राशि'], ['/nakshatra', 'Nakshatra', 'नक्षत्र'], ['/horoscope', 'Horoscope', 'राशिफल'], ['/numerology', 'Numerology', 'अंक ज्योतिष']]],
  ['Traditions', [['/vrat', 'Vrat & Upvas', 'व्रत'], ['/devotional', 'Devotional', 'भक्ति'], ['/temples', 'Temples', 'मन्दिर'], ['/recipes', 'Prasad', 'प्रसाद']]],
  ['Learn & keep', [['/knowledge', 'Knowledge', 'ज्ञान'], ['/yoga', 'Yoga', 'योग'], ['/wisdom', 'Daily wisdom', 'सुविचार'], ['/personal', 'My calendar', 'मेरा कैलेंडर']]],
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { setTheme, resolved } = useTheme();
  const { location, setLocation, cities } = useLocation();
  const { lang, setPrefs } = usePrefs();
  const { pathname } = useRoute();
  const hi = lang === 'hi';

  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);

  return (
    <>
      <a href="#content" className={styles.skip}>Skip to content</a>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link to="/" className={styles.brand} aria-label="KAAL home"><KaalLockup size={40} /></Link>
          <nav className={styles.nav} aria-label="Main">
            {PRIMARY.map(([to, en, h]) => (
              <NavLink key={to} to={to} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>{hi ? h : en}</NavLink>
            ))}
            <button className={styles.link} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{hi ? 'अन्य' : 'More'} <ChevronDown size={13} /></button>
          </nav>
          <div className={styles.actions}>
            <select className={styles.select} aria-label="Location" value={location.name} onChange={(e) => { const c = cities.find((x) => x.name === e.target.value); if (c) setLocation(c); }}>
              {cities.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
            <button className={styles.icon} onClick={() => setPrefs({ lang: hi ? 'en' : 'hi' })} aria-label={hi ? 'Switch to English' : 'हिन्दी में देखें'}>{hi ? 'EN' : 'हि'}</button>
            <button className={styles.icon} onClick={() => setTheme(resolved === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${resolved === 'dark' ? 'light' : 'dark'} theme`}>
              {resolved === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link to="/search" className={`${styles.icon} ${styles.wide}`} aria-label="Search"><Search size={17} /></Link>
            <Link to="/settings" className={`${styles.icon} ${styles.wide}`} aria-label="Settings"><Settings size={17} /></Link>
            <button className={`${styles.icon} ${styles.burger}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <div id="site-menu" className={styles.menu}>
            <div className="container">
              <div className={styles.menuGrid}>
                <div className={styles.menuPrimary}>
                  <h2>Daily</h2>
                  {PRIMARY.map(([to, en, h]) => <Link key={to} to={to}>{en}<span lang="hi">{h}</span></Link>)}
                </div>
                {GROUPS.map(([title, links]) => (
                  <div key={title}>
                    <h2>{title}</h2>
                    {links.map(([to, en, h]) => <Link key={to} to={to}>{en}<span lang="hi">{h}</span></Link>)}
                  </div>
                ))}
                <div>
                  <h2>App</h2>
                  <Link to="/search">Search<span lang="hi">खोज</span></Link>
                  <Link to="/settings">Settings<span lang="hi">सेटिंग्स</span></Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>
      <nav className={styles.bottom} aria-label="Quick">
        <NavLink to="/" end><Home size={19} />{hi ? 'आज' : 'Today'}</NavLink>
        <NavLink to="/panchang"><Sunrise size={19} />{hi ? 'पंचांग' : 'Panchang'}</NavLink>
        <NavLink to="/calendar"><Calendar size={19} />{hi ? 'कैलेंडर' : 'Calendar'}</NavLink>
        <NavLink to="/festivals"><Sparkles size={19} />{hi ? 'पर्व' : 'Festivals'}</NavLink>
        <button onClick={() => { setOpen(!open); window.scrollTo(0, 0); }}><Menu size={19} />{hi ? 'मेनू' : 'Menu'}</button>
      </nav>
    </>
  );
}
