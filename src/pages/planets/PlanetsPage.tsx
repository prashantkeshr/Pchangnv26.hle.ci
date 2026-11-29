import { useMemo } from 'react';
import { ChevronLeft, ChevronRight, CalendarDays, Info } from 'lucide-react';
import { useDate } from '@/context/DateContext';
import { getAllPlanetPositions, type PlanetPosition } from '@/calculations/planets';
import { formatDateLong } from '@/utils/format';
import { SriYantra, FloatingParticles } from '@/components/decorative/SacredGeometry';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from './PlanetsPage.module.css';

function PlanetCard({ p }: { p: PlanetPosition }) {
  const deg = `${p.degree}°${String(p.minute).padStart(2, '0')}'`;
  return (
    <div className={styles.card}>
      <div className={styles.cardTop}>
        <div className={styles.symbol} style={{ color: p.color }}>{p.symbol}</div>
        <div className={styles.nameBlock}>
          <div className={styles.name}>{p.name}</div>
          <div className={styles.nameHi}>{p.nameHi}</div>
        </div>
        {p.isRetrograde && (
          <div className={styles.retroBadge} title="Retrograde">R℞</div>
        )}
      </div>

      <div className={styles.rashiRow}>
        <span className={styles.rashiSymbol}>{p.rashiSymbol}</span>
        <span className={styles.rashiName}>{p.rashi}</span>
        <span className={styles.rashiNameHi}>{p.rashiHi}</span>
      </div>

      <div className={styles.degRow}>
        <span className={styles.degLabel}>Position</span>
        <span className={styles.degValue}>{deg} in {p.rashi}</span>
      </div>

      <div className={styles.lonRow}>
        <span className={styles.degLabel}>Sidereal Lon.</span>
        <span className={styles.degValue}>{p.longitude.toFixed(2)}°</span>
      </div>

      {p.status && (
        <div className={styles.statusBadge} style={{ color: p.statusColor, borderColor: `${p.statusColor}44`, background: `${p.statusColor}11` }}>
          {p.status}
        </div>
      )}

      <div className={styles.cardGlow} style={{ background: `${p.color}08` }} />
    </div>
  );
}

function ZodiacWheel({ positions }: { positions: PlanetPosition[] }) {
  const r = 110;
  const cx = 160;
  const cy = 160;

  return (
    <svg viewBox="0 0 320 320" className={styles.wheel} aria-label="Navagraha zodiac wheel">
      {/* Outer ring */}
      <circle cx={cx} cy={cy} r={r + 28} fill="none" stroke="var(--border-primary)" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border-primary)" strokeWidth="0.5" strokeDasharray="2,4" />
      <circle cx={cx} cy={cy} r={40} fill="none" stroke="var(--border-accent)" strokeWidth="0.8" opacity="0.3" />
      <circle cx={cx} cy={cy} r={40} fill="rgba(196,149,106,0.03)" />

      {/* 12 sign divisions */}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = (i * 30 - 90) * (Math.PI / 180);
        const x1 = cx + r * Math.cos(angle);
        const y1 = cy + r * Math.sin(angle);
        const x2 = cx + (r + 28) * Math.cos(angle);
        const y2 = cy + (r + 28) * Math.sin(angle);
        const lx = cx + (r + 18) * Math.cos((i * 30 + 15 - 90) * (Math.PI / 180));
        const ly = cy + (r + 18) * Math.sin((i * 30 + 15 - 90) * (Math.PI / 180));
        const signs = ['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--border-primary)" strokeWidth="0.8" />
            <text x={lx} y={ly} fontSize="8" fill="var(--text-tertiary)" textAnchor="middle" dominantBaseline="middle">
              {signs[i]}
            </text>
          </g>
        );
      })}

      {/* Planet dots */}
      {positions.map((p) => {
        const angle = (p.longitude - 90) * (Math.PI / 180);
        const px = cx + (r - 16) * Math.cos(angle);
        const py = cy + (r - 16) * Math.sin(angle);
        return (
          <g key={p.name}>
            <line
              x1={cx + 40 * Math.cos(angle)}
              y1={cy + 40 * Math.sin(angle)}
              x2={cx + (r - 20) * Math.cos(angle)}
              y2={cy + (r - 20) * Math.sin(angle)}
              stroke={p.color}
              strokeWidth="0.4"
              opacity="0.3"
            />
            <circle cx={px} cy={py} r="8" fill={`${p.color}22`} stroke={p.color} strokeWidth="1.2" />
            <text x={px} y={py} fontSize="7" fill={p.color} textAnchor="middle" dominantBaseline="middle" fontWeight="bold">
              {p.symbol}
            </text>
          </g>
        );
      })}

      {/* Centre Om */}
      <text x={cx} y={cy + 2} fontSize="18" fill="var(--accent-primary)" opacity="0.25" textAnchor="middle" dominantBaseline="middle" fontFamily="serif">
        ॐ
      </text>
    </svg>
  );
}

