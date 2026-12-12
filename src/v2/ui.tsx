import type { ReactNode } from 'react';
import { motion, type Transition } from 'framer-motion';

/** Pegas tanpa pantulan seperti animasi "appear" Framer/Payflux (bounce 0, durasi ~1 detik). */
export const SPRING: Transition = { type: 'spring', bounce: 0, duration: 1 };
const VIEW = { once: true, margin: '-60px' } as const;

/**
 * Muncul saat masuk layar: naik dari bawah + blur → tajam (gaya Payflux).
 * `y` jarak naik, `scale` skala awal, `blur` blur awal (px).
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
  y = 48,
  scale = 1,
  blur = 8,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'article';
  y?: number;
  scale?: number;
  blur?: number;
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, scale, filter: `blur(${blur}px)` }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={VIEW}
      transition={{ ...SPRING, delay }}
    >
      {children}
    </Comp>
  );
}

/**
 * Teks yang muncul kata demi kata (naik + blur → tajam).
 * `mode="load"` langsung jalan saat halaman dibuka (hero); `view` saat terlihat.
 * Mengembalikan jumlah kata lewat `Words.count` agar teks berikutnya bisa melanjutkan jeda.
 */
export function Words({
  text,
  delay = 0,
  stagger = 0.045,
  mode = 'view',
}: {
  text: string;
  delay?: number;
  stagger?: number;
  mode?: 'view' | 'load';
}) {
  const kata = text.split(' ');
  const target = { opacity: 1, y: '0%', filter: 'blur(0px)' };
  return (
    <>
      {kata.map((w, i) => (
        <span key={i} className="v-word">
          <motion.span
            className="v-word__in"
            initial={{ opacity: 0, y: '45%', filter: 'blur(10px)' }}
            {...(mode === 'load' ? { animate: target } : { whileInView: target, viewport: VIEW })}
            transition={{ ...SPRING, duration: 0.9, delay: delay + i * stagger }}
          >
            {w}
          </motion.span>
          {i < kata.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}
Words.count = (text: string) => text.split(' ').length;

export function Eyebrow({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'light' }) {
  return (
    <p className={`v-eyebrow ${tone === 'light' ? 'v-eyebrow--light' : ''}`}>
      <span className="v-eyebrow__dot" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = 'center',
  tone = 'default',
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'center' | 'left';
  tone?: 'default' | 'light';
}) {
  return (
    <div className={`v-head v-head--${align} ${tone === 'light' ? 'v-head--light' : ''}`}>
      <Reveal y={20} blur={6}>
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      </Reveal>
      <h2 className="v-h2">{typeof title === 'string' ? <Words text={title} delay={0.08} /> : title}</h2>
      {lead && (
        <Reveal delay={0.25} y={24}>
          <p className="v-lead">{lead}</p>
        </Reveal>
      )}
    </div>
  );
}
