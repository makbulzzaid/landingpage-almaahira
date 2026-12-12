import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ContactChooserProvider } from './components/ContactChooser';
import { SalesToolkitProvider, useSalesToolkit } from './components/SalesToolkit';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustBar } from './components/TrustBar';
import { WhyParentsChoose } from './components/WhyParentsChoose';
import { AchievementsAndAlumni, OverseasSection } from './components/OverseasAndAchievements';
import { AboutMarquee } from './components/AboutMarquee';
import { CurriculumStack } from './components/CurriculumStack';
import { ProgramsSection, FacilitiesSection } from './components/FacilitiesAndPrograms';
import { BoardingSchedule } from './components/BoardingSchedule';
import { RegistrationSteps } from './components/RegistrationSteps';
import { Faq } from './components/Faq';
import { PreFooterAndFooter } from './components/PreFooterAndFooter';
import { MobileStickyCta } from './components/MobileStickyCta';
import { getSalesOverride } from './utils/salesContact';
import { initAnalytics } from './utils/analytics';

function SalesBanner() {
  const sales = getSalesOverride();
  const { openToolkit } = useSalesToolkit();
  if (!sales.name) return null;

  return (
    <button
      type="button"
      className="sales-banner sales-banner--interactive"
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
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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
          <Navbar />
          <main>
            <Hero />
            <TrustBar />
            <WhyParentsChoose />
            <AchievementsAndAlumni />
            <AboutMarquee />
            <CurriculumStack />
            <ProgramsSection />
            <BoardingSchedule />
            <FacilitiesSection />
            <OverseasSection />
            <RegistrationSteps />
            <Faq />
            <PreFooterAndFooter />
          </main>

          <MobileStickyCta />
          <SalesBanner />
        </SalesToolkitProvider>
      </ContactChooserProvider>
    </MotionConfig>
  );
}

export default App;
