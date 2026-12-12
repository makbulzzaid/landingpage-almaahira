import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarClock } from 'lucide-react';
import { REGISTRATION_STEPS } from '../data/almaahiraData';
import { daftarLinkProps } from '../utils/salesContact';
import { useChooserLink } from './ContactChooser';

export function RegistrationSteps() {
  const chooserLink = useChooserLink();

  return (
    <section id="daftar" className="steps-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow eyebrow--light">(09) CARA MENDAFTAR</p>
            <h2 className="section-heading">Empat langkah menuju asrama Al-Maahira.</h2>
          </div>
          <div className="section-header__right">
            <p className="section-lead">
              Proses seleksi dirancang ringkas dan jelas, dapat diikuti secara langsung di kampus
              maupun secara online dari kota Anda.
            </p>
            <div className="steps-header-ctas">
              <a
                {...daftarLinkProps('cara_daftar')}
                className="pill-btn pill-btn--dark"
                id="steps-cta-daftar"
              >
                <span>Daftar Online Sekarang</span>
                <ArrowUpRight size={15} />
              </a>
              <a
                {...chooserLink('cara_daftar', 'kuota, jadwal tes, dan alur pendaftaran PPDB')}
                className="pill-btn pill-btn--outline-light"
                id="steps-cta-wa"
              >
                <span>Tanya Admin PPDB</span>
              </a>
            </div>
          </div>
        </div>

        <div className="steps-grid">
          {REGISTRATION_STEPS.map((step, idx) => (
            <motion.article
              key={step.number}
              className="step-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="step-card__num">{step.number}</span>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__summary">{step.summary}</p>
              <p className="step-card__note">{step.note}</p>
            </motion.article>
          ))}
        </div>

        <div className="indent-callout">
          <div className="indent-callout__body">
            <span className="indent-callout__icon" aria-hidden="true">
              <CalendarClock size={20} />
            </span>
            <div>
              <p className="indent-callout__title">
                Sistem Indent / Rolling — 2 Gelombang · Ditutup sewaktu-waktu saat kuota penuh
              </p>
              <p className="indent-callout__desc">
                Ananda sudah bisa didaftarkan sejak <strong>kelas 4 SD</strong> (untuk jenjang SMP)
                atau <strong>kelas 7 SMP</strong> (untuk jenjang SMA) guna mengamankan kuota asrama
                lebih awal.
              </p>
            </div>
          </div>
          <a
            {...chooserLink('indent_callout', 'pendaftaran sistem indent dan ketersediaan kuota')}
            className="pill-btn pill-btn--white pill-btn--sm"
            id="indent-cta-wa"
          >
            <span>Cek Ketersediaan Kuota</span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
