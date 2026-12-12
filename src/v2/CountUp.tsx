import { useEffect, useRef, type ReactNode } from 'react';
import { animate, useInView } from 'framer-motion';

const format = (v: number, decimals: number, group = true) =>
  v.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: group,
  });

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type CountProps = {
  to: number;
  /** Nilai awal; default 0. Untuk tahun (mis. 2019) dimulai dekat nilainya agar tidak aneh. */
  from?: number;
  decimals?: number;
  duration?: number;
  delay?: number;
  /** true → dirender sebagai <tspan> agar bisa dipakai di dalam <text> SVG. */
  svg?: boolean;
  onDone?: () => void;
  /** false → tanpa titik ribuan (untuk tahun). */
  group?: boolean;
};

/** Angka yang berhitung naik saat pertama kali terlihat (format Indonesia: titik ribuan, koma desimal). */
export function CountUp({ to, from = 0, decimals = 0, duration = 1.8, delay = 0, svg = false, onDone, group = true }: CountProps) {
  const ref = useRef<HTMLSpanElement & SVGTSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduced()) {
      el.textContent = format(to, decimals, group);
      doneRef.current?.();
      return;
    }
    const controls = animate(from, to, {
      duration,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v, decimals, group);
      },
      onComplete: () => doneRef.current?.(),
    });
    return () => controls.stop();
  }, [inView, to, from, decimals, duration, delay, group]);

  const akhir = format(to, decimals, group);
  if (svg) {
    return (
      <tspan ref={ref} aria-label={akhir}>
        {format(from, decimals, group)}
      </tspan>
    );
  }
  return (
    <span
      ref={ref}
      className="v-count"
      aria-label={akhir}
      style={decimals ? { minWidth: `calc(${akhir.replace(/\D/g, '').length}ch + 0.28em)` } : undefined}
    >
      {format(from, decimals, group)}
    </span>
  );
}

/** Angka dalam teks Indonesia: 1.626 · 86,16 · 115 · 2019 (bukan nomor urut seperti "01"). */
const POLA = /\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/g;

/**
 * Teks biasa yang setiap angkanya ikut berhitung, mis. "86,16%" atau "Top 10 nasional".
 * Teks tanpa angka dikembalikan apa adanya.
 */
export function CountText({ text, delay = 0, duration }: { text: string; delay?: number; duration?: number }) {
  const bagian: ReactNode[] = [];
  let akhir = 0;
  for (const m of text.matchAll(POLA)) {
    const s = m[0];
    const i = m.index ?? 0;
    if (/^0\d/.test(s)) continue;
    if (i > akhir) bagian.push(text.slice(akhir, i));
    const decimals = s.includes(',') ? s.split(',')[1].length : 0;
    const to = Number(s.replace(/\./g, '').replace(',', '.'));
    const tahun = decimals === 0 && !s.includes('.') && to >= 1900 && to <= 2100;
    bagian.push(
      <CountUp key={i} to={to} decimals={decimals} from={tahun ? to - 25 : 0} group={!tahun} delay={delay} duration={duration} />,
    );
    akhir = i + s.length;
  }
  if (bagian.length === 0) return <>{text}</>;
  if (akhir < text.length) bagian.push(text.slice(akhir));
  return <>{bagian}</>;
}
