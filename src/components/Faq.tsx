import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/almaahiraData';
import { track } from '../utils/analytics';
import { useChooserLink } from './ContactChooser';

export function Faq() {
  const chooserLink = useChooserLink();
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next) track('faq_open', { faq_id: id });
      return next;
    });
  };

  return (
    <section id="faq" className="faq-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow eyebrow--light">(10) FAQ ORANG TUA</p>
            <h2 className="section-heading">Pertanyaan yang paling sering ditanyakan.</h2>
          </div>
          <div className="section-header__right">
            <p className="section-lead">
              Jawaban ringkas seputar pendaftaran indent, aturan asrama, komunikasi anak, kesehatan,
              hingga perangkat belajar — sesuai informasi resmi Front Office Al-Maahira.
            </p>
            <a
              {...chooserLink('faq', 'pertanyaan seputar PPDB & kehidupan asrama Al-Maahira')}
              className="pill-btn pill-btn--dark"
              id="faq-cta-wa"
            >
              <span>Masih Ada Pertanyaan? Chat Admin</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}>
                <button
                  type="button"
                  className="faq-item__trigger"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  id={`faq-trigger-${item.id}`}
                  onClick={() => toggle(item.id)}
                >
                  <span className="faq-item__num">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="faq-item__question">{item.question}</span>
                  <span className="faq-item__icon" aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`faq-trigger-${item.id}`}
                      className="faq-item__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="faq-item__answer">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