export function PlanetsPage() {
  const { selectedDate, goToPrevDay, goToNextDay, goToToday, isToday, setSelectedDate } = useDate();
  const sectionRef = useScrollReveal();

  const positions = useMemo(() => getAllPlanetPositions(selectedDate), [selectedDate]);

  return (
    <main className={styles.page} ref={sectionRef}>
      <div className="container">

        {/* ── Hero ── */}
        <section className={`${styles.hero} animate-on-scroll`}>
          <div className={styles.heroDecor}>
            <SriYantra size={220} className={styles.yantraLeft} opacity={0.05} />
            <SriYantra size={220} className={styles.yantraRight} opacity={0.05} />
            <FloatingParticles count={12} />
          </div>
          <h1 className={styles.title}>Navagraha · नवग्रह</h1>
          <p className={styles.subtitle}>Live positions of the nine celestial bodies in sidereal (Vedic) zodiac</p>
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

        {/* ── Zodiac wheel + summary ── */}
        <div className={`${styles.overview} animate-on-scroll`}>
          <div className={styles.wheelWrap}>
            <ZodiacWheel positions={positions} />
          </div>
          <div className={styles.summaryList}>
            {positions.map((p) => (
              <div key={p.name} className={styles.summaryRow}>
                <span className={styles.sumSymbol} style={{ color: p.color }}>{p.symbol}</span>
                <span className={styles.sumName}>{p.name}</span>
                <span className={styles.sumRashi}>{p.rashiSymbol} {p.rashi}</span>
                <span className={styles.sumDeg}>{p.degree}°{String(p.minute).padStart(2,'0')}'</span>
                {p.isRetrograde && <span className={styles.retroMini}>R</span>}
                {p.status && <span className={styles.statusMini} style={{ color: p.statusColor }}>{p.status.slice(0, 3)}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* ── Planets grid ── */}
        <div className={`${styles.grid} stagger-children`}>
          {positions.map((p) => (
            <PlanetCard key={p.name} p={p} />
          ))}
        </div>

        {/* ── Info ── */}
        <section className={`${styles.infoSection} animate-on-scroll`}>
          <div className={styles.infoIcon}><Info size={18} /></div>
          <div>
            <h2 className={styles.infoTitle}>Sidereal (Vedic) Positions</h2>
            <p className={styles.infoText}>
              Planetary longitudes are computed with the Lahiri Ayanamsa (24.11°) subtracted from tropical coordinates,
              giving the sidereal positions used in Vedic (Jyotish) astrology. Retrograde (R℞) indicates the planet appears
              to move backward relative to Earth. Exalted/Debilitated/Own Sign statuses are based on traditional Jyotish assignments.
              Rahu and Ketu (lunar nodes) are mathematical points, always retrograde.
            </p>
          </div>
        </section>

      </div>
    </main>
  );
}
