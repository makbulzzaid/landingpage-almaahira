import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { FACILITIES, PROGRAM_TIERS } from '../data/almaahiraData';
import { buildWhatsAppUrl } from '../utils/salesContact';

export function FacilitiesAndPrograms() {
  return (
    <>
      {/* (03) FASILITAS KAMPUS — 4-COLUMN PORTRAIT GRID */}
      <section id="fasilitas" className="facilities-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">(03) FASILITAS KAMPUS &amp; ASRAMA</p>
              <h2 className="section-heading">Ruang belajar &amp; hunian berkelas.</h2>
            </div>
            <div className="section-header__right">
              <p className="section-lead">
                Berlokasi di kawasan sejuk Perumahan Tirtasani Royal Resort Karangploso (~8 menit
                dari Exit Tol Singosari/Karanglo) dengan lahan total 22.515 m² dan akses lift di
                setiap gedung.
              </p>
              <a
                href={buildWhatsAppUrl('putra', 'jadwal kunjungan kampus (visit campus) Al-Maahira')}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--dark"
                id="facilities-cta-visit"
              >
                <span>Jadwalkan Kunjungan Kampus</span>
              </a>
            </div>
          </div>

          <div className="facilities-grid">
            {FACILITIES.map((item, index) => (
              <motion.article
                key={item.id}
                className="facility-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="facility-card__media">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="facility-card__img"
                    decoding="async"
                  />
                  <span className="facility-card__stat">{item.stat}</span>
                </div>
                <h3 className="facility-card__name">{item.name}</h3>
                <p className="facility-card__role">{item.role}</p>
                <p className="facility-card__desc">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* (04) JENJANG & JALUR PENDIDIKAN — 3-COLUMN TIER CARDS */}
      <section id="jenjang" className="programs-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">(04) JENJANG &amp; JALUR PENDIDIKAN</p>
              <h2 className="section-heading">Pilih jenjang, rancang masa depan.</h2>
            </div>
            <div className="section-header__right">
              <p className="section-lead">
                PPDB Al-Maahira menggunakan Sistem Indent / Rolling (2 gelombang, tes offline atau
                online, ditutup sewaktu-waktu saat kuota penuh). Rincian biaya resmi tersedia
                langsung melalui Admin PPDB Putra &amp; Putri.
              </p>
              <a
                href={buildWhatsAppUrl('putri', 'rincian biaya resmi PPDB TA 2026/2027 & 2027/2028')}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--dark"
                id="programs-cta-biaya"
              >
                <span>Minta Rincian Biaya Resmi</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="tiers-grid">
            {PROGRAM_TIERS.map((tier, idx) => (
              <motion.article
                key={tier.id}
                className={`tier-card ${tier.featured ? 'tier-card--featured' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div>
                  <div className="tier-card__top">
                    <h3 className="tier-card__name">{tier.name}</h3>
                    {tier.badge && <span className="tier-card__badge">{tier.badge}</span>}
                  </div>

                  <div className="tier-card__metric-row">
                    <span className="tier-card__metric">{tier.metric}</span>
                    <span className="tier-card__unit">{tier.metricUnit}</span>
                  </div>

                  <p className="tier-card__summary">{tier.summary}</p>

                  <ul className="tier-card__features">
                    {tier.features.map((feat) => (
                      <li key={feat}>
                        <Check size={16} style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(tier.ctaChannel, `program ${tier.name}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pill-btn tier-card__cta ${
                    tier.featured ? 'pill-btn--white' : 'pill-btn--dark'
                  }`}
                  id={`tier-cta-${tier.id}`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowUpRight size={15} />
                </a>
              </motion.article>
            ))}
          </div>

          <p className="programs-footnote">
            Laundry seragam sudah termasuk SPP bulanan · Biaya wisuda, outing, studi banding &amp;
            overseas dibayarkan terpisah saat kegiatan berlangsung · Informasi beasiswa resmi
            diumumkan melalui kanal media sosial Al-Maahira.
          </p>
        </div>
      </section>
    </>
  );
}
