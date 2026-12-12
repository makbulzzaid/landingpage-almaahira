import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CountText, CountUp } from './CountUp';
import {
  KAMPUS,
  LUAR_NEGERI_PENDAFTAR,
  PETA_UKURAN,
  PROVINSI_PENDAFTAR,
  TITIK_INDONESIA,
  TITIK_SEKITAR,
  TOTAL_PENDAFTAR_TERPETAKAN,
} from '../data/petaSebaran';

/** Provinsi terbesar yang diberi label angka di peta. */
const BERLABEL = 6;
/** Jumlah provinsi (selain Jawa Timur) yang ditarik garis ke kampus. */
const JUMLAH_BUSUR = 14;
/** Provinsi yang ditampilkan di daftar peringkat di bawah peta. */
const PERINGKAT = 8;

/** Posisi label agar tidak saling tumpuk: bawah = di bawah pin, dx = geser horizontal. */
const POSISI_LABEL: Record<string, { bawah?: boolean; dx?: number }> = {
  'Jawa Barat': { bawah: true },
  'Jawa Tengah': { dx: -26 },
  'Jawa Timur': { dx: 30 },
  Bali: { bawah: true, dx: 22 },
};

const parse = (s: string) => s.split(' ').map((p) => p.split(',').map(Number) as [number, number]);

function arc(x1: number, y1: number, x2: number, y2: number) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const d = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1},${y1} Q${mx},${my - d * 0.45} ${x2},${y2}`;
}

const angka = (n: number) => n.toLocaleString('id-ID');
const persen = (n: number) =>
  `${((n / TOTAL_PENDAFTAR_TERPETAKAN) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1, minimumFractionDigits: 1 })}%`;

export function PetaSebaran() {
  const titikIndo = useMemo(() => parse(TITIK_INDONESIA), []);
  const titikLain = useMemo(() => parse(TITIK_SEKITAR), []);
  const [aktif, setAktif] = useState<string | null>(null);

  const maxN = PROVINSI_PENDAFTAR[0]?.n ?? 1;
  const top = PROVINSI_PENDAFTAR.slice(0, PERINGKAT);
  const busur = PROVINSI_PENDAFTAR.filter((p) => p.nama !== 'Jawa Timur').slice(0, JUMLAH_BUSUR);
  const pilihan = PROVINSI_PENDAFTAR.find((p) => p.nama === aktif);

  // Di layar sempit peta bisa digeser; mulai dari posisi kampus (Jawa Timur) di tengah.
  const kanvas = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = kanvas.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    el.scrollLeft = (KAMPUS.x / PETA_UKURAN.w) * el.scrollWidth - el.clientWidth / 2;
  }, []);

  const hover = (nama: string) => ({
    onMouseEnter: () => setAktif(nama),
    onMouseLeave: () => setAktif(null),
    onFocus: () => setAktif(nama),
    onBlur: () => setAktif(null),
  });

  return (
    <div className="v-card v-peta">
      <div className="v-peta__head">
        <div>
          <h3 className="v-h4">Peta asal pendaftar</h3>
          <p className="v-text">
            <CountUp to={TOTAL_PENDAFTAR_TERPETAKAN} /> pendaftar 2020–2029 dari {PROVINSI_PENDAFTAR.length} provinsi
            {LUAR_NEGERI_PENDAFTAR.length > 0 && ` dan ${LUAR_NEGERI_PENDAFTAR.length} negara`}.
          </p>
        </div>
        <p className="v-peta__info" aria-live="polite">
          {pilihan ? (
            <>
              <strong>{pilihan.nama}</strong> · {angka(pilihan.n)} pendaftar · {persen(pilihan.n)}
            </>
          ) : (
            'Sentuh titik untuk melihat jumlah'
          )}
        </p>
      </div>

      <div className="v-peta__canvas" ref={kanvas} data-lenis-prevent-horizontal>
        <svg
          viewBox={`0 0 ${PETA_UKURAN.w} ${PETA_UKURAN.h}`}
          role="img"
          aria-label="Peta titik Indonesia dengan sebaran asal pendaftar Al-Maahira per provinsi"
        >
          <g className="v-peta__dots-lain">
            {titikLain.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={2.1} />
            ))}
          </g>
          <g className="v-peta__dots">
            {titikIndo.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={2.3} />
            ))}
          </g>

          <g className="v-peta__arcs">
            {busur.map((p, i) => (
              <motion.path
                key={p.nama}
                d={arc(p.x, p.y, KAMPUS.x, KAMPUS.y)}
                className={aktif === p.nama ? 'is-active' : ''}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 1.4, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            ))}
          </g>

          <g className="v-peta__pins">
            {PROVINSI_PENDAFTAR.map((p, i) => {
              const r = 6 + Math.sqrt(p.n / maxN) * 20;
              const on = aktif === p.nama;
              const label = i < BERLABEL;
              const { bawah = false, dx = 0 } = POSISI_LABEL[p.nama] ?? {};
              const lebar = angka(p.n).length * 9 + 22;
              const lx = p.x + dx;
              const ly = bawah ? p.y + r + 6 : p.y - r - 30;
              return (
                <motion.g
                  key={p.nama}
                  className={`v-peta__pin ${on ? 'is-active' : ''}`}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.4 + i * 0.03 }}
                  onClick={() => setAktif(on ? null : p.nama)}
                  tabIndex={0}
                  role="button"
                  aria-label={`${p.nama}: ${p.n} pendaftar, ${persen(p.n)}`}
                  {...hover(p.nama)}
                >
                  <circle cx={p.x} cy={p.y} r={r + 8} className="v-peta__hit" />
                  <circle cx={p.x} cy={p.y} r={r} className="v-peta__halo" />
                  <circle cx={p.x} cy={p.y} r={Math.max(3, r * 0.42)} className="v-peta__core" />
                  {label && (
                    <g className="v-peta__label">
                      <rect x={lx - lebar / 2} y={ly} width={lebar} height={24} rx={12} />
                      <text x={lx} y={ly + 16.5} textAnchor="middle">
                        <CountUp to={p.n} svg delay={0.6 + i * 0.1} />
                      </text>
                    </g>
                  )}
                </motion.g>
              );
            })}
          </g>

          <g className="v-peta__kampus" aria-hidden="true">
            <circle cx={KAMPUS.x} cy={KAMPUS.y} r={9} className="v-peta__pulse" />
            <circle cx={KAMPUS.x} cy={KAMPUS.y} r={6} />
            <text x={KAMPUS.x - 6} y={KAMPUS.y + 32} textAnchor="middle">
              Kampus Malang
            </text>
          </g>
        </svg>
      </div>

      <div className="v-peta__foot">
        <ol className="v-peta__rank">
          {top.map((p, i) => (
            <li key={p.nama} className={aktif === p.nama ? 'is-active' : ''} {...hover(p.nama)}>
              <span className="v-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="v-peta__rank-name">{p.nama}</span>
              <span className="v-peta__bar">
                <motion.span
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(p.n / maxN) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              <span className="v-peta__rank-n">
                <CountUp to={p.n} />
              </span>
              <span className="v-peta__rank-pct">
                <CountText text={persen(p.n)} />
              </span>
            </li>
          ))}
        </ol>
        {LUAR_NEGERI_PENDAFTAR.length > 0 && (
          <div className="v-peta__abroad">
            <span className="v-peta__abroad-label">Luar negeri</span>
            {LUAR_NEGERI_PENDAFTAR.map((l) => (
              <span key={l.nama} className="v-chip">
                {l.nama} · {l.n}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
