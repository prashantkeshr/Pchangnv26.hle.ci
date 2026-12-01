import { ChevronLeft, ChevronRight, CalendarDays, MapPin, Sparkles } from 'lucide-react';
import { useDate } from '@/context/DateContext';
import { useLocation } from '@/context/LocationContext';
import { formatDateLong, getDayName, getGreetingTime } from '@/utils/format';
import { MandalaRing, FloatingParticles } from '@/components/decorative/SacredGeometry';
import { KaalLogo } from '@/components/icons/KaalLogo';
import type { PanchangData } from '@/types';
import styles from './DateHero.module.css';

interface Props {
  panchang: PanchangData;
}

const GREETINGS: Record<string, [string, string]> = {
  morning:   ['Good Morning',   'शुभ प्रभात'],
  afternoon: ['Good Afternoon', 'शुभ दोपहर'],
  evening:   ['Good Evening',   'शुभ संध्या'],
  night:     ['Good Night',     'शुभ रात्रि'],
};

export function DateHero({ panchang }: Props) {
  const { selectedDate, goToPrevDay, goToNextDay, goToToday, isToday, setSelectedDate } = useDate();
  const { location } = useLocation();
  const greeting = GREETINGS[getGreetingTime()]!;

  return (
    <section className={styles.hero}>
      <div className={styles.heroDecor}>
        <MandalaRing size={320} className={styles.mandalaLeft} opacity={0.05} />
        <MandalaRing size={320} className={styles.mandalaRight} opacity={0.05} />
        <FloatingParticles count={12} />
      </div>

      {/* KAAL brand wordmark row */}
      <div className={styles.brandRow}>
        <KaalLogo size={48} className={styles.heroLogo} />
        <div className={styles.brandBlock}>
          <span className={styles.kaalWord}>KAAL</span>
          <span className={styles.kaalSub}>Indian Panchang · Calendar · Astronomy</span>
        </div>
      </div>

      {/* Greeting + location */}
      <div className={styles.top}>
        <div className={styles.greeting}>
          <h1 className={styles.greetingText}>{greeting[0]}</h1>
          <span className={styles.greetingHi}>{greeting[1]}</span>
        </div>
        <div className={styles.location}>
          <MapPin size={12} style={{ opacity: 0.6 }} />
          {location.name}, {location.state}
        </div>
      </div>

      {/* Date navigation */}
      <div className={styles.dateRow}>
        <button onClick={goToPrevDay} className={styles.navBtn} aria-label="Previous day">
          <ChevronLeft size={20} />
        </button>

        <div className={styles.dateCenter}>
          <div className={styles.dayName}>{getDayName(selectedDate)}</div>
          <div className={styles.dateNum}>{selectedDate.getDate()}</div>
          <div className={styles.dateFull}>{formatDateLong(selectedDate)}</div>
          <div className={styles.samvat}>
            <span>विक्रम संवत {panchang.vikramSamvat}</span>
            <span className={styles.dot}>·</span>
            <span>शक संवत {panchang.shakaSamvat}</span>
          </div>
          <div className={styles.masa}>
            {panchang.masa} · {panchang.masaHi}
          </div>
        </div>

        <button onClick={goToNextDay} className={styles.navBtn} aria-label="Next day">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Date controls */}
      <div className={styles.actions}>
        {!isToday && (
          <button onClick={goToToday} className={styles.todayBtn}>
            <CalendarDays size={14} />
            Today
          </button>
        )}
        <input
          type="date"
          className={styles.datePicker}
          value={`${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`}
          onChange={(e) => {
            const d = new Date(e.target.value + 'T00:00:00');
            if (!isNaN(d.getTime())) setSelectedDate(d);
          }}
          aria-label="Select date"
        />
      </div>

      {/* Quick panchang strip */}
      <div className={styles.quickInfo}>
        <span className={styles.quickItem}>
          <span className={styles.quickLabel}>वार</span>
          <span>{panchang.vaarHi}</span>
        </span>
        <span className={styles.quickDivider} />
        <span className={styles.quickItem}>
          <span className={styles.quickLabel}>तिथि</span>
          <span>{panchang.tithi.nameHi}</span>
        </span>
        <span className={styles.quickDivider} />
        <span className={styles.quickItem}>
          <span className={styles.quickLabel}>नक्षत्र</span>
          <span>{panchang.nakshatra.nameHi}</span>
        </span>
        <span className={styles.quickDivider} />
        <span className={styles.quickItem}>
          <span className={styles.quickLabel}>पक्ष</span>
          <span>{panchang.paksha === 'Shukla' ? 'शुक्ल' : 'कृष्ण'}</span>
        </span>
        <span className={styles.quickDivider} />
        <span className={styles.quickItem}>
          <span className={styles.quickLabel}>योग</span>
          <span>{panchang.yoga.nameHi}</span>
        </span>
      </div>

      {/* Shloka ticker */}
      <div className={styles.shlokaTicker}>
        <Sparkles size={12} className={styles.shlokaIcon} />
        <span className={styles.shlokaText}>
          सर्वे भवन्तु सुखिनः · सर्वे सन्तु निरामयाः · सर्वे भद्राणि पश्यन्तु · मा कश्चिद्दुःखभाग्भवेत् ·
          ॐ शांतिः शांतिः शांतिः
        </span>
      </div>
    </section>
  );
}
