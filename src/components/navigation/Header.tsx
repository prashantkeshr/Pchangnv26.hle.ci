import { useState, useRef, useEffect } from 'react';
import { Link, useLocation as useRouterLocation } from 'react-router-dom';
import {
  Menu, X, Sun, Moon, MapPin, ChevronDown,
  Calendar, Star, Clock, BookOpen, Search, Settings,
  Sunrise, MoonStar, Telescope, Heart, CalendarHeart, GraduationCap,
  UserCircle, Globe, Sparkles, CircleDot, Landmark, CookingPot,
  Flower2, CalendarRange, Hash, Feather, Timer, Binary, Orbit,
  Home
} from 'lucide-react';
import { KaalLogo } from '@/components/icons/KaalLogo';
import { useTheme } from '@/context/ThemeContext';
import { useLocation } from '@/context/LocationContext';
import styles from './Header.module.css';

interface NavLink {
  path: string;
  label: string;
  labelHi?: string;
  icon: typeof Star;
  desc?: string;
}

interface NavGroup {
  key: string;
  label: string;
  icon: typeof Star;
  direct?: boolean;
  path?: string;
  links?: NavLink[];
}

const NAV_GROUPS: NavGroup[] = [
  { key: 'home', label: 'Home', icon: Home, direct: true, path: '/' },
  { key: 'panchang', label: 'Panchang', icon: Sunrise, direct: true, path: '/panchang' },
  { key: 'calendar', label: 'Calendar', icon: Calendar, direct: true, path: '/calendar' },
  {
    key: 'cosmic', label: 'Cosmic Tools', icon: Telescope,
    links: [
      { path: '/muhurat',    label: 'Muhurat',    labelHi: 'मुहूर्त',   icon: Clock,     desc: 'Auspicious time windows' },
      { path: '/choghadiya', label: 'Choghadiya', labelHi: 'चौघड़िया', icon: Timer,     desc: 'Daily time segments' },
      { path: '/hora',       label: 'Hora',       labelHi: 'होरा',      icon: Binary,    desc: 'Planetary hours' },
      { path: '/planets',    label: 'Navagraha',  labelHi: 'नवग्रह',   icon: Orbit,     desc: 'Live planet positions' },
      { path: '/astronomy',  label: 'Astronomy',  labelHi: 'खगोल',      icon: Telescope, desc: 'Celestial events' },
    ],
  },
  {
    key: 'traditions', label: 'Traditions', icon: Heart,
    links: [
      { path: '/festivals',  label: 'Festivals',       labelHi: 'त्यौहार',  icon: Heart,       desc: 'Hindu festivals & observances' },
      { path: '/vrat',       label: 'Vrat & Upvas',    labelHi: 'व्रत',    icon: CalendarHeart, desc: 'Fasting calendar' },
      { path: '/devotional', label: 'Devotional',      labelHi: 'भक्ति',   icon: BookOpen,    desc: 'Mantras & aartis' },
      { path: '/temples',    label: 'Temples',         labelHi: 'मन्दिर',  icon: Landmark,    desc: 'Sacred pilgrimage sites' },
      { path: '/recipes',    label: 'Prasad & Recipes',labelHi: 'प्रसाद', icon: CookingPot,  desc: 'Sacred food offerings' },
    ],
  },
  {
    key: 'learn', label: 'Learn', icon: GraduationCap,
    links: [
      { path: '/nakshatra',  label: 'Nakshatra',      labelHi: 'नक्षत्र',   icon: Sparkles,      desc: '27 lunar mansions' },
      { path: '/knowledge',  label: 'Knowledge',      labelHi: 'ज्ञान',     icon: GraduationCap, desc: 'Panchang & astronomy' },
      { path: '/yoga',       label: 'Yoga',           labelHi: 'योग',       icon: Flower2,       desc: 'Asanas & pranayama' },
      { path: '/wisdom',     label: 'Daily Wisdom',   labelHi: 'दैनिक ज्ञान', icon: Feather,    desc: 'Vedic wisdom quotes' },
    ],
  },
  {
    key: 'explore', label: 'Explore', icon: Globe,
    links: [
      { path: '/horoscope',  label: 'Horoscope',       labelHi: 'राशिफल',    icon: MoonStar,     desc: 'Vedic rashi insights' },
      { path: '/kundli',     label: 'Kundli',          labelHi: 'कुंडली',    icon: CircleDot,    desc: 'Birth chart' },
      { path: '/numerology', label: 'Numerology',      labelHi: 'अंक ज्योतिष', icon: Hash,       desc: 'Number science' },
      { path: '/samvat',     label: 'Samvat Converter',labelHi: 'संवत्',     icon: CalendarRange, desc: 'Calendar era converter' },
      { path: '/regional',   label: 'Regional',        labelHi: 'क्षेत्रीय',  icon: Globe,        desc: 'Regional calendars' },
      { path: '/personal',   label: 'My Calendar',     labelHi: 'मेरा कैलेंडर', icon: UserCircle, desc: 'Personal events' },
    ],
  },
];

