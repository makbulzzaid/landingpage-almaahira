import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  ACHIEVEMENTS_POLAROIDS,
  ALUMNI_BATCHES,
  OVERSEAS_PROGRAMS,
} from '../data/almaahiraData';
import { buildWhatsAppUrl } from '../utils/salesContact';

export function OverseasAndAchievements() {
  return (
    <>
      {/* (05) OUTING & OVERSEAS — 3-COLUMN LANDSCAPE CARDS */}
      <section id="overseas" className="overseas-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">(05) OUTING &amp; OVERSEAS PROGRAM</p>
              <h2 className="section-heading">Belajar melampaui ruang kelas.</h2>
            </div>
            <div className="section-header__right">
              <p className="section-lead">
                Santri diajak membuka cakrawala global dan persiapan studi lanjut melalui program
                overseas internasional, umroh, serta kunjungan langsung ke universitas ternama.
              </p>
              <a
                href={buildWhatsAppUrl('putri', 'Program Overseas & Learning Visit Al-Maahira')}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--dark"
              >
                <span>Tanya Program Overseas</span>
              </a>
            </div>
          </div>

          <div className="overseas-grid">
            {OVERSEAS_PROGRAMS.map((item, idx) => (
              <motion.article
                key={item.id}
                className="overseas-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="overseas-card__media">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="overseas-card__img"
                    decoding="async"
                  />
                </div>
                <span className="overseas-card__date">{item.dateLabel}</span>
                <h3 className="overseas-card__title">{item.title}</h3>
                <p className="overseas-card__loc">{item.location}</p>
                <p className="overseas-card__desc">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* (06) PRESTASI NYATA — STICKY GIANT BACKDROP + POLAROID PARALLAX COLLAGE */}
      <section id="prestasi" className="achievements-section">
        <div className="achievements-stage">
          <div className="achievements-backdrop">
            <p className="eyebrow">(06) PRESTASI NYATA</p>
            <h2 className="achievements-backdrop__title">
              Dari Malang ke panggung dunia.
            </h2>
          </div>

          <div className="container polaroid-stream">
            {ACHIEVEMENTS_POLAROIDS.map((card, idx) => (
              <div
                key={card.id}
                className={`polaroid-row polaroid-row--${card.align}`}
              >
                <motion.figure
                  className="polaroid-card"
                  style={{ rotate: `${card.rotation}deg` }}
                  initial={{ opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.7,
                    delay: idx % 2 === 0 ? 0 : 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="polaroid-card__media">
                    <img
                      src={card.image}
                      alt={card.caption}
                      className="polaroid-card__img"
                      decoding="async"
                    />
                    <span className="polaroid-card__metric">{card.metric}</span>
                  </div>
                  <figcaption>
                    <div className="polaroid-card__meta">
                      <span className="polaroid-card__caption">{card.caption}</span>
                      <span className="polaroid-card__year">{card.year}</span>
                    </div>
                    <p className="polaroid-card__detail">{card.detail}</p>
                  </figcaption>
                </motion.figure>
              </div>
            ))}

            <div className="achievements-footer-cta">
              <a
                href="#alumni"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#alumni')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="pill-btn pill-btn--dark"
              >
                <span>Lihat Sebaran Alumni PTN &amp; PTLN</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* (07) JEJAK ALUMNI PTN & PTLN — 3-COLUMN OUTCOME CARDS */}
      <section id="alumni" className="alumni-section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="eyebrow">(07) JEJAK ALUMNI PTN &amp; PTLN</p>
              <h2 className="section-heading">Bukti nyata tiap angkatan.</h2>
            </div>
            <div className="section-header__right">
              <p className="section-lead">
                Sejak meluluskan angkatan perdana pada Juni 2023, alumni SMA Al-Maahira konsisten
                menembus Perguruan Tinggi Negeri dan kampus luar negeri ternama.
              </p>
              <a
                href={buildWhatsAppUrl('putra', 'profil alumni dan program sukses PTN/PTLN SMA Al-Maahira')}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--dark"
              >
                <span>Konsultasi Program SMA</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="alumni-grid">
            {ALUMNI_BATCHES.map((item, idx) => (
              <motion.article
                key={item.id}
                className="alumni-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div>
                  <div className="alumni-card__stat">{item.highlightStat}</div>
                  <h3 className="alumni-card__headline">{item.headline}</h3>
                  <p className="alumni-card__quote">{item.quote}</p>
                </div>

                <div className="alumni-card__foot">
                  <div className="alumni-card__batch">
                    {item.batch} · {item.year}
                  </div>
                  <div className="alumni-card__unis">{item.universities}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
