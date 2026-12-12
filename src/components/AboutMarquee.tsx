import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import {
  ABOUT_STATEMENT,
  MARQUEE_IMAGES,
  STUDENT_DISTRIBUTION,
} from '../data/almaahiraData';

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrubbedWord({ word, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span className="about-word" style={{ opacity }}>
      {word}
    </motion.span>
  );
}

export function AboutMarquee() {
  const statementRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.88', 'end 0.42'],
  });

  const words = ABOUT_STATEMENT.split(' ');
  const duplicatedMarquee = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES];

  return (
    <section className="about-section" aria-label="Tentang Al-Maahira">
      <div className="container">
        <p className="eyebrow">(TENTANG AL-MAAHIRA)</p>

        <p ref={statementRef} className="about-statement">
          {words.map((word, index) => {
            const start = index / words.length;
            const end = start + 1 / words.length;
            return (
              <ScrubbedWord
                key={`${word}-${index}`}
                word={word}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
        </p>

        <div className="about-regions" aria-label="Sebaran Wilayah Asal Santri">
          <span className="eyebrow" style={{ marginRight: 6 }}>
            Sebaran Santri:
          </span>
          {STUDENT_DISTRIBUTION.map((region) => (
            <span key={region} className="region-pill">
              {region}
            </span>
          ))}
        </div>
      </div>

      <div className="marquee-wrapper" aria-label="Galeri Kehidupan Kampus Al-Maahira">
        <div className="marquee-track">
          {duplicatedMarquee.map((item, idx) => (
            <figure key={`${item.src}-${idx}`} className="marquee-card">
              <div className="marquee-card__img-wrap">
                <img
                  src={item.src}
                  alt={item.caption}
                  className="marquee-card__img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="marquee-card__caption">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
