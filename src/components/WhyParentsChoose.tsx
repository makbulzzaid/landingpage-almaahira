import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PARENT_CONCERNS } from '../data/almaahiraData';
import { useChooserLink } from './ContactChooser';

export function WhyParentsChoose() {
  const chooserLink = useChooserLink();

  return (
    <section id="kenapa" className="why-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow eyebrow--light">(01) KENAPA ORANG TUA MEMILIH AL-MAAHIRA</p>
            <h2 className="section-heading">Menjawab kekhawatiran terbesar orang tua.</h2>
          </div>
          <div className="section-header__right">
            <p className="section-lead">
              Memilih sekolah berasrama adalah keputusan besar. Berikut bagaimana Al-Maahira
              menjaga ketenangan hati orang tua sekaligus menyiapkan masa depan ananda.
            </p>
            <a
              {...chooserLink('kenapa', 'konsultasi kecocokan program Al-Maahira untuk anak')}
              className="pill-btn pill-btn--dark"
              id="why-cta-konsultasi"
            >
              <span>Diskusi dengan Admin PPDB</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="why-grid">
          {PARENT_CONCERNS.map((item, idx) => (
            <motion.article
              key={item.id}
              className="why-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="why-card__tag">{item.tag}</span>
              <h3 className="why-card__concern">{item.concern}</h3>
              <p className="why-card__solution">{item.solution}</p>
              <div className="why-card__proof">
                <CheckCircle2 size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{item.proof}</span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
