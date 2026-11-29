import { useMemo, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays, Clock, Sun, Moon } from 'lucide-react';
import { useDate } from '@/context/DateContext';
import { useLocation } from '@/context/LocationContext';
import { getSunData } from '@/calculations/astronomy';
import { getChoghadiyas, getCurrentChoghadiya, qualityLabel, type ChoghadiyaSlot } from '@/calculations/choghadiya';
import { formatTime, formatDateLong } from '@/utils/format';
import { MandalaRing } from '@/components/decorative/SacredGeometry';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './ChoghadiyaPage.module.css';

const QUALITY_CLASS: Record<string, string> = {
  'very-auspicious': styles.qualVeryAuspicious,
  'auspicious':      styles.qualAuspicious,
  'neutral':         styles.qualNeutral,
  'inauspicious':    styles.qualInauspicious,
};

function TimeBar({ slot, now }: { slot: ChoghadiyaSlot; now: Date }) {
  const totalMs = slot.end.getTime() - slot.start.getTime();
  const elapsed = Math.min(Math.max(now.getTime() - slot.start.getTime(), 0), totalMs);
  const pct = (elapsed / totalMs) * 100;
  const isCurrent = now >= slot.start && now < slot.end;
  return (
    <div className={`${styles.slot} ${QUALITY_CLASS[slot.quality] ?? ''} ${isCurrent ? styles.slotActive : ''}`}>
      <div className={styles.slotLeft}>
        <div className={styles.slotDot} style={{ background: slot.color }} />
        <div>
          <div className={styles.slotName}>
            {slot.name}
            <span className={styles.slotNameHi}>{slot.nameHi}</span>
          </div>
          <div className={styles.slotPlanet}>{slot.planet} · {slot.planetHi}</div>
        </div>
      </div>
      <div className={styles.slotRight}>
        <div className={styles.slotTimes}>
          {formatTime(slot.start)} – {formatTime(slot.end)}
        </div>
        <div className={`${styles.slotQuality} ${QUALITY_CLASS[slot.quality] ?? ''}`}>
          {qualityLabel(slot.quality)}
        </div>
      </div>
      {isCurrent && (
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${pct}%`, background: slot.color }} />
        </div>
      )}
    </div>
  );
}

export function ChoghadiyaPage() {
  const { selectedDate, goToPrevDay, goToNextDay, goToToday, isToday, setSelectedDate } = useDate();
  const { location } = useLocation();
  const sectionRef = useScrollReveal();
  const [now, setNow] = useState(new Date());
  const [tab, setTab] = useState<'day' | 'night'>('day');

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);

  const sunData = useMemo(() => getSunData(selectedDate, location.lat, location.lng), [selectedDate, location]);
  const nextSunrise = useMemo(() => {
    const tomorrow = new Date(selectedDate);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return getSunData(tomorrow, location.lat, location.lng).sunrise ?? new Date(selectedDate.getTime() + 24 * 60 * 60 * 1000);
  }, [selectedDate, location]);

  const slots = useMemo(() => {
    if (!sunData.sunrise || !sunData.sunset) return [];
    return getChoghadiyas(selectedDate, sunData.sunrise, sunData.sunset, nextSunrise);
  }, [selectedDate, sunData, nextSunrise]);

  const daySlots = slots.filter((s) => s.isDay);
  const nightSlots = slots.filter((s) => !s.isDay);
  const current = getCurrentChoghadiya(slots, now);

  const countdownMs = current ? current.end.getTime() - now.getTime() : 0;
  const countdownMin = Math.floor(countdownMs / 60000);
  const countdownSec = Math.floor((countdownMs % 60000) / 1000);

  return (
    <main className={styles.page} ref={sectionRef}>
      <div className="container">

        {/* ── Hero ── */}
        <section className={`${styles.hero} animate-on-scroll`}>
          <div className={styles.heroDecor}>
            <MandalaRing size={260} className={styles.mandalaLeft} opacity={0.05} />
            <MandalaRing size={260} className={styles.mandalaRight} opacity={0.05} />
          </div>
          <h1 className={styles.title}>Choghadiya · चौघड़िया</h1>
          <p className={styles.subtitle}>Vedic daily time segments for auspicious activities</p>
        </section>

        {/* ── Date nav ── */}
        <div className={`${styles.dateNav} animate-on-scroll`}>
          <button onClick={goToPrevDay} className={styles.navBtn} aria-label="Previous day">
            <ChevronLeft size={18} />
          </button>
          <div className={styles.dateCenter}>
            <span className={styles.dateFull}>{formatDateLong(selectedDate)}</span>
            {!isToday && (
              <button onClick={goToToday} className={styles.todayBtn}>
                <CalendarDays size={12} /> Today
              </button>
            )}
          </div>
          <button onClick={goToNextDay} className={styles.navBtn} aria-label="Next day">
            <ChevronRight size={18} />
          </button>
          <input
            type="date"
            className={styles.datePicker}
            value={`${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`}
            onChange={(e) => { const d = new Date(e.target.value + 'T00:00:00'); if (!isNaN(d.getTime())) setSelectedDate(d); }}
            aria-label="Select date"
          />
        </div>

        {/* ── Current choghadiya card ── */}
        {current && isToday && (
          <section className={`${styles.currentCard} animate-on-scroll`} style={{ borderColor: current.color, boxShadow: `0 0 32px ${current.color}22` }}>
            <div className={styles.currentLabel}>
              <Clock size={14} />
              <span>Current Choghadiya</span>
            </div>
            <div className={styles.currentName}>
              {current.name}
              <span className={styles.currentNameHi}>{current.nameHi}</span>
            </div>
            <div className={styles.currentMeta}>
              <span style={{ color: current.color }}>{current.planet} · {current.planetHi}</span>
              <span className={styles.separator}>·</span>
              <span className={`${styles.currentQuality} ${QUALITY_CLASS[current.quality] ?? ''}`}>
                {qualityLabel(current.quality)}
              </span>
            </div>
            <div className={styles.currentTimes}>
              {formatTime(current.start)} – {formatTime(current.end)}
            </div>
            {countdownMs > 0 && (
              <div className={styles.countdown}>
                <span className={styles.countdownLabel}>Ends in</span>
                <span className={styles.countdownValue}>
                  {countdownMin}m {countdownSec}s
                </span>
              </div>
            )}
          </section>
        )}

        {/* ── Legend ── */}
        <div className={`${styles.legend} animate-on-scroll`}>
          <div className={`${styles.legendItem} ${styles.qualVeryAuspicious}`}>Very Auspicious</div>
          <div className={`${styles.legendItem} ${styles.qualAuspicious}`}>Auspicious</div>
          <div className={`${styles.legendItem} ${styles.qualNeutral}`}>Neutral</div>
          <div className={`${styles.legendItem} ${styles.qualInauspicious}`}>Inauspicious</div>
        </div>

        {/* ── Tabs ── */}
        <div className={`${styles.tabs} animate-on-scroll`}>
          <button
            className={`${styles.tab} ${tab === 'day' ? styles.tabActive : ''}`}
            onClick={() => setTab('day')}
          >
            <Sun size={14} />
            Day Choghadiya
            {sunData.sunrise && sunData.sunset && (
              <span className={styles.tabMeta}>{formatTime(sunData.sunrise)} – {formatTime(sunData.sunset)}</span>
            )}
          </button>
          <button
            className={`${styles.tab} ${tab === 'night' ? styles.tabActive : ''}`}
            onClick={() => setTab('night')}
          >
            <Moon size={14} />
            Night Choghadiya
            {sunData.sunset && (
              <span className={styles.tabMeta}>{formatTime(sunData.sunset)} – next sunrise</span>
            )}
          </button>
        </div>

        {/* ── Slot list ── */}
        <div className={`${styles.slotList} stagger-children`}>
          {(tab === 'day' ? daySlots : nightSlots).map((slot) => (
            <TimeBar key={`${slot.isDay ? 'd' : 'n'}-${slot.index}`} slot={slot} now={now} />
          ))}
        </div>

        {/* ── Info section ── */}
        <section className={`${styles.infoSection} animate-on-scroll`}>
          <h2 className={styles.infoTitle}>About Choghadiya · चौघड़िया के बारे में</h2>
          <p className={styles.infoText}>
            Choghadiya (चौघड़िया) literally means "four ghatis" — each segment equals four ghatis (96 minutes). The day and
            night are each divided into 8 equal parts, governed by the 7 classical planets in a rotating sequence. It is
            widely used in Vedic tradition to determine the most auspicious time for travel, business, and new undertakings.
          </p>
          <div className={styles.infoGrid}>
            {[
              { name: 'Amrit', nameHi: 'अमृत', color: '#4ade80', desc: 'Very auspicious — ideal for all activities', planet: 'Moon' },
              { name: 'Shubh', nameHi: 'शुभ',  color: '#facc15', desc: 'Auspicious — good for new beginnings',       planet: 'Jupiter' },
              { name: 'Labh',  nameHi: 'लाभ',  color: '#34d399', desc: 'Beneficial — favours profit and gain',       planet: 'Mercury' },
              { name: 'Char',  nameHi: 'चर',   color: '#a78bfa', desc: 'Neutral — especially good for travel',      planet: 'Venus' },
              { name: 'Rog',   nameHi: 'रोग',  color: '#f87171', desc: 'Inauspicious — avoid new ventures',         planet: 'Mars' },
              { name: 'Kaal',  nameHi: 'काल',  color: '#94a3b8', desc: 'Inauspicious — avoid important tasks',      planet: 'Saturn' },
              { name: 'Udveg', nameHi: 'उद्वेग', color: '#fb923c', desc: 'Inauspicious — anxiety and obstacles',   planet: 'Sun' },
            ].map((c) => (
              <div key={c.name} className={styles.infoCard}>
                <div className={styles.infoCardDot} style={{ background: c.color }} />
                <div>
                  <div className={styles.infoCardName}>{c.name} <span className={styles.infoCardNameHi}>{c.nameHi}</span></div>
                  <div className={styles.infoCardPlanet}>{c.planet}</div>
                  <div className={styles.infoCardDesc}>{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
