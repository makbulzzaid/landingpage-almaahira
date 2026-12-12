import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, CalendarDays, Check, Radio } from 'lucide-react';
import {
  BOARDING_RULES,
  CURRICULUM_PILLARS,
  DAILY_SCHEDULE,
  EKSKUL_SMA,
  EKSKUL_SMP,
  LIVE_STREAMING,
  PARENT_CONCERNS,
  PPDB_CALENDAR,
} from '../data/almaahiraData';
import { useChooserLink } from '../components/ContactChooser';
import { Reveal, SectionHead, SPRING } from './ui';
import { CAMPUS_IMAGES } from '../assets/images';

const WHY_IMAGES: Record<string, { src: string; alt: string }> = {
  gadget: { src: CAMPUS_IMAGES.languageLibrary, alt: 'Santri belajar di perpustakaan bahasa' },
  seimbang: { src: CAMPUS_IMAGES.tahfidzHall, alt: 'Halaqah tahfidz Al-Qur’an' },
  adaptasi: { src: CAMPUS_IMAGES.dormSuite, alt: 'Kamar asrama santri' },
  akses: { src: CAMPUS_IMAGES.heroCampus, alt: 'Kampus Al-Maahira di Karangploso, Malang' },
};

function useLayarLebar(min = 1000) {
  const [lebar, setLebar] = useState(() => typeof window !== 'undefined' && window.matchMedia(`(min-width: ${min}px)`).matches);
  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${min}px)`);
    const ubah = () => setLebar(mq.matches);
    mq.addEventListener('change', ubah);
    return () => mq.removeEventListener('change', ubah);
  }, [min]);
  return lebar;
}

/** Satu baris daftar di kiri: garis progres terisi mengikuti scroll (gaya "App overview" Payflux). */
function WhyTab({
  c,
  i,
  n,
  progress,
  aktif,
  onPilih,
}: {
  c: (typeof PARENT_CONCERNS)[number];
  i: number;
  n: number;
  progress: MotionValue<number>;
  aktif: boolean;
  onPilih: () => void;
}) {
  const isi = useTransform(progress, [i / n, (i + 1) / n], [0, 1]);
  return (
    <li className={`v-whyx__tab ${aktif ? 'is-active' : ''}`}>
      <button type="button" onClick={onPilih} aria-current={aktif}>
        <span className="v-whyx__tag">{c.tag}</span>
        <span className="v-whyx__q">{c.concern}</span>
      </button>
      <AnimatePresence initial={false}>
        {aktif && (
          <motion.div
            className="v-whyx__a"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <p>{c.solution}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <span className="v-whyx__bar" aria-hidden="true">
        <motion.span style={{ scaleX: isi }} />
      </span>
    </li>
  );
}

function WhySticky() {
  const wadah = useRef<HTMLDivElement>(null);
  const n = PARENT_CONCERNS.length;
  const { scrollYProgress } = useScroll({ target: wadah, offset: ['start start', 'end end'] });
  const [aktif, setAktif] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setAktif(Math.min(n - 1, Math.max(0, Math.floor(p * n)))));
  const c = PARENT_CONCERNS[aktif];
  const img = WHY_IMAGES[c.id] ?? WHY_IMAGES.akses;

  const pilih = (i: number) => {
    const el = wadah.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const jarak = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (jarak * (i + 0.5)) / n, behavior: 'smooth' });
  };

  return (
    <div ref={wadah} className="v-whyx" style={{ height: `${100 + n * 70}vh` }}>
      <div className="v-whyx__sticky">
        <div className="v-whyx__left">
          <ul className="v-whyx__tabs">
            {PARENT_CONCERNS.map((k, i) => (
              <WhyTab key={k.id} c={k} i={i} n={n} progress={scrollYProgress} aktif={i === aktif} onPilih={() => pilih(i)} />
            ))}
          </ul>
        </div>
        <div className="v-whyx__visual">
          <AnimatePresence initial={false}>
            <motion.img
              key={img.src}
              src={img.src}
              alt={img.alt}
              initial={{ opacity: 0, scale: 1.08, filter: 'blur(12px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              key={c.id}
              className="v-whyx__proof"
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ ...SPRING, duration: 0.7 }}
            >
              <span className="v-whyx__num">
                {String(aktif + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
              </span>
              <p>
                <Check size={14} /> {c.proof}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function WhyParents() {
  const chooserLink = useChooserLink();
  const lebar = useLayarLebar();
  return (
    <section id="kenapa" className="v-section">
      <div className="v-container">
        <div className="v-whyx__head">
          <SectionHead
            align="left"
            eyebrow="Kenapa orang tua memilih kami"
            title="Jawaban untuk kekhawatiran yang paling sering ditanyakan."
            lead="Empat hal yang biasanya dipikirkan orang tua sebelum menitipkan ananda di asrama — dan bagaimana Al-Maahira menjawabnya."
          />
          <Reveal delay={0.1}>
            <a {...chooserLink('why', 'program dan kehidupan asrama')} className="v-btn v-btn--primary">
              Diskusikan dengan Admin <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
        {lebar ? (
          <WhySticky />
        ) : (
          <ul className="v-why__list">
            {PARENT_CONCERNS.map((c, i) => {
              const img = WHY_IMAGES[c.id] ?? WHY_IMAGES.akses;
              return (
                <Reveal as="li" key={c.id} delay={i * 0.06} className="v-why__item">
                  <div className="v-why__img">
                    <img src={img.src} alt={img.alt} loading="lazy" />
                  </div>
                  <span className="v-chip">{c.tag}</span>
                  <h3>{c.concern}</h3>
                  <p>{c.solution}</p>
                  <p className="v-why__proof">
                    <Check size={14} /> {c.proof}
                  </p>
                </Reveal>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
export function Curriculum() {
  return (
    <section id="kurikulum" className="v-section v-section--tint">
      <div className="v-container">
        <SectionHead
          eyebrow="Program Akademik & Kepesantrenan"
          title="Lima pilar yang berjalan seimbang setiap hari."
          lead="Kurikulum nasional, tahfidz, bahasa, diniyah, dan life skills — dirancang agar ananda unggul di dunia dan akhirat."
        />
        <div className="v-bento">
          {CURRICULUM_PILLARS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.06} className={`v-card v-bento__item v-bento__item--${i + 1}`} as="article">
              {(i === 0 || i === 1) && (
                <div className="v-bento__img">
                  <img src={p.image} alt={p.imageAlt} loading="lazy" />
                </div>
              )}
              <div className="v-bento__body">
                <div className="v-bento__badges">
                  {p.badges.map((b) => (
                    <span key={b} className="v-chip">
                      {b}
                    </span>
                  ))}
                </div>
                <h3 className="v-h3">
                  <span className="v-num">{p.index}</span> {p.title}
                </h3>
                <p className="v-text">{p.description}</p>
                <ul className="v-checks">
                  {p.highlights.map((h) => (
                    <li key={h}>
                      <Check size={14} /> {h}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PpdbCalendar() {
  const chooserLink = useChooserLink();
  const tl = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: tl, offset: ['start 85%', 'end 60%'] });
  return (
    <section id="kalender" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Kalender PPDB"
          title="Daftar lebih awal, kursi lebih aman."
          lead="Al-Maahira memakai sistem Indent / Rolling. Jadwal tes dan tanggal gelombang terbaru disampaikan langsung oleh Admin PPDB."
        />
        <ol className="v-timeline" ref={tl}>
          <motion.span className="v-timeline__line" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
          {PPDB_CALENDAR.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.12} className="v-timeline__item">
              <span className="v-timeline__step">{String(i + 1).padStart(2, '0')}</span>
              <span className="v-timeline__label">{c.label}</span>
              <h3 className="v-h4">{c.title}</h3>
              <p className="v-text">{c.description}</p>
            </Reveal>
          ))}
        </ol>

        <div className="v-cal-foot">
          {LIVE_STREAMING.tampil && (
            <Reveal className="v-card v-live">
              <span className="v-live__tag">
                <Radio size={14} /> Live PPDB
              </span>
              <div className="v-live__slots">
                {LIVE_STREAMING.slots.map((s) => (
                  <div key={s.hari}>
                    <strong>{s.hari}</strong>
                    <span>{s.jam}</span>
                  </div>
                ))}
              </div>
              <p className="v-text">{LIVE_STREAMING.catatan}</p>
            </Reveal>
          )}
          <Reveal delay={0.05} className="v-card v-card--accent v-cal-cta">
            <CalendarDays size={22} />
            <div>
              <h3 className="v-h4">Tanya jadwal tes &amp; sisa kuota gelombang ini</h3>
              <p className="v-text">Admin akan mengirimkan tanggal tes terdekat — offline di kampus atau online dari rumah.</p>
            </div>
            <a {...chooserLink('kalender', 'jadwal tes dan sisa kuota gelombang ini')} className="v-btn v-btn--dark">
              Tanya jadwal <ArrowUpRight size={16} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Extracurricular() {
  const [level, setLevel] = useState<'smp' | 'sma'>('smp');
  const rows = level === 'smp' ? EKSKUL_SMP : EKSKUL_SMA;
  return (
    <section id="ekskul" className="v-section v-section--tint">
      <div className="v-container">
        <SectionHead
          eyebrow="Extracurricular"
          title="Ruang tumbuh untuk setiap minat dan bakat."
          lead="Pramuka dan beladiri wajib untuk semua santri; sisanya dipilih sesuai minat — dari berkuda dan memanah hingga web design dan KIR."
        />
        <Reveal className="v-toggle" >
          <div role="tablist" aria-label="Pilih jenjang">
            {(['smp', 'sma'] as const).map((l) => (
              <button
                key={l}
                type="button"
                role="tab"
                aria-selected={level === l}
                className={level === l ? 'is-active' : ''}
                onClick={() => setLevel(l)}
                id={`ekskul-tab-${l}`}
              >
                {level === l && <motion.span layoutId="ekskul-pill" className="v-toggle__pill" />}
                <span>{l.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </Reveal>
        <AnimatePresence mode="wait">
          <motion.div
            key={level}
            className="v-ekskul"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            {rows.map((r) => (
              <article key={r.name} className={`v-card v-ekskul__item ${r.type === 'Wajib' ? 'is-wajib' : ''}`}>
                <div className="v-ekskul__top">
                  <span className="v-chip">{r.category === r.type ? 'Semua santri' : r.category}</span>
                  <span className={`v-tag ${r.type === 'Wajib' ? 'v-tag--gold' : ''}`}>{r.type}</span>
                </div>
                <h3 className="v-h4">{r.name}</h3>
                <p className="v-text">{r.focus}</p>
                <p className="v-ekskul__level">{r.level}</p>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
        <Reveal className="v-note">
          Santri membawa laptop untuk belajar (min. Core i3 / Ryzen 3 Gen 10, RAM 8 GB, SSD 256 GB). Peserta ekskul desain,
          fotografi, dan videografi memerlukan spesifikasi lebih tinggi.
        </Reveal>
      </div>
    </section>
  );
}

export function Boarding() {
  return (
    <section id="asrama" className="v-section">
      <div className="v-container v-boarding">
        <div>
          <SectionHead
            align="left"
            eyebrow="Sehari di asrama"
            title="Ritme harian yang teratur, dari Qiyamullail hingga istirahat."
            lead="Jadwal terstruktur menjaga ibadah, hafalan, dan akademik tetap seimbang — dengan pendampingan musyrif/ah di setiap waktu."
          />
          <div className="v-rules">
            {BOARDING_RULES.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.05} className="v-rule">
                <span className="v-rule__key">{r.time}</span>
                <div>
                  <h3 className="v-h5">{r.title}</h3>
                  <p className="v-text">{r.subtitle}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1} className="v-card v-schedule">
          <ol>
            {DAILY_SCHEDULE.map((s) => (
              <li key={s.time} className="v-schedule__row">
                <span className="v-schedule__time">{s.time}</span>
                <span className="v-schedule__body">
                  <strong>{s.title}</strong>
                  <span>{s.subtitle}</span>
                </span>
                <span className={`v-tag v-tag--${s.tag.toLowerCase()}`}>{s.tag}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
