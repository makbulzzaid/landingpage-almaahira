import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { daftarLinkProps } from '../utils/salesContact';
import { useChooserLink } from './ContactChooser';

export function MobileStickyCta() {
  const chooserLink = useChooserLink();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const hero = document.querySelector('#top');
      const prefooter = document.querySelector('.prefooter');
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
      const prefooterTop = prefooter ? prefooter.getBoundingClientRect().top : Infinity;

      // Show after scrolling past hero, hide once prefooter enters viewport
      setVisible(heroBottom < 120 && prefooterTop > window.innerHeight * 0.85);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="mobile-sticky-cta"
          role="region"
          aria-label="Aksi cepat PPDB"
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <a
            {...daftarLinkProps('mobile_sticky')}
            className="pill-btn pill-btn--outline-dark pill-btn--sm mobile-sticky-cta__btn"
            id="mobile-sticky-daftar"
          >
            <span>Daftar Online</span>
            <ArrowUpRight size={14} />
          </a>
          <a
            {...chooserLink('mobile_sticky', 'kuota dan jadwal tes PPDB')}
            className="pill-btn pill-btn--white pill-btn--sm mobile-sticky-cta__btn"
            id="mobile-sticky-wa"
          >
            <MessageCircle size={14} />
            <span>Chat Admin PPDB</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
