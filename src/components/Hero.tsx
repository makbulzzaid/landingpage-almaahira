import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HERO_METRICS } from '../data/almaahiraData';
import { CAMPUS_IMAGES } from '../assets/images';
import { buildWhatsAppUrl } from '../utils/salesContact';

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  const scrollToCurriculum = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#kurikulum')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" ref={heroRef} className="hero">
      <motion.div className="hero__media" style={{ y: imgY, scale: imgScale }}>
        <img
          src={CAMPUS_IMAGES.heroCampus}
          alt="Kampus Al-Maahira International Islamic Boarding School Malang"
          className="hero__img"
        />
        <div className="hero__scrim" />
      </motion.div>

      <motion.div className="hero__content container" style={{ opacity: contentOpacity }}>
        <motion.p
          className="eyebrow eyebrow--hero"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          AL-MAAHIRA IIBS · KARANGPLOSO, MALANG
        </motion.p>

        <motion.h1
          className="hero__title"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Friendly education,
          <br />
          global horizon.
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          SMP &amp; SMA Islam Berasrama Terakreditasi A — Putra &amp; Putri asrama terpisah,
          memadukan Al-Qur’an &amp; As-Sunnah, prestasi akademik unggul, dan bahasa internasional.
        </motion.p>

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            href={buildWhatsAppUrl('putri')}
            target="_blank"
            rel="noopener noreferrer"
            className="pill-btn pill-btn--white"
            id="hero-cta-konsultasi"
          >
            <span>Konsultasi PPDB</span>
            <ArrowUpRight size={16} />
          </a>
          <a
            href="#kurikulum"
            onClick={scrollToCurriculum}
            className="pill-btn pill-btn--outline-dark"
            id="hero-cta-kurikulum"
          >
            <span>Jelajahi 4 Pilar Kurikulum</span>
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__metrics"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero__metrics-grid">
          {HERO_METRICS.map((item) => (
            <div key={item.label}>
              <div className="hero__metric-val">{item.value}</div>
              <div className="hero__metric-label">{item.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
