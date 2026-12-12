import { motion } from 'framer-motion';
import { LOGO_KAMPUS, logoKampusUrl } from './kampusLogo';
import { SPRING, Words } from './ui';

const NAMA = Object.keys(LOGO_KAMPUS);
// cincin dalam: kampus luar negeri + beberapa PTN; cincin luar: sisanya
const DALAM = NAMA.slice(0, 5);
const LUAR = NAMA.slice(5);

function Cincin({ nama, kelas, mulai }: { nama: string[]; kelas: string; mulai: number }) {
  return (
    <div className={`v-orbit__ring ${kelas}`}>
      {nama.map((n, i) => {
        const sudut = (360 / nama.length) * i + mulai;
        return (
          <span key={n} className="v-orbit__slot" style={{ transform: `rotate(${sudut}deg) translateX(var(--r)) rotate(${-sudut}deg)` }}>
            <motion.span
              className="v-orbit__logo"
              initial={{ opacity: 0, scale: 0.3, filter: 'blur(8px)' }}
              whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ ...SPRING, delay: 0.3 + i * 0.08 }}
              title={n}
            >
              <img src={logoKampusUrl(n)!} alt={n} loading="lazy" />
            </motion.span>
          </span>
        );
      })}
    </div>
  );
}

/** Orbit logo kampus tujuan alumni yang berputar pelan (gaya bagian "Integration" Payflux). */
export function OrbitKampus() {
  return (
    <div className="v-orbit" aria-label="Logo kampus tempat alumni Al-Maahira diterima">
      <svg className="v-orbit__lines" viewBox="0 0 600 600" aria-hidden="true">
        {[170, 270].map((r, i) => (
          <motion.circle
            key={r}
            cx="300"
            cy="300"
            r={r}
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.8, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </svg>
      <Cincin nama={DALAM} kelas="v-orbit__ring--dalam" mulai={-90} />
      <Cincin nama={LUAR} kelas="v-orbit__ring--luar" mulai={-60} />
      <div className="v-orbit__center">
        <p className="v-orbit__eyebrow">Kampus tujuan alumni</p>
        <h3 className="v-orbit__title">
          <Words text="Dari Karangploso ke kampus impian." />
        </h3>
        <p className="v-orbit__sub">PTN unggulan dalam negeri hingga Jepang, Malaysia &amp; Australia.</p>
      </div>
    </div>
  );
}
