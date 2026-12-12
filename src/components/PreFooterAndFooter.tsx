import { motion } from 'framer-motion';
import { ArrowUpRight, QrCode, Share2 } from 'lucide-react';
import { SCHOOL_CONTACTS } from '../data/almaahiraData';
import { CAMPUS_IMAGES } from '../assets/images';
import { getSalesOverride, waLinkProps } from '../utils/salesContact';
import { track } from '../utils/analytics';
import { useChooserLink } from './ContactChooser';
import { buildShareWhatsAppUrl, useSalesToolkit } from './SalesToolkit';

export function PreFooterAndFooter() {
  const chooserLink = useChooserLink();
  const { openToolkit } = useSalesToolkit();
  const sales = getSalesOverride();
  const currentUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : 'https://makbulzzaid.github.io/landingpage-almaahira/';

  return (
    <>
      {/* PRE-FOOTER FULL-BLEED CTA BANNER */}
      <section className="prefooter" aria-label="Konsultasi PPDB Al-Maahira">
        <img
          src={CAMPUS_IMAGES.prefooterCampus}
          alt="Suasana senja di halaman kampus Al-Maahira IIBS Malang"
          className="prefooter__img"
          loading="lazy"
          decoding="async"
        />
        <div className="prefooter__scrim" />

        <div className="prefooter__inner">
          <p className="eyebrow eyebrow--hero">
            TA 2026/2027 &amp; 2027/2028 · SISTEM INDENT / ROLLING
          </p>
          <motion.h2
            className="prefooter__title"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            Mari kenali Al-Maahira lebih dekat.
          </motion.h2>
          <p className="prefooter__sub">
            {sales.name
              ? `Terhubung langsung dengan ${sales.name} untuk informasi jadwal tes, kuota asrama Putra/Putri, serta rincian biaya pendidikan resmi.`
              : 'Hubungi Admin PPDB Putra atau Putri untuk informasi jadwal tes offline/online, ketersediaan kuota asrama, serta rincian biaya pendidikan resmi.'}
          </p>

          <div className="prefooter__ctas">
            <a
              {...waLinkProps('putra', 'prefooter')}
              className="pill-btn pill-btn--white"
              id="prefooter-wa-putra"
            >
              <span>
                {sales.name ? `Chat ${sales.name} (Putra)` : `Admin PPDB Putra · ${SCHOOL_CONTACTS.putra.display}`}
              </span>
              <ArrowUpRight size={16} />
            </a>
            <a
              {...waLinkProps('putri', 'prefooter')}
              className="pill-btn pill-btn--outline-dark"
              id="prefooter-wa-putri"
            >
              <span>
                {sales.name ? `Chat ${sales.name} (Putri)` : `Admin PPDB Putri · ${SCHOOL_CONTACTS.putri.display}`}
              </span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* EDITORIAL FOOTER (#0A0A0A + GIANT WORDMARK) */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="nav-brand">
                <span className="nav-brand__dot" />
                <span>Al-Maahira IIBS</span>
              </div>
              <p className="footer__blurb">
                International Islamic Boarding School di bawah naungan Yayasan Pendidikan Tazkiyatun
                Nafsi Malang. SMP &amp; SMA Akreditasi A, asrama terpisah Putra &amp; Putri.
              </p>
              <div className="footer__actions">
                <a
                  {...chooserLink('footer')}
                  className="pill-btn pill-btn--white pill-btn--sm"
                >
                  <span>Konsultasi WhatsApp</span>
                  <ArrowUpRight size={14} />
                </a>
                <a
                  href={buildShareWhatsAppUrl(currentUrl, sales.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--outline-dark pill-btn--sm"
                  onClick={() => track('share_wa', { source: 'footer' })}
                  id="footer-share-wa"
                >
                  <Share2 size={14} />
                  <span>Bagikan ke WA</span>
                </a>
                <button
                  type="button"
                  className="pill-btn pill-btn--outline-dark pill-btn--sm"
                  onClick={() => openToolkit('qr')}
                  id="footer-open-toolkit"
                >
                  <QrCode size={14} />
                  <span>Toolkit Sales (QR)</span>
                </button>
              </div>
            </div>

            <div>
              <h3 className="footer__col-title">Lokasi Kampus</h3>
              <ul className="footer__list">
                <li>{SCHOOL_CONTACTS.address}</li>
                <li style={{ color: 'var(--ink-muted-dark)' }}>{SCHOOL_CONTACTS.accessNote}</li>
                <li>
                  <a href={`mailto:${SCHOOL_CONTACTS.email}`}>{SCHOOL_CONTACTS.email}</a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer__col-title">Kontak Resmi PPDB</h3>
              <ul className="footer__list">
                <li>
                  <a {...waLinkProps('putra', 'footer')}>
                    PPDB Putra: {SCHOOL_CONTACTS.putra.display}
                  </a>
                </li>
                <li>
                  <a {...waLinkProps('putri', 'footer')}>
                    PPDB Putri: {SCHOOL_CONTACTS.putri.display}
                  </a>
                </li>
                <li>
                  <a {...waLinkProps('mahadaly', 'footer')}>
                    Ma&apos;had Aly: {SCHOOL_CONTACTS.mahadaly.display}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="footer__col-title">Jelajahi</h3>
              <ul className="footer__list">
                <li><a href="#kurikulum">Kurikulum</a></li>
                <li><a href="#asrama">Asrama &amp; Ekskul</a></li>
                <li><a href="#fasilitas">Fasilitas</a></li>
                <li><a href="#jenjang">Jenjang SMP/SMA</a></li>
                <li><a href="#overseas">Overseas</a></li>
                <li><a href="#prestasi">Prestasi &amp; Alumni</a></li>
              </ul>
            </div>

            <div>
              <h3 className="footer__col-title">Kanal Resmi</h3>
              <ul className="footer__list">
                {SCHOOL_CONTACTS.socials.map((soc) => (
                  <li key={soc.label}>
                    <a href={soc.url} target="_blank" rel="noopener noreferrer">
                      {soc.label} ({soc.handle})
                    </a>
                  </li>
                ))}
                <li>
                  <a href={SCHOOL_CONTACTS.website} target="_blank" rel="noopener noreferrer">
                    al-maahiraiibs.sch.id
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__wordmark-wrap" aria-hidden="true">
            <div className="footer__wordmark">Al-Maahira</div>
          </div>

          <div className="footer__bottom">
            <span>© 2026 Al-Maahira IIBS Malang · Yayasan Pendidikan Tazkiyatun Nafsi</span>
            <span>Brosur Digital Interaktif · Data Terverifikasi Dapodik &amp; Publikasi Resmi</span>
          </div>
        </div>
      </footer>
    </>
  );
}
