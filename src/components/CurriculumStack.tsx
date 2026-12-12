import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { CURRICULUM_PILLARS } from '../data/almaahiraData';

export function CurriculumStack() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  };

  const targetMap: Record<string, string> = {
    nasional: '#jenjang',
    tahfidz: '#asrama',
    bahasa: '#overseas',
    diniyah: '#asrama',
    lifeskills: '#asrama',
  };

  return (
    <section id="kurikulum" className="curriculum-section">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">(01) KURIKULUM &amp; PILAR PENDIDIKAN</p>
            <h2 className="section-heading">Lima fondasi tumbuh utuh.</h2>
          </div>
          <div className="section-header__right">
            <p className="section-lead">
              Perpaduan empat pilar kurikulum resmi Al-Maahira dan program kemandirian life skills —
              dirancang tanpa afiliasi ormas tertentu, berlandaskan Al-Qur’an dan As-Sunnah.
            </p>
            <a
              href="#jenjang"
              onClick={(e) => handleScrollTo(e, '#jenjang')}
              className="pill-btn pill-btn--dark"
            >
              <span>Bandingkan SMP &amp; SMA</span>
            </a>
          </div>
        </div>

        <div className="stack-deck">
          {CURRICULUM_PILLARS.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              className="stack-card"
              style={{
                top: `${88 + idx * 18}px`,
                zIndex: idx + 1,
              }}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="stack-card__left">
                <div>
                  <div className="stack-card__meta">
                    <span className="stack-card__index">{pillar.index}</span>
                    {pillar.badges.map((badge) => (
                      <span key={badge} className="badge-pill">
                        {badge}
                      </span>
                    ))}
                  </div>

                  <h3 className="stack-card__title" style={{ marginTop: 18 }}>
                    {pillar.title}
                  </h3>
                  <p className="stack-card__desc" style={{ marginTop: 14 }}>
                    {pillar.description}
                  </p>
                </div>

                <ul className="stack-card__list">
                  {pillar.highlights.map((item) => (
                    <li key={item}>
                      <Check size={15} style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={targetMap[pillar.id] || '#asrama'}
                  onClick={(e) => handleScrollTo(e, targetMap[pillar.id] || '#asrama')}
                  className="stack-card__link"
                >
                  <span>{pillar.ctaLabel}</span>
                  <ArrowRight size={16} />
                </a>
              </div>

              <div className="stack-card__media">
                <img
                  src={pillar.image}
                  alt={pillar.imageAlt}
                  className="stack-card__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
