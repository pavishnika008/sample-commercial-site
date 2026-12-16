import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { BlueprintMarquee } from './components/BlueprintMarquee';
import { Footer } from './components/Footer';
import { HeroCanvasScrub } from './components/HeroCanvasScrub';
import { LoadingScreen } from './components/LoadingScreen';
import { MagneticCursor } from './components/MagneticCursor';
import { MilestonesSection } from './components/MilestonesSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { useFrameSequence } from './hooks/useFrameSequence';
import { useIsMobile } from './hooks/useIsMobile';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const isMobile = useIsMobile();
  const reducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [heroProgress, setHeroProgress] = useState(0);

  const {
    totalFrames,
    loadProgress,
    backgroundLoadedCount,
    firstFrameReady,
    isPreloaderDone,
    getFrame,
  } = useFrameSequence({ isMobile, reducedMotion });

  // Synchronize Lenis smooth scroll with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const handleNavigate = useCallback(
    (targetId: string) => {
      const target = document.getElementById(targetId);
      if (!target) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { offset: 0 });
      } else {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [reducedMotion]
  );

  const handleJumpToProgress = useCallback(
    (sectionElement: HTMLElement, targetRatio: number) => {
      const rect = sectionElement.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      const scrollableDistance =
        sectionElement.offsetHeight - window.innerHeight;
      const destinationY =
        sectionTop + Math.max(0, scrollableDistance) * targetRatio;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(destinationY);
      } else {
        window.scrollTo({
          top: destinationY,
          behavior: reducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [reducedMotion]
  );

  return (
    <div className="min-h-screen bg-[#09090b] text-[#e6e4dd]">
      <LoadingScreen
        progress={loadProgress}
        firstFrameReady={firstFrameReady}
        isDone={isPreloaderDone}
        totalFrames={totalFrames}
        isMobile={isMobile}
      />

      <MagneticCursor reducedMotion={reducedMotion} />

      <Navbar scrollProgress={heroProgress} onNavigate={handleNavigate} />

      <main>
        <HeroCanvasScrub
          totalFrames={totalFrames}
          firstFrameReady={firstFrameReady}
          backgroundLoadedCount={backgroundLoadedCount}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          getFrame={getFrame}
          onScrollProgressChange={setHeroProgress}
          onJumpToPortfolio={() => handleNavigate('portfolio')}
          onJumpToProgress={handleJumpToProgress}
        />

        <PortfolioSection
          reducedMotion={reducedMotion}
          onNavigateToSpecs={() => handleNavigate('specifications')}
        />

        <MilestonesSection reducedMotion={reducedMotion} />

        <BlueprintMarquee reducedMotion={reducedMotion} />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
