import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { CountUp } from './CountUp';
import {
  ASIA_ASAL,
  ASIA_TITIK_INDONESIA,
  ASIA_TITIK_LAIN,
  ASIA_TITIK_TUJUAN,
  JAWA_ASAL,
  JAWA_TITIK,
  KAMPUS_LUAR_NEGERI,
  KOTA_KAMPUS,
  PETA_ASIA,
  PETA_JAWA,
} from '../data/petaKampus';

/** Berkas logo di public/kampus/. Kampus tanpa berkas memakai lencana inisial. */
const LOGO: Record<string, string> = {
  'Kyoto University': 'kyoto.png',
  'Tokyo Int’l Univ.': 'tiu.png',
  'Curtin University': 'curtin.png',
  'Monash University': 'monash.png',
  UB: 'ub.png',
  UM: 'um.png',
  'UIN Malang': 'uin.png',
  UNESA: 'unesa.png',
  ITS: 'its.png',
  UNAIR: 'unair.png',
  UNDIP: 'undip.png',
  UGM: 'ugm.png',
};
const logoUrl = (nama: string) => (LOGO[nama] ? `${import.meta.env.BASE_URL}kampus/${LOGO[nama]}` : null);
const INISIAL: Record<string, string> = {
  'Kyoto University': 'KU',
  'Tokyo Int’l Univ.': 'TIU',
  'Curtin University': 'CU',
  'Monash University': 'MU',
  Malaysia: 'MY',
  'UIN Malang': 'UIN',
};
const inisial = (nama: string) => INISIAL[nama] ?? nama.slice(0, 5);

/** Logo yang benar-benar berhasil dimuat (agar SVG tidak menampilkan gambar rusak). */
function useLogoTersedia() {
  const [ada, setAda] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    let hidup = true;
    for (const nama of Object.keys(LOGO)) {
      const img = new Image();
      img.onload = () => hidup && setAda((s) => new Set(s).add(nama));
      img.src = logoUrl(nama)!;
    }
    return () => {
      hidup = false;
    };
  }, []);
  return ada;
}

const parse = (s: string) => (s ? s.split(' ').map((p) => p.split(',').map(Number) as [number, number]) : []);

function arc(x1: number, y1: number, x2: number, y2: number, lengkung = 0.35) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  // lengkung tegak lurus garis, condong ke atas
  const arah = dx >= 0 ? 1 : -1;
  return `M${x1},${y1} Q${mx + dy * lengkung * arah},${my - Math.abs(dx) * lengkung - Math.abs(dy) * 0.08} ${x2},${y2}`;
}

function Logo({ nama, ada, className = '' }: { nama: string; ada: Set<string>; className?: string }) {
  const url = logoUrl(nama);
  return (
    <span className={`v-kampus__logo ${className}`} aria-hidden="true">
      {url && ada.has(nama) ? <img src={url} alt="" loading="lazy" /> : <b>{inisial(nama)}</b>}
    </span>
  );
}

/** Pin bulat berisi logo di dalam SVG. */
function PinLogo({ x, y, r, nama, ada, id }: { x: number; y: number; r: number; nama: string; ada: Set<string>; id: string }) {
  const url = logoUrl(nama);
  return (
    <g className="v-kampus__pinlogo">
      <circle cx={x} cy={y} r={r + 3} className="v-kampus__pinring" />
      <circle cx={x} cy={y} r={r} className="v-kampus__pinbg" />
      {url && ada.has(nama) ? (
        <>
          <clipPath id={id}>
            <circle cx={x} cy={y} r={r - 2} />
          </clipPath>
          <image href={url} x={x - r + 2} y={y - r + 2} width={(r - 2) * 2} height={(r - 2) * 2} clipPath={`url(#${id})`} preserveAspectRatio="xMidYMid meet" />
        </>
      ) : (
        <text x={x} y={y + 3.5} textAnchor="middle" className="v-kampus__pininit">
          {inisial(nama)}
        </text>
      )}
    </g>
  );
}

