import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { ContactChooserProvider } from './components/ContactChooser';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutMarquee } from './components/AboutMarquee';
import { CurriculumStack } from './components/CurriculumStack';
import { BoardingSchedule } from './components/BoardingSchedule';
import { FacilitiesAndPrograms } from './components/FacilitiesAndPrograms';
import { OverseasAndAchievements } from './components/OverseasAndAchievements';
import { RegistrationSteps } from './components/RegistrationSteps';
import { Faq } from './components/Faq';
import { PreFooterAndFooter } from './components/PreFooterAndFooter';
import { MobileStickyCta } from './components/MobileStickyCta';
import { getSalesOverride } from './utils/salesContact';
import { initAnalytics } from './utils/analytics';

export function App() {
  const sales = getSalesOverride();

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
        <Navbar />
        <main>
          <Hero />
          <AboutMarquee />
          <CurriculumStack />
          <BoardingSchedule />
          <FacilitiesAndPrograms />
          <OverseasAndAchievements />
          <RegistrationSteps />
          <Faq />
          <PreFooterAndFooter />
        </main>

        <MobileStickyCta />

        {sales.name && (
          <div className="sales-banner" role="status" aria-live="polite">
            <span className="sales-banner__dot" aria-hidden="true" />
            <span>
              Mode Pitch Sales: <strong>{sales.name}</strong>
            </span>
          </div>
        )}
      </ContactChooserProvider>
    </MotionConfig>
  );
}

export default App;
