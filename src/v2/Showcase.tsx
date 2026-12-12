import { ArrowUpRight, MapPin, Navigation, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS_POLAROIDS,
  ALUMNI_BATCHES,
  ALUMNI_UNIVERSITIES,
  FACILITIES,
  OVERSEAS_PROGRAMS,
  SCHOOL_CONTACTS,
  STUDENT_COMPOSITION,
  STUDENT_DISTRIBUTION,
} from '../data/almaahiraData';
import { Reveal, SectionHead, Words } from './ui';
import { PetaSebaran } from './PetaSebaran';
import { PetaKampus } from './PetaKampus';
import { OrbitKampus } from './OrbitKampus';
import { CountText, CountUp } from './CountUp';

export function Overseas() {
  return (
    <section id="overseas" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Outing & Overseas Program"
          title="Belajar langsung dari dunia nyata."
          lead="Dari Yiwu sampai Madinah, dari kampus ITS sampai FK UNDIP — pengalaman yang membentuk wawasan global santri."
        />
        <div className="v-overseas">
          {OVERSEAS_PROGRAMS.map((o, i) => (
            <Reveal as="article" key={o.id} delay={i * 0.07} className="v-card v-overseas__item">
              <div className="v-overseas__img">
                <img src={o.image} alt={o.title} loading="lazy" />
                <span className="v-overseas__date">{o.dateLabel}</span>
              </div>
              <div className="v-overseas__body">
                <p className="v-overseas__loc">
                  <MapPin size={14} /> {o.location}
                </p>
                <h3 className="v-h4">{o.title}</h3>
                <p className="v-text">{o.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="v-note">
          Biaya kegiatan outing, studi banding, dan overseas bersifat tambahan dan dibayarkan saat kegiatan berlangsung.
        </Reveal>
      </div>
    </section>
  );
}

function AchCard({ a, hidden }: { a: (typeof ACHIEVEMENTS_POLAROIDS)[number]; hidden: boolean }) {
  return (
    <article className="v-ach" aria-hidden={hidden}>
      <div className="v-ach__top">
        <span className="v-ach__icon">
          <Trophy size={16} />
        </span>
        <span className="v-ach__year">{a.year}</span>
      </div>
      <p className="v-ach__metric">
        <CountText text={a.metric} />
      </p>
      <h3 className="v-ach__title">{a.caption}</h3>
      <p className="v-ach__detail">{a.detail}</p>
    </article>
  );
}

export function Achievements() {
  // dua baris berjalan berlawanan arah (seperti testimoni Payflux); tiap baris diulang 4× agar mulus
  const tengah = Math.ceil(ACHIEVEMENTS_POLAROIDS.length / 2);
  const baris = [ACHIEVEMENTS_POLAROIDS.slice(0, tengah), ACHIEVEMENTS_POLAROIDS.slice(tengah)];
  return (
    <section id="prestasi" className="v-section v-section--dark">
      <div className="v-container">
        <SectionHead
          tone="light"
          eyebrow="Prestasi Akademik & Non-Akademik"
          title={
            <>
              <Words text="Dari olimpiade nasional hingga panggung" delay={0.08} />{' '}
              <span className="v-mark v-mark--gold">
                <Words text="57 negara." delay={0.08 + 5 * 0.045} />
              </span>
            </>
          }
          lead="Rekam jejak prestasi santri yang terverifikasi dari publikasi resmi Al-Maahira."
        />
      </div>
      <Reveal className="v-marquee-rows" y={60}>
        {baris.map((row, r) => (
          <div key={r} className={`v-marquee ${r === 1 ? 'v-marquee--rev' : ''}`} aria-label={r === 0 ? 'Daftar prestasi' : undefined}>
            <div className="v-marquee__track">
              {[0, 1, 2, 3].flatMap((k) => row.map((a) => <AchCard key={`${a.id}-${k}`} a={a} hidden={k > 0} />))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
export function Alumni() {
  const unis = [...ALUMNI_UNIVERSITIES, ...ALUMNI_UNIVERSITIES];
  return (
    <section id="alumni" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Profile Alumni"
          title="Lulusan yang diterima di kampus impian."
          lead="Rekap kelulusan SMA Al-Maahira ke PTN dan perguruan tinggi luar negeri sejak angkatan perdana 2023."
        />
        <div className="v-alumni">
          {ALUMNI_BATCHES.map((b, i) => (
            <Reveal as="article" key={b.id} delay={i * 0.07} className={`v-card v-alumni__item ${i === 1 ? 'is-featured' : ''}`}>
              <div className="v-alumni__head">
                <span className="v-chip">{b.batch}</span>
                <span className="v-alumni__year">{b.year}</span>
              </div>
              <p className="v-alumni__stat"><CountText text={b.highlightStat} /></p>
              <h3 className="v-h4">{b.headline}</h3>
              <p className="v-text">{b.quote}</p>
              <p className="v-alumni__unis">{b.universities}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="v-orbit-wrap" y={60}>
          <OrbitKampus />
        </Reveal>
        <Reveal className="v-kampus-wrap">
          <PetaKampus />
        </Reveal>
      </div>
      <div className="v-logos" aria-label="Kampus tujuan alumni">
        <div className="v-logos__track">
          {unis.map((u, i) => (
            <span key={`${u}-${i}`} aria-hidden={i >= ALUMNI_UNIVERSITIES.length}>
              {u}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Distribution() {
  const total = STUDENT_COMPOSITION.reduce((s, r) => s + r.total, 0);
  const putra = STUDENT_COMPOSITION.reduce((s, r) => s + r.putra, 0);
  const putri = STUDENT_COMPOSITION.reduce((s, r) => s + r.putri, 0);
  return (
    <section id="sebaran" className="v-section v-section--tint">
      <div className="v-container">
        <SectionHead
          eyebrow="Sebaran Santri"
          title="Satu asrama, keluarga dari seluruh Nusantara."
          lead="Calon santri datang dari Aceh hingga Papua, bahkan mancanegara. Komposisi santri aktif mengacu Dapodik Kemendikdasmen 2026/2027 gasal."
        />
        <Reveal className="v-peta-wrap">
          <PetaSebaran />
        </Reveal>
        <div className="v-dist">
          <Reveal className="v-card v-dist__total">
            <span className="v-dist__big"><CountUp to={total} /></span>
            <span className="v-text"><CountText text="santri aktif · 52 rombel" /></span>
            <div className="v-dist__bar" role="img" aria-label={`Putra ${putra}, Putri ${putri}`}>
              <span style={{ width: `${(putra / total) * 100}%` }} className="is-putra" />
              <span style={{ width: `${(putri / total) * 100}%` }} className="is-putri" />
            </div>
            <div className="v-dist__legend">
              <span>
                <i className="is-putra" /> Putra <CountUp to={putra} />
              </span>
              <span>
                <i className="is-putri" /> Putri <CountUp to={putri} />
              </span>
            </div>
          </Reveal>
          {STUDENT_COMPOSITION.map((r, i) => (
            <Reveal key={r.unit} delay={0.06 * (i + 1)} className="v-card v-dist__unit">
              <span className="v-chip">{r.unit} Al-Maahira</span>
              <span className="v-dist__num"><CountUp to={r.total} /></span>
              <dl>
                <div>
                  <dt>Putra</dt>
                  <dd><CountUp to={r.putra} /></dd>
                </div>
                <div>
                  <dt>Putri</dt>
                  <dd><CountUp to={r.putri} /></dd>
                </div>
                <div>
                  <dt>Rombel</dt>
                  <dd><CountUp to={r.rombel} /></dd>
                </div>
              </dl>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="v-card v-dist__regions">
            <h3 className="v-h5">Asal daerah santri</h3>
            <p className="v-text">Terbanyak dari Jawa Timur dan Kalimantan, serta berbagai wilayah lain hingga mancanegara.</p>
            <div className="v-dist__chips">
              {STUDENT_DISTRIBUTION.map((d) => (
                <span key={d} className="v-chip">
                  <MapPin size={12} /> {d}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Facilities() {
  const mapsQuery = encodeURIComponent('Al-Maahira IIBS Malang Karangploso');
  return (
    <section id="fasilitas" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Fasilitas"
          title="Kampus nyaman yang dirancang untuk fokus belajar."
          lead="Lahan total 22.515 m² dengan gedung akademik, tiga gedung asrama berlift, 11 laboratorium, dan layanan medis."
        />
        <div className="v-facilities">
          {FACILITIES.map((f, i) => (
            <Reveal as="article" key={f.id} delay={i * 0.06} className={`v-card v-fac v-fac--${i + 1}`}>
              <img src={f.image} alt={f.name} loading="lazy" />
              <div className="v-fac__overlay">
                <span className="v-chip v-chip--glass"><CountText text={f.stat} /></span>
                <h3 className="v-h4">{f.name}</h3>
                <p>{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div id="lokasi" className="v-location">
          <Reveal className="v-card v-location__info">
            <span className="v-chip">
              <Navigation size={12} /> {SCHOOL_CONTACTS.accessNote}
            </span>
            <h3 className="v-h4">Lokasi kampus</h3>
            <p className="v-text">{SCHOOL_CONTACTS.address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="v-btn v-btn--ghost v-btn--sm"
              id="campus-maps-link"
            >
              Buka di Google Maps <ArrowUpRight size={14} />
            </a>
          </Reveal>
          <Reveal delay={0.08} className="v-card v-location__map">
            <iframe
              title="Peta lokasi Al-Maahira IIBS Malang"
              src={`https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