const LABEL_OFFSET = {
  kiri: { dx: -24, dy: 4, anchor: 'end' },
  kanan: { dx: 24, dy: 4, anchor: 'start' },
  atas: { dx: 0, dy: -26, anchor: 'middle' },
  bawah: { dx: -8, dy: 36, anchor: 'middle' },
} as const;

export function PetaKampus() {
  const ada = useLogoTersedia();
  const asiaId = useMemo(() => parse(ASIA_TITIK_INDONESIA), []);
  const asiaTujuan = useMemo(() => parse(ASIA_TITIK_TUJUAN), []);
  const asiaLain = useMemo(() => parse(ASIA_TITIK_LAIN), []);
  const jawa = useMemo(() => parse(JAWA_TITIK), []);
  const totalDalam = KOTA_KAMPUS.reduce((s, k) => s + k.kampus.length, 0);
  const negara = new Set(KAMPUS_LUAR_NEGERI.map((k) => k.negara)).size;
  const muncul = { once: true, margin: '-80px' } as const;

  return (
    <div className="v-card v-kampus">
      <div className="v-kampus__head">
        <div>
          <h3 className="v-h4">Peta kampus alumni</h3>
          <p className="v-text">Dari Karangploso, Malang menuju kampus negeri unggulan dan universitas luar negeri.</p>
        </div>
        <dl className="v-kampus__stats">
          <div>
            <dt>
              <CountUp to={13} />
            </dt>
            <dd>alumni angkatan 3 di kampus luar negeri</dd>
          </div>
          <div>
            <dt>
              <CountUp to={negara} />
            </dt>
            <dd>negara tujuan</dd>
          </div>
          <div>
            <dt>
              <CountUp to={51} />
              <small>/64</small>
            </dt>
            <dd>lolos SNBP 2026</dd>
          </div>
        </dl>
      </div>

      <div className="v-kampus__body">
        {/* ---------- Asia-Pasifik ---------- */}
        <figure className="v-kampus__asia">
          <svg viewBox={`0 0 ${PETA_ASIA.w} ${PETA_ASIA.h}`} role="img" aria-label="Peta Asia-Pasifik: kampus luar negeri tempat alumni Al-Maahira diterima">
            <g className="v-kampus__dots-lain">
              {asiaLain.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={3.4} />
              ))}
            </g>
            <g className="v-kampus__dots-tujuan">
              {asiaTujuan.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={3.6} />
              ))}
            </g>
            <g className="v-kampus__dots-id">
              {asiaId.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r={3.6} />
              ))}
            </g>
            <g className="v-kampus__arcs">
              {KAMPUS_LUAR_NEGERI.map((k, i) => (
                <motion.path
                  key={k.nama}
                  d={arc(ASIA_ASAL.x, ASIA_ASAL.y, k.x, k.y)}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={muncul}
                  transition={{ duration: 1.6, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
            </g>
            {KAMPUS_LUAR_NEGERI.map((k, i) => {
              const o = LABEL_OFFSET[k.label];
              return (
                <motion.g
                  key={k.nama}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={muncul}
                  transition={{ type: 'spring', stiffness: 240, damping: 16, delay: 1.1 + i * 0.15 }}
                >
                  <PinLogo x={k.x} y={k.y} r={17} nama={k.singkat} ada={ada} id={`kl-${i}`} />
                  <text x={k.x + o.dx} y={k.y + o.dy} textAnchor={o.anchor} className="v-kampus__label">
                    {k.singkat}
                  </text>
                </motion.g>
              );
            })}
            <g className="v-kampus__asal" aria-hidden="true">
              <circle cx={ASIA_ASAL.x} cy={ASIA_ASAL.y} r={10} className="v-peta__pulse" />
              <circle cx={ASIA_ASAL.x} cy={ASIA_ASAL.y} r={7} />
              <text x={ASIA_ASAL.x - 14} y={ASIA_ASAL.y + 26} textAnchor="end">
                Al-Maahira · Malang
              </text>
            </g>
          </svg>
          <figcaption>Luar negeri · {KAMPUS_LUAR_NEGERI.length} tujuan</figcaption>
        </figure>

        <div className="v-kampus__side">
          {/* ---------- Jawa ---------- */}
          <figure className="v-kampus__jawa">
            <svg viewBox={`0 0 ${PETA_JAWA.w} ${PETA_JAWA.h}`} role="img" aria-label="Peta Jawa Tengah dan Jawa Timur: kampus dalam negeri alumni Al-Maahira">
              <g className="v-kampus__dots-id">
                {jawa.map(([x, y], i) => (
                  <circle key={i} cx={x} cy={y} r={3} />
                ))}
              </g>
              <g className="v-kampus__arcs">
                {KOTA_KAMPUS.filter((k) => k.kota !== 'Malang').map((k, i) => (
                  <motion.path
                    key={k.kota}
                    d={arc(JAWA_ASAL.x, JAWA_ASAL.y, k.x, k.y, 0.3)}
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={muncul}
                    transition={{ duration: 1.3, delay: 0.3 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                  />
                ))}
              </g>
              {KOTA_KAMPUS.map((k, ki) => {
                const r = 15;
                const jarak = r * 2 + 4;
                const malang = k.kota === 'Malang';
                // deretan logo di atas titik kota; Malang & Yogyakarta di bawah agar tidak saling tabrak
                const bawah = malang || k.kota === 'Yogyakarta';
                const baseY = bawah ? k.y + 34 : k.y - 34;
                const x0 = k.x - ((k.kampus.length - 1) * jarak) / 2;
                return (
                  <motion.g
                    key={k.kota}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={muncul}
                    transition={{ duration: 0.5, delay: 0.9 + ki * 0.12 }}
                  >
                    {!malang && <circle cx={k.x} cy={k.y} r={5} className="v-kampus__kota" />}
                    {k.kampus.map((c, ci) => (
                      <PinLogo key={c.singkat} x={x0 + ci * jarak} y={baseY} r={r} nama={c.singkat} ada={ada} id={`kd-${ki}-${ci}`} />
                    ))}
                    <text
                      x={malang ? k.x + 14 + ((k.kampus.length - 1) * jarak) / 2 + r : k.x}
                      y={malang ? baseY + 4 : bawah ? baseY + r + 20 : baseY - r - 8}
                      textAnchor={malang ? 'start' : 'middle'}
                      className="v-kampus__label"
                    >
                      {k.kota}
                    </text>
                  </motion.g>
                );
              })}
              <g className="v-kampus__asal" aria-hidden="true">
                <circle cx={JAWA_ASAL.x} cy={JAWA_ASAL.y} r={10} className="v-peta__pulse" />
                <circle cx={JAWA_ASAL.x} cy={JAWA_ASAL.y} r={7} />
              </g>
            </svg>
            <figcaption>Dalam negeri · {totalDalam} kampus</figcaption>
          </figure>

          {/* ---------- daftar ---------- */}
          <div className="v-kampus__list">
            <p className="v-kampus__list-title">Luar negeri</p>
            <ul>
              {KAMPUS_LUAR_NEGERI.map((k) => (
                <li key={k.nama}>
                  <Logo nama={k.singkat} ada={ada} />
                  <span>
                    <strong>{k.nama}</strong>
                    <small>
                      {k.kota === k.negara ? k.negara : `${k.kota}, ${k.negara}`}
                    </small>
                  </span>
                </li>
              ))}
            </ul>
            <p className="v-kampus__list-title">Dalam negeri</p>
            <ul>
              {KOTA_KAMPUS.flatMap((k) =>
                k.kampus.map((c) => (
                  <li key={c.singkat}>
                    <Logo nama={c.singkat} ada={ada} />
                    <span>
                      <strong>{c.singkat}</strong>
                      <small>{k.kota}</small>
                    </span>
                    {c.n !== undefined && (
                      <em title="Lolos SNBP 2026">
                        <CountUp to={c.n} /> santri
                      </em>
                    )}
                  </li>
                )),
              )}
            </ul>
            <p className="v-kampus__note">Jumlah santri = hasil SNBP 2026 (angkatan 4). Kampus lain dari rekap angkatan 2–3.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
