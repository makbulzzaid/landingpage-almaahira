import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  BOARDING_RULES,
  DAILY_SCHEDULE,
  EKSKUL_SMA,
  EKSKUL_SMP,
} from '../data/almaahiraData';
import { buildWhatsAppUrl } from '../utils/salesContact';

type TabKey = 'jadwal' | 'ekskul-smp' | 'ekskul-sma' | 'pengasuhan';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'jadwal', label: 'Jadwal Harian (03.00–22.00)' },
  { key: 'ekskul-smp', label: 'Ekskul SMP (12 Pilihan)' },
  { key: 'ekskul-sma', label: 'Ekskul SMA (15 Pilihan)' },
  { key: 'pengasuhan', label: 'Pengasuhan & Aturan Asrama' },
];

export function BoardingSchedule() {
  const [activeTab, setActiveTab] = useState<TabKey>('jadwal');

  const isScheduleLike = activeTab === 'jadwal' || activeTab === 'pengasuhan';
  const scheduleRows = activeTab === 'jadwal' ? DAILY_SCHEDULE : BOARDING_RULES;
  const ekskulRows = activeTab === 'ekskul-smp' ? EKSKUL_SMP : EKSKUL_SMA;

  return (
    <section id="asrama" className="schedule-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow eyebrow--dark">(02) KEHIDUPAN ASRAMA &amp; EKSKUL</p>
            <h2 className="section-heading">Ritme terstruktur, tumbuh bahagia.</h2>
          </div>
          <div className="section-header__right">
            <p className="section-lead section-lead--dark">
              Dari Qiyamullail pukul 03.00 hingga istirahat teratur pukul 22.00, setiap hari santri
              dipandu musyrif/musyrifah dengan keseimbangan ibadah, akademik, dan minat bakat.
            </p>
            <a
              href={buildWhatsAppUrl('putri', 'kehidupan asrama dan program ekstrakurikuler')}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--white"
              id="schedule-cta-wa"
            >
              <span>Tanya Detail Asrama</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="tab-bar" role="tablist" aria-label="Filter Kehidupan Asrama dan Ekstrakurikuler">
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                id={`tab-${tab.key}`}
                onClick={() => setActiveTab(tab.key)}
                className={`tab-pill ${active ? 'tab-pill--active' : ''}`}
              >
                {active && (
                  <motion.span
                    layoutId="activeScheduleTab"
                    className="tab-pill__bg"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="schedule-table" role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              {isScheduleLike
                ? scheduleRows.map((row, idx) => (
                    <div key={`${row.time}-${idx}`} className="schedule-row">
                      <div className="schedule-row__time">{row.time}</div>
                      <div>
                        <div className="schedule-row__title">{row.title}</div>
                        <div className="schedule-row__sub">{row.subtitle}</div>
                      </div>
                      <div>
                        <span className="schedule-row__pill">{row.tag}</span>
                      </div>
                      <div className="schedule-row__detail">{row.detail}</div>
                      <div className="schedule-row__note">{row.note}</div>
                    </div>
                  ))
                : ekskulRows.map((row, idx) => (
                    <div key={`${row.name}-${idx}`} className="schedule-row">
                      <div className="schedule-row__time">{row.category}</div>
                      <div>
                        <div className="schedule-row__title">{row.name}</div>
                        <div className="schedule-row__sub">{row.level}</div>
                      </div>
                      <div>
                        <span className="schedule-row__pill">{row.type}</span>
                      </div>
                      <div className="schedule-row__detail">{row.focus}</div>
                      <div className="schedule-row__note">
                        {activeTab === 'ekskul-smp' ? 'Unit SMP' : 'Unit SMA'}
                      </div>
                    </div>
                  ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
