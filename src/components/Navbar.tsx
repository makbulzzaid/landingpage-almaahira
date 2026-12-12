import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/salesContact';

const NAV_ITEMS = [
  { label: 'Kurikulum', href: '#kurikulum' },
  { label: 'Asrama & Ekskul', href: '#asrama' },
  { label: 'Fasilitas', href: '#fasilitas' },
  { label: 'Jenjang', href: '#jenjang' },
  { label: 'Overseas', href: '#overseas' },
  { label: 'Prestasi', href: '#prestasi' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 80);

      const triggerY = window.innerHeight * 0.35;
      let current: string | null = null;

      for (const item of NAV_ITEMS) {
        const section = document.querySelector(item.href);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = item.href;
        }
      }

      // Clear highlight once user scrolls into the pre-footer / footer
      const prefooter = document.querySelector('.prefooter');
      if (prefooter && prefooter.getBoundingClientRect().top <= triggerY) {
        current = null;
      }

      setActiveHref(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateNavState);
      }
    };

    updateNavState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setDrawerOpen(false);
    if (href === '#top') {
      setActiveHref(null);
    } else {
      setActiveHref(href);
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className={`nav-wrapper ${scrolled ? 'nav-wrapper--scrolled' : ''}`}>
        <nav className={`nav-bar ${scrolled ? 'nav-bar--scrolled' : ''}`} aria-label="Navigasi Utama">
          <a
            href="#top"
            className="nav-brand"
            onClick={(e) => handleNavClick(e, '#top')}
            id="nav-brand-logo"
          >
            <span className="nav-brand__dot" aria-hidden="true" />
            <span>Al-Maahira</span>
          </a>

          <div className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="nav-link__pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="nav-link__label">{item.label}</span>
                </a>
              );
            })}
          </div>

          <div className="nav-actions">
            <a
              href={buildWhatsAppUrl('putri')}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn--white pill-btn--sm nav-cta-desktop"
              id="nav-cta-ppdb"
            >
              <span>Konsultasi PPDB</span>
              <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label="Buka menu navigasi"
              onClick={() => setDrawerOpen(true)}
              id="nav-mobile-open"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="nav-brand">
                <span className="nav-brand__dot" />
                <span>Al-Maahira IIBS</span>
              </span>
              <button
                type="button"
                className="nav-mobile-toggle"
                style={{ display: 'inline-flex' }}
                aria-label="Tutup menu navigasi"
                onClick={() => setDrawerOpen(false)}
                id="nav-mobile-close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mobile-drawer__links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, item.href)}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="mobile-drawer__active-dot" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <a
                href={buildWhatsAppUrl('putra')}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--white"
              >
                <span>Konsultasi PPDB Putra</span>
                <ArrowUpRight size={16} />
              </a>
              <a
                href={buildWhatsAppUrl('putri')}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn pill-btn--outline-dark"
              >
                <span>Konsultasi PPDB Putri</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