export function Header() {
  const [menuOpen, setMenuOpen]         = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const dropdownTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { setTheme, resolved } = useTheme();
  const { location, setLocation, cities } = useLocation();
  const routerLocation = useRouterLocation();

  const isActive = (path: string) => routerLocation.pathname === path;
  const isGroupActive = (group: NavGroup) =>
    group.direct
      ? isActive(group.path!)
      : group.links?.some((l) => isActive(l.path)) ?? false;

  const handleDropdownEnter = (key: string) => {
    if (dropdownTimeout.current) clearTimeout(dropdownTimeout.current);
    setActiveDropdown(key);
  };

  const handleDropdownLeave = () => {
    dropdownTimeout.current = setTimeout(() => setActiveDropdown(null), 120);
  };

  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
  }, [routerLocation.pathname]);

  useEffect(() => {
    if (!menuOpen) setMobileExpanded(null);
  }, [menuOpen]);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.inner}>
          {/* Brand */}
          <Link to="/" className={styles.brand} onClick={() => setMenuOpen(false)}>
            <KaalLogo size={44} className={styles.brandLogo} />
            <div className={styles.brandText}>
              <span className={styles.brandName}>KAAL</span>
              <span className={styles.brandSub}>Celestial Intelligence</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className={styles.nav} aria-label="Main navigation">
            {NAV_GROUPS.map((group) =>
              group.direct ? (
                <Link
                  key={group.key}
                  to={group.path!}
                  className={`${styles.navDirect} ${isGroupActive(group) ? styles.navActive : ''}`}
                >
                  {group.label}
                </Link>
              ) : (
                <div
                  key={group.key}
                  className={`${styles.navGroup} ${isGroupActive(group) ? styles.navActive : ''}`}
                  onMouseEnter={() => handleDropdownEnter(group.key)}
                  onMouseLeave={handleDropdownLeave}
                >
                  <button
                    className={styles.navGroupBtn}
                    aria-expanded={activeDropdown === group.key}
                    aria-haspopup="true"
                  >
                    {group.label}
                    <ChevronDown
                      size={13}
                      className={`${styles.chevron} ${activeDropdown === group.key ? styles.chevronOpen : ''}`}
                    />
                  </button>

                  {activeDropdown === group.key && (
                    <div className={styles.dropdown} role="menu">
                      <div className={styles.dropdownGrid}>
                        {group.links!.map((link) => {
                          const Icon = link.icon;
                          return (
                            <Link
                              key={link.path}
                              to={link.path}
                              className={`${styles.dropdownLink} ${isActive(link.path) ? styles.dropdownActive : ''}`}
                              role="menuitem"
                            >
                              <span className={styles.dropdownIcon}>
                                <Icon size={16} />
                              </span>
                              <span className={styles.dropdownLinkText}>
                                <span className={styles.dropdownLinkLabel}>{link.label}</span>
                                {link.labelHi && (
                                  <span className={styles.dropdownLinkHi}>{link.labelHi}</span>
                                )}
                                {link.desc && (
                                  <span className={styles.dropdownLinkDesc}>{link.desc}</span>
                                )}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )
            )}
          </nav>

          {/* Actions */}
          <div className={styles.actions}>
            {/* Location */}
            <div className={styles.locationWrapper}>
              <button
                className={styles.locationBtn}
                onClick={() => setLocationOpen(!locationOpen)}
                aria-label="Change location"
              >
                <MapPin size={14} />
                <span className={styles.locationName}>{location.name}</span>
                <ChevronDown size={12} />
              </button>
              {locationOpen && (
                <div className={styles.locationDropdown}>
                  <div className={styles.dropdownHeader}>Select Location</div>
                  <div className={styles.cityList}>
                    {cities.map((city) => (
                      <button
                        key={city.name}
                        className={`${styles.cityBtn} ${city.name === location.name ? styles.cityActive : ''}`}
                        onClick={() => { setLocation(city); setLocationOpen(false); }}
                      >
                        <span>{city.name}</span>
                        <span className={styles.cityState}>{city.state}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Theme toggle */}
            <button
              className={styles.iconBtn}
              onClick={() => setTheme(resolved === 'dark' ? 'light' : 'dark')}
              aria-label={`Switch to ${resolved === 'dark' ? 'light' : 'dark'} theme`}
            >
              {resolved === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Search */}
            <Link to="/search" className={styles.iconBtn} aria-label="Search">
              <Search size={17} />
            </Link>

            {/* Settings */}
            <Link to="/settings" className={styles.iconBtn} aria-label="Settings">
              <Settings size={17} />
            </Link>

            {/* Mobile hamburger */}
            <button
              className={`${styles.iconBtn} ${styles.menuToggle}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Location backdrop */}
        {locationOpen && (
          <div className={styles.backdrop} onClick={() => setLocationOpen(false)} />
        )}
      </header>

      {/* Mobile drawer */}
      <div className={`${styles.mobileDrawer} ${menuOpen ? styles.drawerOpen : ''}`} aria-hidden={!menuOpen}>
        <div className={styles.drawerInner}>
          {NAV_GROUPS.map((group) =>
            group.direct ? (
              <Link
                key={group.key}
                to={group.path!}
                className={`${styles.mobileLink} ${isActive(group.path!) ? styles.mobileLinkActive : ''}`}
              >
                <group.icon size={18} />
                <span>{group.label}</span>
              </Link>
            ) : (
              <div key={group.key} className={styles.mobileGroup}>
                <button
                  className={`${styles.mobileGroupBtn} ${isGroupActive(group) ? styles.mobileLinkActive : ''}`}
                  onClick={() => setMobileExpanded(mobileExpanded === group.key ? null : group.key)}
                  aria-expanded={mobileExpanded === group.key}
                >
                  <group.icon size={18} />
                  <span>{group.label}</span>
                  <ChevronDown
                    size={14}
                    className={`${styles.chevron} ${mobileExpanded === group.key ? styles.chevronOpen : ''}`}
                    style={{ marginLeft: 'auto' }}
                  />
                </button>
                {mobileExpanded === group.key && (
                  <div className={styles.mobileSubLinks}>
                    {group.links!.map((link) => {
                      const Icon = link.icon;
                      return (
                        <Link
                          key={link.path}
                          to={link.path}
                          className={`${styles.mobileSubLink} ${isActive(link.path) ? styles.mobileLinkActive : ''}`}
                        >
                          <Icon size={15} />
                          <span>{link.label}</span>
                          {link.labelHi && <span className={styles.mobileSubHi}>{link.labelHi}</span>}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )
          )}

          <div className={styles.mobileDivider} />

          <Link to="/search" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            <Search size={18} /><span>Search</span>
          </Link>
          <Link to="/settings" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            <Settings size={18} /><span>Settings</span>
          </Link>
        </div>
      </div>

      {/* Mobile bottom nav */}
      <nav className={styles.bottomNav} aria-label="Bottom navigation">
        <Link to="/"         className={`${styles.bottomNavItem} ${isActive('/') ? styles.bottomNavActive : ''}`}>
          <Home size={20} /><span>Home</span>
        </Link>
        <Link to="/panchang" className={`${styles.bottomNavItem} ${isActive('/panchang') ? styles.bottomNavActive : ''}`}>
          <Sunrise size={20} /><span>Panchang</span>
        </Link>
        <Link to="/calendar" className={`${styles.bottomNavItem} ${isActive('/calendar') ? styles.bottomNavActive : ''}`}>
          <Calendar size={20} /><span>Calendar</span>
        </Link>
        <Link to="/festivals" className={`${styles.bottomNavItem} ${isActive('/festivals') ? styles.bottomNavActive : ''}`}>
          <Sparkles size={20} /><span>Festivals</span>
        </Link>
        <button className={styles.bottomNavItem} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}<span>Menu</span>
        </button>
      </nav>
    </>
  );
}
