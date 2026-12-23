import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DateBar } from '@/components/ui/Page';
import { MoonPhase, DayArc, illuminatedFraction, phaseName } from '@/illustrations/astro';
import { FestivalArt, FestivalGlyph } from '@/illustrations/festivals';
import { usePrefs } from '@/context/PrefsContext';
import { useDate } from '@/context/DateContext';
import { festivalsForYear } from '@/engine/festivals';
import { moonTrop, sunTrop, wrap360 } from '@/engine/astro';
import { civilKey, MONTHS_EN, MONTHS_SHORT, WEEKDAYS_EN, WEEKDAYS_HI } from '@/engine/time';
import { regionalDate, toPlace, useDayPanchang } from '@/utils/panchang';
import './home.css';

export function Home() {
  const { day, location, hi, t, w } = useDayPanchang();
  const { masaSystem, region } = usePrefs();
  const { isToday } = useDate();

  const upcoming = useMemo(() => {
    const place = toPlace(location);
    const all = [...festivalsForYear(day.civil.y, place), ...(day.civil.m > 10 ? festivalsForYear(day.civil.y + 1, place) : [])];
    return all.filter((o) => o.key >= civilKey(day.civil) && o.cat !== 'sankranti');
  }, [day.civil, location]);
  const todays = upcoming.filter((o) => o.key === day.key);
  const featured = upcoming.find((o) => o.cat !== 'vrat') ?? upcoming[0];
  const elong = wrap360(moonTrop(day.sunriseMs) - sunTrop(day.sunriseMs));
  const tithi = day.tithiAtSunrise;
  const reg = regionalDate(day, region);

  const facts: [string, string, string][] = [
    [hi ? 'तिथि' : 'Tithi', `${hi ? tithi.hi : tithi.en}`, `${hi ? 'समाप्ति' : 'upto'} ${t(tithi.endMs)}`],
    [hi ? 'नक्षत्र' : 'Nakshatra', hi ? day.nakshatraAtSunrise.hi : day.nakshatraAtSunrise.en, `${hi ? 'समाप्ति' : 'upto'} ${t(day.nakshatraAtSunrise.endMs)}`],
    [hi ? 'योग' : 'Yoga', hi ? day.yogas[0]!.hi : day.yogas[0]!.en, `${hi ? 'समाप्ति' : 'upto'} ${t(day.yogas[0]!.endMs)}`],
    [hi ? 'करण' : 'Karana', hi ? day.karanas[0]!.hi : day.karanas[0]!.en, `${hi ? 'समाप्ति' : 'upto'} ${t(day.karanas[0]!.endMs)}`],
  ];

  return (
    <main className="k-page" data-section="calendar">
      <section className="hm-hero">
        <div className="container hm-hero-grid">
          <div>
            <p className="hm-tag">KAAL — Time, Tradition &amp; Cosmos</p>
            <h1 className="hm-hindu" lang="hi">{day.masa[`${masaSystem}Hi`]} {day.paksha === 'Shukla' ? 'शुक्ल' : 'कृष्ण'} {tithi.hi}</h1>
            <p className="hm-greg">
              {isToday ? (hi ? 'आज · ' : 'Today · ') : ''}{(hi ? WEEKDAYS_HI : WEEKDAYS_EN)[day.weekday]}, {day.civil.d} {MONTHS_EN[day.civil.m - 1]} {day.civil.y}
            </p>
            <p className="hm-sub">{reg.region.native}: <span lang={reg.region.lang}>{reg.dayLabel} {reg.month} {reg.year}</span> · VS {day.samvat.vikram} · Shaka {day.samvat.shaka} · {location.name}</p>
            <DateBar />
          </div>
          <figure className="hm-moon">
            <MoonPhase elongation={elong} size={176} />
            <figcaption>{phaseName(elong)} · {Math.round(illuminatedFraction(elong) * 100)}% lit</figcaption>
          </figure>
        </div>
      </section>

      <div className="container">
        <dl className="hm-facts">
          {facts.map(([k, v, sub]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd><dd className="hm-facts-sub">{sub}</dd></div>
          ))}
        </dl>

        {todays.length > 0 && (
          <ul className="hm-today">
            {todays.map((o) => (<li key={o.id}><FestivalGlyph id={o.id} category={o.cat} size={28} /> {hi ? o.hi : o.en}</li>))}
          </ul>
        )}

        <div className="k-split">
          <div>
            <h2 className="k-h2">{hi ? 'सूर्य–चन्द्र' : 'Sun, Moon and the day'}</h2>
            <DayArc sunrise={new Date(day.sunriseMs)} sunset={new Date(day.sunsetMs)} moonrise={day.moonriseMs ? new Date(day.moonriseMs) : null}
              moonset={day.moonsetMs ? new Date(day.moonsetMs) : null} now={isToday ? new Date() : undefined} tz={location.tz} size={720} />
            <div className="k-sheet">
              <table className="k-table">
                <tbody>
                  <tr><th scope="row">{hi ? 'सूर्योदय / सूर्यास्त' : 'Sunrise / Sunset'}</th><td>{t(day.sunriseMs)} · {t(day.sunsetMs)}</td></tr>
                  <tr><th scope="row">{hi ? 'चन्द्रोदय / चन्द्रास्त' : 'Moonrise / Moonset'}</th><td>{t(day.moonriseMs)} · {t(day.moonsetMs)}</td></tr>
                  <tr className="good"><th scope="row">{hi ? 'अभिजित' : 'Abhijit Muhurta'}</th><td>{w(day.timings.abhijit)}</td></tr>
                  <tr className="bad"><th scope="row">{hi ? 'राहु काल' : 'Rahu Kaal'}</th><td>{w(day.timings.rahuKaal)}</td></tr>
                </tbody>
              </table>
            </div>
            <p style={{ marginTop: 'var(--space-3)' }}><Link to="/panchang">{hi ? 'पूरा पंचांग देखें' : 'Open the full Panchang'} <ArrowRight size={14} style={{ display: 'inline' }} /></Link></p>
          </div>

          <aside>
            {featured && (
              <Link to="/festivals" className="hm-feature">
                <FestivalArt id={featured.id} category={featured.cat} size={220} />
                <strong lang="hi">{featured.hi}</strong>
                <span>{featured.en} · {featured.civil.d} {MONTHS_SHORT[featured.civil.m - 1]}</span>
              </Link>
            )}
            <h2 className="k-h2">{hi ? 'आगामी पर्व' : 'Coming up'}</h2>
            <ol className="hm-list">
              {upcoming.slice(0, 8).map((o) => (
                <li key={o.id + o.key}>
                  <time dateTime={o.key}><b>{o.civil.d}</b>{MONTHS_SHORT[o.civil.m - 1]}</time>
                  <span>{hi ? o.hi : o.en}</span>
                  <FestivalGlyph id={o.id} category={o.cat} size={22} />
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <h2 className="k-h2">{hi ? 'और देखें' : 'The almanac'}</h2>
        <nav className="hm-index" aria-label="Sections">
          {[
            ['/calendar', 'पंचांग कैलेंडर', 'Month view in ten regional styles'],
            ['/festivals', 'त्यौहार व अवकाश', 'Festivals, Vrat and holidays'],
            ['/muhurat', 'मुहूर्त', 'Auspicious and inauspicious windows'],
            ['/kundli', 'कुंडली', 'North and South Indian birth charts'],
            ['/rashi', 'राशि', 'The twelve signs'],
            ['/nakshatra', 'नक्षत्र', 'The twenty-seven lunar mansions'],
            ['/astronomy', 'खगोल', 'Moon phases, eclipses, meteor showers'],
            ['/planets', 'नवग्रह', 'Planetary positions'],
          ].map(([to, name, desc]) => (
            <Link key={to} to={to!}><strong lang="hi">{name}</strong><span>{desc}</span></Link>
          ))}
        </nav>
      </div>
    </main>
  );
}
