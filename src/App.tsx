import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutMarquee } from './components/AboutMarquee';
import { CurriculumStack } from './components/CurriculumStack';
import { BoardingSchedule } from './components/BoardingSchedule';
import { FacilitiesAndPrograms } from './components/FacilitiesAndPrograms';
import { OverseasAndAchievements } from './components/OverseasAndAchievements';
import { PreFooterAndFooter } from './components/PreFooterAndFooter';
import { getSalesOverride } from './utils/salesContact';

export function App() {
  const sales = getSalesOverride();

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
      <Navbar />
      <main>
        <Hero />
        <AboutMarquee />
        <CurriculumStack />
        <BoardingSchedule />
        <FacilitiesAndPrograms />
        <OverseasAndAchievements />
        <PreFooterAndFooter />
      </main>

      {sales.name && (
        <div className="sales-banner" role="status" aria-live="polite">
          <span className="sales-banner__dot" aria-hidden="true" />
          <span>Mode Pitch Sales: <strong>{sales.name}</strong></span>
        </div>
      )}
    </MotionConfig>
  );
}

export default App;
