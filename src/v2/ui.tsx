import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + rise saat masuk viewport (sekali). */
export function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'article';
}) {
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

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
    <Reveal className={`v-head v-head--${align} ${tone === 'light' ? 'v-head--light' : ''}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="v-h2">{title}</h2>
      {lead && <p className="v-lead">{lead}</p>}
    </Reveal>
  );
}
