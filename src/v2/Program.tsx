import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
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
import { Reveal, SectionHead } from './ui';

export function WhyParents() {
  const chooserLink = useChooserLink();
  return (
    <section id="kenapa" className="v-section">
      <div className="v-container v-why">
        <div className="v-why__intro">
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
        <ul className="v-why__list">
          {PARENT_CONCERNS.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.06} className="v-why__item">
              <span className="v-chip">{c.tag}</span>
              <h3>{c.concern}</h3>
              <p>{c.solution}</p>
              <p className="v-why__proof">
                <Check size={14} /> {c.proof}
              </p>
            </Reveal>
          ))}
        </ul>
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
  return (
    <section id="kalender" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Kalender PPDB"
          title="Daftar lebih awal, kursi lebih aman."
          lead="Al-Maahira memakai sistem Indent / Rolling. Jadwal tes dan tanggal gelombang terbaru disampaikan langsung oleh Admin PPDB."
        />
        <ol className="v-timeline">
          {PPDB_CALENDAR.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 0.07} className="v-timeline__item">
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
