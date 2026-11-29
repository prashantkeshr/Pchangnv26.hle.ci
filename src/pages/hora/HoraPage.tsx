import { useMemo, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays, Clock } from 'lucide-react';
import { useDate } from '@/context/DateContext';
import { useLocation } from '@/context/LocationContext';
import { getSunData } from '@/calculations/astronomy';
import { getHoras, getCurrentHora, qualityLabel, type HoraSlot } from '@/calculations/choghadiya';
import { formatTime, formatDateLong } from '@/utils/format';
import { ChakraWheel } from '@/components/decorative/SacredGeometry';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './HoraPage.module.css';

const QUALITY_CLASS: Record<string, string> = {
  'very-auspicious': styles.qVeryAuspicious,
  'auspicious':      styles.qAuspicious,
  'neutral':         styles.qNeutral,
  'inauspicious':    styles.qInauspicious,
};

function HoraCard({ hora, now, isCurrent }: { hora: HoraSlot; now: Date; isCurrent: boolean }) {
  const totalMs = hora.end.getTime() - hora.start.getTime();
  const elapsed = Math.min(Math.max(now.getTime() - hora.start.getTime(), 0), totalMs);
  const pct = isCurrent ? (elapsed / totalMs) * 100 : 0;

  return (
    <div className={`${styles.horaCard} ${isCurrent ? styles.horaCardActive : ''} ${QUALITY_CLASS[hora.quality] ?? ''}`}
      style={isCurrent ? { borderColor: hora.color } : {}}>
      <div className={styles.horaSymbol} style={{ color: hora.color }}>{hora.planetSymbol}</div>
      <div className={styles.horaInfo}>
        <div className={styles.horaPlanet}>
          {hora.planet}
          <span className={styles.horaPlanetHi}>{hora.planetHi}</span>
        </div>
        <div className={styles.horaTimes}>{formatTime(hora.start)} – {formatTime(hora.end)}</div>
      </div>
      <div className={`${styles.horaQuality} ${QUALITY_CLASS[hora.quality] ?? ''}`}>
        {qualityLabel(hora.quality)}
      </div>
      {isCurrent && pct > 0 && (
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${pct}%`, background: hora.color }} />
        </div>
      )}
    </div>
  );
}

export function HoraPage() {
  const { selectedDate, goToPrevDay, goToNextDay, goToToday, isToday, setSelectedDate } = useDate();
  const { location } = useLocation();
  const sectionRef = useScrollReveal();
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);

  const sunData = useMemo(() => getSunData(selectedDate, location.lat, location.lng), [selectedDate, location]);
  const horas = useMemo(() => {
    if (!sunData.sunrise) return [];
    return getHoras(selectedDate, sunData.sunrise);
  }, [selectedDate, sunData]);

  const current = isToday ? getCurrentHora(horas, now) : null;

  return (
    <main className={styles.page} ref={sectionRef}>
      <div className="container">

        {/* ── Hero ── */}
        <section className={`${styles.hero} animate-on-scroll`}>
          <div className={styles.heroDecor}>
            <ChakraWheel size={240} className={styles.chakraLeft}  opacity={0.05} />
            <ChakraWheel size={240} className={styles.chakraRight} opacity={0.05} />
          </div>
          <h1 className={styles.title}>Hora · होरा</h1>
          <p className={styles.subtitle}>Planetary hours — the 24 cosmic time lords of the day</p>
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

        {/* ── Current hora highlight ── */}
        {current && (
          <section className={`${styles.currentCard} animate-on-scroll`} style={{ borderColor: current.color }}>
            <div className={styles.currentLabel}><Clock size={14} /><span>Current Hora</span></div>
            <div className={styles.currentSymbol} style={{ color: current.color }}>{current.planetSymbol}</div>
            <div className={styles.currentPlanet}>
              {current.planet}
              <span className={styles.currentPlanetHi}>{current.planetHi}</span>
            </div>
            <div className={styles.currentTimes}>{formatTime(current.start)} – {formatTime(current.end)}</div>
            <div className={`${styles.currentQuality} ${QUALITY_CLASS[current.quality] ?? ''}`}>
              {qualityLabel(current.quality)}
            </div>
          </section>
        )}

        {/* ── Horas grid ── */}
        <div className={`${styles.horaGrid} stagger-children`}>
          {horas.map((hora) => (
            <HoraCard
              key={hora.hourIndex}
              hora={hora}
              now={now}
              isCurrent={isToday && now >= hora.start && now < hora.end}
            />
          ))}
        </div>

        {/* ── Info ── */}
        <section className={`${styles.infoSection} animate-on-scroll`}>
          <h2 className={styles.infoTitle}>About Hora · होरा के बारे में</h2>
          <p className={styles.infoText}>
            Hora (होरा) divides each day into 24 planetary hours, each governed by one of the seven classical planets in a
            fixed Chaldean cycle. The first hora of the day begins at sunrise and is ruled by the day's ruling planet
            (Sunday → Sun, Monday → Moon, etc.). Each subsequent hora shifts to the next planet in the sequence.
          </p>
          <p className={styles.infoText}>
            Use Hora to choose the most favourable time for specific activities: a Sun hora for authority and leadership,
            Moon hora for travel and emotions, Mercury hora for communication and commerce, Jupiter hora for education and
            spiritual work, Venus hora for arts and relationships, Mars hora for physical endeavours, and Saturn hora for
            deep concentration.
          </p>
        </section>

      </div>
    </main>
  );
}
