import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BadgeCheck, BookOpen, Menu, MessageCircle, Star, X } from 'lucide-react';
import { CAMPUS_IMAGES } from '../assets/images';
import {
  HERO_METRICS,
  PROFILE_FACTS,
  PROFILE_MISSION,
  PROFILE_UNITS,
  PROFILE_VISION,
} from '../data/almaahiraData';
import { useChooserLink } from '../components/ContactChooser';
import { daftarLinkProps } from '../utils/salesContact';
import { Eyebrow, Reveal, SPRING, Words } from './ui';
import { CountText, CountUp } from './CountUp';

/**
 * Kartu melayang di hero: masuk dari samping, lalu setelah angkanya selesai berhitung
 * mulai melayang naik-turun pelan (seperti kartu di referensi Payflux).
 */
function FloatCard({
  className,
  from,
  delay,
  bob,
  children,
}: {
  className: string;
  from: number;
  delay: number;
  bob: { y: number; rotate: number; duration: number };
  children: (selesai: () => void) => ReactNode;
}) {
  const [melayang, setMelayang] = useState(false);
  // Melayang memakai CSS `translate`/`rotate` (terpisah dari `transform` milik framer untuk animasi masuk).
  const gaya = {
    '--bob-y': `${bob.y}px`,
    '--bob-r': `${bob.rotate}deg`,
    '--bob-d': `${bob.duration}s`,
  } as CSSProperties;
  return (
    <motion.div
      className={`${className}${melayang ? ' is-floating' : ''}`}
      style={gaya}
      initial={{ opacity: 0, x: from, scale: 0.8, filter: 'blur(10px)' }}
      animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
      transition={{ ...SPRING, delay: delay + 0.35 }}
    >
      {children(() => setMelayang(true))}
    </motion.div>
  );
}

const LOGO = `${import.meta.env.BASE_URL}logo-putih.png`;

export const NAV_LINKS = [
  { href: '#profil', label: 'Profil' },
  { href: '#kurikulum', label: 'Program' },
  { href: '#prestasi', label: 'Prestasi' },
  { href: '#fasilitas', label: 'Fasilitas' },
  { href: '#biaya', label: 'Biaya' },
  { href: '#faq', label: 'FAQ' },
];

/** Urutan section di halaman → menu navbar yang menyala + label singkat (untuk HP). */
const SECTIONS: { id: string; nav: string; label: string }[] = [
  { id: 'top', nav: '', label: '' },
  { id: 'profil', nav: '#profil', label: 'Profil' },
  { id: 'kenapa', nav: '#kurikulum', label: 'Kenapa Al-Maahira' },
  { id: 'kurikulum', nav: '#kurikulum', label: 'Program' },
  { id: 'kalender', nav: '#kurikulum', label: 'Kalender PPDB' },
  { id: 'ekskul', nav: '#kurikulum', label: 'Ekstrakurikuler' },
  { id: 'asrama', nav: '#kurikulum', label: 'Asrama' },
  { id: 'overseas', nav: '#kurikulum', label: 'Overseas' },
  { id: 'prestasi', nav: '#prestasi', label: 'Prestasi' },
  { id: 'alumni', nav: '#prestasi', label: 'Alumni' },
  { id: 'sebaran', nav: '#prestasi', label: 'Sebaran Santri' },
  { id: 'fasilitas', nav: '#fasilitas', label: 'Fasilitas' },
  { id: 'biaya', nav: '#biaya', label: 'Biaya' },
  { id: 'daftar', nav: '#biaya', label: 'Cara Daftar' },
  { id: 'faq', nav: '#faq', label: 'FAQ' },
  { id: 'kontak', nav: '#faq', label: 'Kontak' },
];

/** Section yang sedang dibaca: section terakhir yang bagian atasnya sudah melewati ~1/3 layar. */
function useActiveSection() {
  const [active, setActive] = useState(SECTIONS[0]);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.33;
      let cur = SECTIONS[0];
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) cur = s;
      }
      // di dasar halaman, paksa section terakhir
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        cur = SECTIONS[SECTIONS.length - 1];
      }
      setActive((prev) => (prev.id === cur.id ? prev : cur));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return active;
}

const MOBILE_LINKS = [
  ...NAV_LINKS.slice(0, 2),
  { href: '#kalender', label: 'Kalender PPDB' },
  { href: '#ekskul', label: 'Ekstrakurikuler' },
  { href: '#overseas', label: 'Outing & Overseas' },
  { href: '#alumni', label: 'Alumni' },
  { href: '#sebaran', label: 'Sebaran Santri' },
  ...NAV_LINKS.slice(2),
  { href: '#kontak', label: 'Kontak' },
];

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <span className={`v-brand ${light ? 'v-brand--light' : ''}`}>
      <img src={LOGO} alt="Al-Maahira IIBS Malang" width={120} height={40} />
    </span>
  );
}

