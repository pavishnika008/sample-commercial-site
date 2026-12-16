import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { AnimatedStats } from './components/AnimatedStats'
import { CustomCursor } from './components/CustomCursor'
import { FlavorLineup } from './components/FlavorLineup'
import { Footer } from './components/Footer'
import { GrainOverlay } from './components/GrainOverlay'
import { HeroCanvasScrub } from './components/HeroCanvasScrub'
import { LoadingScreen } from './components/LoadingScreen'
import { MarqueeBand } from './components/MarqueeBand'
import { Navbar } from './components/Navbar'
import { useFramePreloader } from './hooks/useFramePreloader'
import { useIsMobile } from './hooks/useIsMobile'
import { useReducedMotion } from './hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const lenisRef = useRef<Lenis | null>(null)
  const [activeFrame, setActiveFrame] = useState(0)

  const {
    framesRef,
    firstFrameReady,
    isComplete,
    progress,
    loadedCount,
    totalFrames,
  } = useFramePreloader(isMobile)

  // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) {
      lenisRef.current?.destroy()
      lenisRef.current = null
      return
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.3,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const scrollToTarget = useCallback(
    (target: string | number) => {
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { duration: 1.25 })
        return
      }
      if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: reducedMotion ? 'auto' : 'smooth' })
        return
      }
      const el = document.querySelector(target)
      el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    },
    [reducedMotion]
  )

  const handleJumpToProgress = useCallback(
    (progressRatio: number, sectionEl: HTMLElement | null) => {
      if (!sectionEl) return
      const scrollableSpan = Math.max(0, sectionEl.offsetHeight - window.innerHeight)
      const targetY = sectionEl.offsetTop + scrollableSpan * progressRatio
      scrollToTarget(targetY)
    },
    [scrollToTarget]
  )

  return (
    <div className="relative min-h-screen bg-[#050505] text-white">
      <LoadingScreen
        progress={progress}
        isComplete={isComplete}
        firstFrameReady={firstFrameReady}
        loadedCount={loadedCount}
        totalFrames={totalFrames}
      />

      <GrainOverlay />
      <CustomCursor disabled={reducedMotion} />

      <Navbar
        onNavigate={(selector) => scrollToTarget(selector)}
        activeFrame={activeFrame}
        totalFrames={totalFrames}
      />

      <main>
        <HeroCanvasScrub
          framesRef={framesRef}
          firstFrameReady={firstFrameReady}
          totalFrames={totalFrames}
          isMobile={isMobile}
          reducedMotion={reducedMotion}
          onFrameChange={setActiveFrame}
          onExploreClick={() => scrollToTarget('#flavors')}
          onJumpToProgress={handleJumpToProgress}
        />

        <MarqueeBand />

        <AnimatedStats reducedMotion={reducedMotion} />

        <FlavorLineup reducedMotion={reducedMotion} />
      </main>

      <Footer
        onBackToTop={() => scrollToTarget(0)}
        onNavigate={(selector) => scrollToTarget(selector)}
      />
    </div>
  )
}

export default App
