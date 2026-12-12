import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, Mail, MessageCircle, Minus, Plus, QrCode, Share2 } from 'lucide-react';
import {
  FAQ_ITEMS,
  FEE_EXTRA,
  FEE_INCLUDED,
  PROGRAM_TIERS,
  REGISTRATION_STEPS,
  SCHOOL_CONTACTS,
} from '../data/almaahiraData';
import { useChooserLink } from '../components/ContactChooser';
import { useSalesToolkit, buildShareWhatsAppUrl } from '../components/SalesToolkit';
import { daftarLinkProps, getSalesOverride, waLinkProps, type Channel } from '../utils/salesContact';
import { track } from '../utils/analytics';
import { Brand, NAV_LINKS } from './Top';
import { Eyebrow, Reveal, SectionHead, Words } from './ui';
import { CountText } from './CountUp';

const YEAR = new Date().getFullYear();

export function Pricing() {
  const [gender, setGender] = useState<'putra' | 'putri'>('putri');
  return (
    <section id="biaya" className="v-section v-section--tint">
      <div className="v-container">
        <SectionHead
          eyebrow="Promo & Biaya"
          title="Pilih jenjang, dapatkan rincian biaya resmi."
          lead="Rincian biaya masuk, SPP, dan promo yang sedang berlaku disampaikan langsung oleh Admin PPDB agar sesuai tahun ajaran dan gelombang aktif."
        />
        <Reveal className="v-toggle">
          <div role="tablist" aria-label="Pilih asrama">
            {(['putri', 'putra'] as const).map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={gender === g}
                className={gender === g ? 'is-active' : ''}
                onClick={() => setGender(g)}
                id={`biaya-tab-${g}`}
              >
                {gender === g && <motion.span layoutId="biaya-pill" className="v-toggle__pill" />}
                <span>Santri {g === 'putra' ? 'Putra' : 'Putri'}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="v-pricing">
          {PROGRAM_TIERS.map((t, i) => {
            const channel: Channel = t.ctaChannel === 'mahadaly' ? 'mahadaly' : gender;
            return (
              <Reveal
                as="article"
                key={t.id}
                delay={i * 0.07}
                className={`v-card v-price ${t.featured ? 'v-price--featured' : ''}`}
              >
                <div className="v-price__head">
                  <h3 className="v-h4">{t.name}</h3>
                  {t.badge && <span className="v-tag v-tag--gold">{t.badge}</span>}
                </div>
                <p className="v-text">{t.summary}</p>
                <p className="v-price__metric">
                  <CountText text={t.metric} />
                  <span>{t.metricUnit}</span>
                </p>
                <a
                  {...waLinkProps(channel, `biaya_${t.id}`, `rincian biaya dan promo ${t.name}`)}
                  className={`v-btn v-btn--block ${t.featured ? 'v-btn--gold' : 'v-btn--dark'}`}
                  id={`biaya-cta-${t.id}`}
                >
                  {t.ctaLabel} <ArrowUpRight size={16} />
                </a>
                <ul className="v-checks">
                  {t.features.map((f) => (
                    <li key={f}>
                      <Check size={14} /> {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <div className="v-fees">
          <Reveal className="v-card v-fees__col">
            <h3 className="v-h5">Sudah termasuk layanan</h3>
            <ul className="v-checks">
              {FEE_INCLUDED.map((f) => (
                <li key={f}>
                  <Check size={14} /> {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.06} className="v-card v-fees__col">
            <h3 className="v-h5">Dibayarkan terpisah saat kegiatan</h3>
            <ul className="v-checks v-checks--muted">
              {FEE_EXTRA.map((f) => (
                <li key={f}>
                  <Plus size={14} /> {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.12} className="v-card v-card--accent v-fees__promo">
            <h3 className="v-h5">Promo &amp; beasiswa</h3>
            <p className="v-text">
              Promo PPDB dan informasi beasiswa diumumkan melalui Admin PPDB dan media sosial resmi Al-Maahira. Tanyakan promo yang
              berlaku untuk gelombang saat ini.
            </p>
            <a {...waLinkProps(gender, 'biaya_promo', 'promo dan beasiswa yang sedang berlaku')} className="v-btn v-btn--dark v-btn--sm">
              Tanya promo <ArrowUpRight size={14} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  const langkah = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: langkah, offset: ['start 85%', 'end 55%'] });
  const garis = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section id="daftar" className="v-section">
      <div className="v-container">
        <SectionHead
          eyebrow="Cara Daftar"
          title="Empat langkah menuju Al-Maahira."
          lead="Proses yang sederhana — bisa dilakukan dari mana saja, termasuk tes masuk secara online."
        />
        <ol className="v-steps" ref={langkah}>
          <motion.span className="v-steps__line" style={{ scaleX: garis }} aria-hidden="true" />
          {REGISTRATION_STEPS.map((s, i) => (
            <Reveal as="li" key={s.number} delay={i * 0.12} className="v-card v-step">
              <motion.span
                className="v-step__num"
                initial={{ scale: 0, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.25 + i * 0.12 }}
              >
                {s.number}
              </motion.span>
              <h3 className="v-h4">{s.title}</h3>
              <p className="v-text">{s.summary}</p>
              <p className="v-step__note">{s.note}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="v-center">
          <a {...daftarLinkProps('steps')} className="v-btn v-btn--primary" id="steps-cta-daftar">
            Mulai daftar online <ArrowUpRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  return (
    <section id="faq" className="v-section v-section--tint">
      <div className="v-container v-faq">
        <SectionHead
          align="left"
          eyebrow="FAQ Orang Tua"
          title="Pertanyaan yang sering diajukan."
          lead="Belum menemukan jawabannya? Admin PPDB siap membantu lewat WhatsApp."
        />
        <div className="v-faq__list">
          {FAQ_ITEMS.map((f) => {
            const isOpen = open === f.id;
            return (
              <div key={f.id} className={`v-faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${f.id}`}
                  onClick={() => {
                    setOpen(isOpen ? null : f.id);
                    if (!isOpen) track('faq_open', { id: f.id });
                  }}
                  id={`faq-btn-${f.id}`}
                >
                  <span>{f.question}</span>
                  <span className="v-faq__icon">{isOpen ? <Minus size={16} /> : <Plus size={16} />}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${f.id}`}
                      className="v-faq__answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p>{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ContactAndFooter() {
  const chooserLink = useChooserLink();
  // cahaya latar CTA membesar & naik mengikuti scroll (seperti penutup Payflux)
  const cta = useRef<HTMLDivElement>(null);
  const { scrollYProgress: ctaP } = useScroll({ target: cta, offset: ['start end', 'center center'] });
  const glowScale = useTransform(ctaP, [0, 1], [0.6, 1.15]);
  const glowOpacity = useTransform(ctaP, [0, 1], [0.2, 1]);
  const { openToolkit } = useSalesToolkit();
  const sales = getSalesOverride();
  const shareUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}${window.location.search}` : SCHOOL_CONTACTS.website;

  const contacts: { channel: Channel; title: string; desc: string }[] = [
    { channel: 'putra', title: SCHOOL_CONTACTS.putra.label, desc: SCHOOL_CONTACTS.putra.display },
    { channel: 'putri', title: SCHOOL_CONTACTS.putri.label, desc: SCHOOL_CONTACTS.putri.display },
    { channel: 'mahadaly', title: SCHOOL_CONTACTS.mahadaly.label, desc: SCHOOL_CONTACTS.mahadaly.display },
  ];

  return (
    <>
      <section id="kontak" className="v-section v-cta-wrap prefooter">
        <div className="v-container">
          <div ref={cta}>
          <Reveal className="v-cta" y={80} scale={0.96}>
            <motion.span className="v-cta__glow" style={{ scale: glowScale, opacity: glowOpacity }} aria-hidden="true" />
            <Eyebrow tone="light">Contact Person</Eyebrow>
            <h2 className="v-h2">
              <Words text="Siapkan masa depan ananda mulai hari ini." delay={0.15} />
            </h2>
            <p className="v-lead">
              {sales.name
                ? `Konsultasi langsung bersama ${sales.name} — jawaban cepat seputar kuota, tes, dan biaya.`
                : 'Admin PPDB putra dan putri terpisah agar jawaban sesuai asrama ananda.'}
            </p>
            <div className="v-cta__btns">
              <a {...daftarLinkProps('final_cta')} className="v-btn v-btn--gold" id="final-cta-daftar">
                Daftar Online <ArrowUpRight size={16} />
              </a>
              <a {...chooserLink('final_cta', 'informasi PPDB')} className="v-btn v-btn--light" id="final-cta-wa">
                <MessageCircle size={16} /> Chat Admin PPDB
              </a>
            </div>
            <div className="v-contacts">
              {contacts.map((c) => (
                <a key={c.channel} {...waLinkProps(c.channel, 'contact_card')} className="v-contact" id={`prefooter-wa-${c.channel}`}>
                  <span className="v-contact__title">{c.title}</span>
                  <span className="v-contact__desc">{c.desc}</span>
                  <ArrowUpRight size={16} className="v-contact__icon" />
                </a>
              ))}
              <a href={`mailto:${SCHOOL_CONTACTS.email}`} className="v-contact">
                <span className="v-contact__title">Email resmi</span>
                <span className="v-contact__desc">{SCHOOL_CONTACTS.email}</span>
                <Mail size={16} className="v-contact__icon" />
              </a>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      <footer className="v-footer">
        <div className="v-container v-footer__grid">
          <div className="v-footer__brand">
            <Brand light />
            <p>{SCHOOL_CONTACTS.address}</p>
            <div className="v-footer__tools">
              <a
                href={buildShareWhatsAppUrl(shareUrl, sales.name)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('share_whatsapp', { section: 'footer' })}
                className="v-btn v-btn--outline-light v-btn--sm"
                id="footer-share-wa"
              >
                <Share2 size={14} /> Bagikan brosur
              </a>
              <button type="button" onClick={() => openToolkit('qr')} className="v-btn v-btn--outline-light v-btn--sm" id="footer-open-toolkit">
                <QrCode size={14} /> Link &amp; QR sales
              </button>
            </div>
          </div>
          <div>
            <h3 className="v-footer__title">Jelajahi</h3>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="v-footer__title">Kanal resmi</h3>
            <ul>
              {SCHOOL_CONTACTS.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} · {s.handle}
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
        <div className="v-container v-footer__bottom">
          <span>© {YEAR} Al-Maahira International Islamic Boarding School Malang</span>
          <span>Data: Dapodik Kemendikdasmen 2026/2027 &amp; publikasi resmi</span>
        </div>
      </footer>
    </>
  );
}
