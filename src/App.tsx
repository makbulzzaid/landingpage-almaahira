import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ContactChooserProvider } from './components/ContactChooser';
import { SalesToolkitProvider, useSalesToolkit } from './components/SalesToolkit';
import { MobileStickyCta } from './components/MobileStickyCta';
import { AnnouncementBar, Hero, Nav, Profile } from './v2/Top';
import { Boarding, Curriculum, Extracurricular, PpdbCalendar, WhyParents } from './v2/Program';
import { Achievements, Alumni, Distribution, Facilities, Overseas } from './v2/Showcase';
import { ContactAndFooter, Faq, Pricing, Steps } from './v2/Convert';
import { getSalesOverride } from './utils/salesContact';
import { initAnalytics } from './utils/analytics';

function SalesBanner() {
  const sales = getSalesOverride();
  const { openToolkit } = useSalesToolkit();
  if (!sales.name) return null;

  return (
    <button
      type="button"
      className="sales-banner"
      role="status"
      aria-live="polite"
      onClick={() => openToolkit('pitch')}
      id="sales-banner-btn"
    >
      <span className="sales-banner__dot" aria-hidden="true" />
      <span>
        Mode Sales: <strong>{sales.name}</strong> · QR &amp; Presentasi
      </span>
    </button>
  );
}

export function App() {
  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: { offset: -80 },
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ContactChooserProvider>
        <SalesToolkitProvider>
          <AnnouncementBar />
          <Nav />
          <main>
            <Hero />
            <Profile />
            <WhyParents />
            <Curriculum />
            <PpdbCalendar />
            <Extracurricular />
            <Boarding />
            <Overseas />
            <Achievements />
            <Alumni />
            <Distribution />
            <Facilities />
            <Pricing />
            <Steps />
            <Faq />
          </main>
          <ContactAndFooter />

          <MobileStickyCta />
          <SalesBanner />
        </SalesToolkitProvider>
      </ContactChooserProvider>
    </MotionConfig>
  );
}

export default App;
