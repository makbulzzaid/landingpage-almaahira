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
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith('#')) return;
    e.preventDefault();
    setDrawerOpen(false);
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
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link"
                onClick={(e) => handleNavClick(e, item.href)}
              >
                {item.label}
              </a>
            ))}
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
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.label}
                </a>
              ))}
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