export function AnnouncementBar() {
  const chooserLink = useChooserLink();
  return (
    <div className="v-announce">
      <span className="v-announce__tag">PPDB</span>
      <span>Pendaftaran sistem Indent SMP &amp; SMA dibuka — kuota terbatas tiap gelombang.</span>
      <a {...chooserLink('announcement', 'kuota dan jadwal tes PPDB')} className="v-announce__link">
        Cek kuota <ArrowRight size={14} />
      </a>
    </div>
  );
}

export function Nav() {
  const chooserLink = useChooserLink();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const drawerActive = MOBILE_LINKS.some((l) => l.href === `#${active.id}`) ? `#${active.id}` : active.nav;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`v-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="v-nav__inner">
        <a href="#top" className="v-nav__brand" aria-label="Al-Maahira IIBS Malang — ke atas">
          <Brand />
        </a>
        <nav className="v-nav__links" aria-label="Navigasi utama">
          {NAV_LINKS.map((l) => {
            const on = active.nav === l.href;
            return (
              <a key={l.href} href={l.href} className={on ? 'is-active' : ''} aria-current={on ? 'location' : undefined}>
                {on && (
                  <motion.span
                    layoutId="nav-active"
                    className="v-nav__pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="v-nav__label">{l.label}</span>
              </a>
            );
          })}
        </nav>
        <AnimatePresence mode="wait">
          {active.label && (
            <motion.span
              key={active.id}
              className="v-nav__current"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              aria-hidden="true"
            >
              <span className="v-eyebrow__dot" />
              {active.label}
            </motion.span>
          )}
        </AnimatePresence>
        <div className="v-nav__actions">
          <a {...chooserLink('navbar', 'informasi PPDB')} className="v-btn v-btn--primary v-btn--sm" id="nav-cta-ppdb">
            Konsultasi PPDB
          </a>
          <button
            type="button"
            className="v-nav__burger"
            aria-label="Buka menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            id="nav-mobile-open"
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="v-drawer"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="v-drawer__head">
              <Brand />
              <button type="button" className="v-nav__burger" aria-label="Tutup menu" onClick={() => setOpen(false)} id="nav-mobile-close">
                <X size={20} />
              </button>
            </div>
            <nav className="v-drawer__links" aria-label="Menu seluler">
              {MOBILE_LINKS.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  className={l.href === drawerActive ? 'is-active' : ''}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.3 }}
                >
                  {l.label}
                  <ArrowUpRight size={16} />
                </motion.a>
              ))}
            </nav>
            <a
              {...chooserLink('mobile_menu', 'informasi PPDB')}
              className="v-btn v-btn--primary v-btn--block"
              onClick={(e) => {
                setOpen(false);
                chooserLink('mobile_menu', 'informasi PPDB').onClick(e);
              }}
            >
              <MessageCircle size={16} /> Konsultasi via WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const H1_A = 'Hafal Al-Qur’an, fasih Inggris & Arab,';
const H1_B = 'siap menembus';
const H1_C = 'kampus terbaik.';

export function Hero() {
  const chooserLink = useChooserLink();
  // parallax foto hero: saat digulir, foto bergeser turun & sedikit membesar (gaya Payflux)
  const visual = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: visual, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  return (
    <section id="top" className="v-hero">
      <div className="v-container v-hero__grid">
        <div className="v-hero__copy">
          <Reveal>
            <span className="v-pill-badge">
              <BadgeCheck size={14} /> SMP &amp; SMA Akreditasi A · Putra &amp; Putri
            </span>
          </Reveal>
          <h1 className="v-h1" aria-label="Hafal Al-Qur’an, fasih Inggris & Arab, siap menembus kampus terbaik.">
            <span aria-hidden="true">
              <Words mode="load" text={H1_A} delay={0.25} />{' '}
              <span className="v-mark">
                <Words mode="load" text={H1_B} delay={0.25 + Words.count(H1_A) * 0.045} />
              </span>{' '}
              <Words mode="load" text={H1_C} delay={0.25 + (Words.count(H1_A) + Words.count(H1_B)) * 0.045} />
            </span>
          </h1>
          <Reveal delay={0.1}>
            <p className="v-hero__sub">
              Al-Maahira International Islamic Boarding School Malang — pesantren modern berasrama dengan pendekatan
              <em> Friendly Education</em> berbasis Al-Qur’an dan As-Sunnah.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="v-hero__ctas">
            <a {...daftarLinkProps('hero')} className="v-btn v-btn--primary" id="hero-cta-daftar">
              Daftar Online <ArrowUpRight size={16} />
            </a>
            <a {...chooserLink('hero', 'kuota dan jadwal tes PPDB')} className="v-btn v-btn--ghost" id="hero-cta-kuota">
              <MessageCircle size={16} /> Tanya Admin PPDB
            </a>
          </Reveal>
          <Reveal delay={0.2} className="v-hero__proof">
            <div className="v-avatars" aria-hidden="true">
              <span>SMP</span>
              <span>SMA</span>
              <span>MA</span>
            </div>
            <div>
              <div className="v-stars" aria-label="Akreditasi A">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p>
                <strong>
                  <CountText text="1.626" delay={0.5} /> santri
                </strong>{' '}
                dari Jawa Timur hingga Papua &amp; Malaysia
              </p>
            </div>
          </Reveal>
        </div>

        <motion.div
          ref={visual}
          className="v-hero__visual"
          initial={{ opacity: 0, y: 140, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ ...SPRING, duration: 1.2, delay: 0.35 }}
        >
          <div className="v-hero__img">
            <motion.img
              style={{ y: imgY, scale: imgScale }}
              src={CAMPUS_IMAGES.heroCampus}
              alt="Kampus Al-Maahira IIBS Malang di Karangploso"
              fetchPriority="high"
            />
          </div>
          <FloatCard className="v-float v-float--a" from={-20} delay={0.6} bob={{ y: -12, rotate: -1.2, duration: 4.2 }}>
            {(selesai) => (
              <>
                <span className="v-float__big">
                  <CountUp to={86.16} decimals={2} delay={1.1} onDone={selesai} />%
                </span>
                <span className="v-float__small">Alumni angkatan 3 lolos PTN &amp; PTLN</span>
              </>
            )}
          </FloatCard>
          <FloatCard className="v-float v-float--b" from={20} delay={0.75} bob={{ y: -10, rotate: 1, duration: 5.2 }}>
            {(selesai) => (
              <>
                <span className="v-float__icon" aria-hidden="true">
                  <BookOpen size={18} />
                </span>
                <span>
                  <span className="v-float__big v-float__big--sm">
                    <CountUp to={5} duration={1.2} delay={1.25} />–<CountUp to={30} delay={1.25} onDone={selesai} />
                    <span className="v-float__unit"> Juz</span>
                  </span>
                  <span className="v-float__small">Target tahfidz berjenjang</span>
                </span>
              </>
            )}
          </FloatCard>
        </motion.div>
      </div>
    </section>
  );
}

export function Profile() {
  return (
    <section id="profil" className="v-section">
      <div className="v-container">
        <Reveal className="v-statement">
          <Eyebrow>Profil Al-Maahira</Eyebrow>
          <p>
            Berdiri sejak{' '}
            <strong>
              <CountText text="2019" />
            </strong>{' '}
            di bawah Yayasan Pendidikan Tazkiyatun Nafsi Malang,{' '}
            <span className="v-muted">
              Al-Maahira membina santri Putra dan Putri dengan asrama terpisah — tanpa afiliasi ormas tertentu, berlandaskan
              Al-Qur’an dan As-Sunnah.
            </span>
          </p>
        </Reveal>

        <div className="v-stats">
          {HERO_METRICS.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.06} className="v-stat">
              <span className="v-stat__value">
                <CountText text={m.value} delay={i * 0.06} />
              </span>
              <span className="v-stat__label">{m.label}</span>
            </Reveal>
          ))}
        </div>

        <div className="v-profile">
          <Reveal className="v-card v-card--dark v-profile__vision">
            <Eyebrow tone="light">Visi</Eyebrow>
            <p className="v-profile__quote">“{PROFILE_VISION}”</p>
            <div className="v-profile__units">
              {PROFILE_UNITS.map((u) => (
                <span key={u} className="v-chip v-chip--dark">
                  {u}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08} className="v-card v-profile__mission">
            <Eyebrow>Misi</Eyebrow>
            <ol>
              {PROFILE_MISSION.map((m, i) => (
                <li key={m}>
                  <span className="v-num">{String(i + 1).padStart(2, '0')}</span>
                  {m}
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="v-profile__facts">
            {PROFILE_FACTS.map((f, i) => (
              <Reveal key={f.label} delay={0.1 + i * 0.05} className="v-card v-fact">
                <span className="v-fact__label">{f.label}</span>
                <span className="v-fact__value">
                  <CountText text={f.value} />
                </span>
                <span className="v-fact__note">{f.note}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
