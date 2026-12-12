import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HERO_METRICS } from '../data/almaahiraData';
import { CAMPUS_IMAGES } from '../assets/images';
import { daftarLinkProps } from '../utils/salesContact';
import { useChooserLink } from './ContactChooser';

export function Hero() {
  const chooserLink = useChooserLink();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  return (
    <section id="top" ref={heroRef} className="hero">
      <motion.div className="hero__media" style={{ y: imgY, scale: imgScale }}>
        <img
          src={CAMPUS_IMAGES.heroCampus}
          alt="Kampus Al-Maahira International Islamic Boarding School Malang"
          className="hero__img"
          loading="eager"
          fetchPriority="high"
          decoding="async"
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
          PPDB SMP &amp; SMA · SISTEM INDENT · KUOTA TERBATAS
        </motion.p>

        <motion.h1
          className="hero__title hero__title--conversion"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Hafal Al-Qur’an, fasih dua bahasa, siap tembus kampus terbaik.
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        >
          SMP &amp; SMA Islam Berasrama Akreditasi A di Karangploso, Malang — Putra &amp; Putri
          asrama terpisah. 86,16% alumni Angkatan 3 lolos PTN &amp; PTLN.
        </motion.p>

        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            {...chooserLink('hero', 'kuota dan jadwal tes PPDB')}
            className="pill-btn pill-btn--white"
            id="hero-cta-kuota"
          >
            <span>Cek Kuota &amp; Jadwal Tes</span>
            <ArrowUpRight size={16} />
          </a>
          <a
            {...daftarLinkProps('hero')}
            className="pill-btn pill-btn--outline-dark"
            id="hero-cta-daftar"
          >
            <span>Daftar Online</span>
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        <motion.p
          className="hero__micro"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.44 }}
        >
          Butuh rincian biaya resmi?{' '}
          <a
            {...chooserLink('hero', 'rincian biaya resmi PPDB')}
            className="hero__micro-link"
            id="hero-cta-biaya"
          >
            Minta langsung ke Admin PPDB →
          </a>
        </motion.p>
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
