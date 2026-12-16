import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, Sparkles } from 'lucide-react'
import { HERO_BEATS } from '../data/stats'
import { ExploreButton } from './ExploreButton'

gsap.registerPlugin(ScrollTrigger)

interface HeroCanvasScrubProps {
  framesRef: RefObject<(HTMLImageElement | null)[]>
  firstFrameReady: boolean
  totalFrames: number
  isMobile: boolean
  reducedMotion: boolean
  onFrameChange: (frameIndex: number) => void
  onExploreClick: () => void
  onJumpToProgress: (progress: number, sectionEl: HTMLElement | null) => void
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val))
}

function getBeatOpacity(
  progress: number,
  start: number,
  end: number,
  isFirst: boolean,
  isLast: boolean
): number {
  const fadeSpan = 0.055
  if (isFirst && progress < start + fadeSpan) return 1
  if (isLast && progress > end - fadeSpan) return 1

  if (progress < start - fadeSpan || progress > end + fadeSpan) return 0
  if (progress < start + fadeSpan) {
    return clamp((progress - (start - fadeSpan)) / (fadeSpan * 2), 0, 1)
  }
  if (progress > end - fadeSpan) {
    return clamp((end + fadeSpan - progress) / (fadeSpan * 2), 0, 1)
  }
  return 1
}

function getBeatMidProgress(beatIdx: number): number {
  const beat = HERO_BEATS[beatIdx]
  if (beatIdx === 0) return 0.02
  if (beatIdx === HERO_BEATS.length - 1) return 0.96
  return (beat.startProgress + beat.endProgress) * 0.5
}

export function HeroCanvasScrub({
  framesRef,
  firstFrameReady,
  totalFrames,
  isMobile,
  reducedMotion,
  onFrameChange,
  onExploreClick,
  onJumpToProgress,
}: HeroCanvasScrubProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const targetFrameRef = useRef(0)
  const currentFrameRef = useRef(0)
  const lastDrawnFrameRef = useRef(-1)
  const lastReportedFrameRef = useRef(0)

  const [scrollProgress, setScrollProgress] = useState(0)
  const [reducedBeatIdx, setReducedBeatIdx] = useState(0)

  const findNearestLoadedFrame = useCallback(
    (desiredIdx: number): HTMLImageElement | null => {
      const frames = framesRef.current
      const clamped = clamp(desiredIdx, 0, totalFrames - 1)
      if (frames[clamped]) return frames[clamped]
      for (let offset = 1; offset < totalFrames; offset += 1) {
        if (clamped - offset >= 0 && frames[clamped - offset]) {
          return frames[clamped - offset]
        }
        if (clamped + offset < totalFrames && frames[clamped + offset]) {
          return frames[clamped + offset]
        }
      }
      return null
    },
    [framesRef, totalFrames]
  )

  const drawFrameToCanvas = useCallback(
    (frameIdx: number) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const img = findNearestLoadedFrame(frameIdx)
      if (!img) return

      const ctx = canvas.getContext('2d', { alpha: false })
      if (!ctx) return

      const cw = canvas.width
      const ch = canvas.height
      if (cw === 0 || ch === 0) return

      const iw = img.naturalWidth || 1280
      const ih = img.naturalHeight || 720

      const scale = Math.max(cw / iw, ch / ih) * (isMobile && ch > cw ? 1.06 : 1.02)
      const dw = iw * scale
      const dh = ih * scale
      const dx = (cw - dw) * 0.5
      const dy = (ch - dh) * 0.5

      ctx.fillStyle = '#050505'
      ctx.fillRect(0, 0, cw, ch)
      ctx.drawImage(img, dx, dy, dw, dh)
    },
    [findNearestLoadedFrame, isMobile]
  )

  // Resize canvas to crisp HiDPI dimensions
  useEffect(() => {
    const syncCanvasSize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
      const width = Math.floor(window.innerWidth * dpr)
      const height = Math.floor(window.innerHeight * dpr)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        lastDrawnFrameRef.current = -1
        drawFrameToCanvas(Math.round(currentFrameRef.current))
      }
    }

    syncCanvasSize()
    window.addEventListener('resize', syncCanvasSize, { passive: true })
    return () => window.removeEventListener('resize', syncCanvasSize)
  }, [drawFrameToCanvas, isMobile])

  // Instant first-frame display as soon as frame 0 finishes decoding
  useEffect(() => {
    if (!firstFrameReady) return
    lastDrawnFrameRef.current = -1
    drawFrameToCanvas(Math.round(currentFrameRef.current))
  }, [firstFrameReady, drawFrameToCanvas])

  // Reduced-motion canvas keyframe sync
  useEffect(() => {
    if (!reducedMotion) return
    const midProgress = getBeatMidProgress(reducedBeatIdx)
    const idx = Math.round(midProgress * (totalFrames - 1))
    targetFrameRef.current = idx
    currentFrameRef.current = idx
    drawFrameToCanvas(idx)
  }, [reducedMotion, reducedBeatIdx, totalFrames, drawFrameToCanvas])

  const handleSelectReducedBeat = useCallback(
    (idx: number) => {
      setReducedBeatIdx(idx)
      const midProgress = getBeatMidProgress(idx)
      onFrameChange(Math.round(midProgress * (totalFrames - 1)))
    },
    [onFrameChange, totalFrames]
  )

  // GSAP ScrollTrigger 500vh Pin + Smooth Frame Interpolation Loop
  useEffect(() => {
    if (reducedMotion) return
    const sectionEl = sectionRef.current
    const stageEl = stageRef.current
    if (!sectionEl || !stageEl) return

    let rafId = 0
    const renderLoop = () => {
      const target = targetFrameRef.current
      const diff = target - currentFrameRef.current
      if (Math.abs(diff) > 0.01) {
        currentFrameRef.current += diff * 0.22
      } else {
        currentFrameRef.current = target
      }

      const rounded = clamp(Math.round(currentFrameRef.current), 0, totalFrames - 1)
      if (rounded !== lastDrawnFrameRef.current) {
        drawFrameToCanvas(rounded)
        lastDrawnFrameRef.current = rounded
      }
      if (rounded !== lastReportedFrameRef.current) {
        lastReportedFrameRef.current = rounded
        onFrameChange(rounded)
      }

      rafId = window.requestAnimationFrame(renderLoop)
    }

    rafId = window.requestAnimationFrame(renderLoop)

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionEl,
        start: 'top top',
        end: 'bottom bottom',
        pin: stageEl,
        pinSpacing: false,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = clamp(self.progress, 0, 1)
          targetFrameRef.current = p * (totalFrames - 1)
          setScrollProgress(p)
        },
      })
    }, sectionEl)

    return () => {
      window.cancelAnimationFrame(rafId)
      ctx.revert()
    }
  }, [reducedMotion, totalFrames, drawFrameToCanvas, onFrameChange])

  const effectiveProgress = reducedMotion
    ? getBeatMidProgress(reducedBeatIdx)
    : scrollProgress

  const activeBeatIndex = HERO_BEATS.findIndex(
    (b, idx) =>
      effectiveProgress >= b.startProgress &&
      (effectiveProgress <= b.endProgress || idx === HERO_BEATS.length - 1)
  )
  const resolvedBeatIndex = activeBeatIndex === -1 ? 0 : activeBeatIndex

  // Liquid burst glow intensity peaks during beat 3 ("FUEL YOUR FIRE")
  const surgeIntensity =
    effectiveProgress > 0.45 && effectiveProgress < 0.78
      ? Math.sin(((effectiveProgress - 0.45) / 0.33) * Math.PI)
      : 0

  return (
    <section
      id="hero-sequence"
      ref={sectionRef}
      className={`relative w-full bg-[#050505] ${
        reducedMotion ? 'min-h-screen' : 'h-[500vh]'
      }`}
    >
      {/* Pinned Viewport Stage */}
      <div
        ref={stageRef}
        className="relative h-screen w-full overflow-hidden bg-[#050505]"
      >
        {/* High-FPS WebP Sequence Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block h-full w-full"
          aria-label="Monster Energy 3D sequence animation"
        />

        {/* Cinematic Radial Lighting + Vignette + Watermark Corner Soft Mask */}
        <div
          aria-hidden="true"
          className="cinematic-vignette pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: 0.25 + surgeIntensity * 0.55,
            background:
              'radial-gradient(circle at 50% 45%, rgba(57, 255, 20, 0.22) 0%, transparent 58%)',
          }}
        />
        {/* Bottom-right subtle studio vignette mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-28 w-44 bg-gradient-to-tl from-[#050505] via-[#050505]/70 to-transparent"
        />

        {/* Synced Scroll Headlines */}
        <div className="pointer-events-none relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-20 sm:justify-center sm:px-10 sm:pb-0">
          {HERO_BEATS.map((beat, idx) => {
            const opacity = reducedMotion
              ? idx === reducedBeatIdx
                ? 1
                : 0
              : getBeatOpacity(
                  effectiveProgress,
                  beat.startProgress,
                  beat.endProgress,
                  idx === 0,
                  idx === HERO_BEATS.length - 1
                )

            const isActive = opacity > 0.05
            const alignmentClasses =
              beat.align === 'right'
                ? 'sm:ml-auto sm:items-end sm:text-right'
                : beat.align === 'center'
                  ? 'mx-auto items-center text-center'
                  : 'mr-auto items-start text-left'

            return (
              <div
                key={beat.id}
                aria-hidden={!isActive}
                style={{
                  opacity,
                  transform: `translate3d(0, ${(1 - opacity) * 26}px, 0) scale(${
                    0.97 + opacity * 0.03
                  })`,
                }}
                className={`absolute inset-x-5 bottom-24 flex max-w-2xl flex-col transition-transform duration-150 ease-out sm:inset-x-10 ${alignmentClasses} ${
                  beat.align === 'center' ? 'sm:bottom-20' : 'sm:bottom-auto'
                }`}
              >
                <div className="mb-3 inline-flex items-center gap-2.5 rounded-full border border-[#39FF14]/35 bg-black/65 px-3.5 py-1.5 backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5 text-[#39FF14]" />
                  <span className="font-mono-tech text-[10px] font-semibold tracking-[0.26em] text-[#39FF14] uppercase">
                    {beat.indexLabel} // {beat.telemetry}
                  </span>
                </div>

                <h1 className="font-display text-5xl leading-[0.9] tracking-tight text-white drop-shadow-[0_10px_35px_rgba(0,0,0,0.95)] sm:text-7xl lg:text-8xl">
                  {beat.headline.split(' ').map((word, wIdx) => {
                    const highlight =
                      word.includes('BEAST') ||
                      word.includes('ZERO') ||
                      word.includes('FIRE') ||
                      word.includes('ATTITUDE.')
                    return (
                      <span
                        key={`${beat.id}-${wIdx}`}
                        className={highlight ? 'text-[#39FF14] neon-text-glow' : 'text-white'}
                      >
                        {word}{' '}
                      </span>
                    )
                  })}
                </h1>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-200/90 drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] sm:text-base">
                  {beat.subline}
                </p>

                {beat.showExplore && (
                  <div className="pointer-events-auto mt-6">
                    <ExploreButton label="EXPLORE FLAVORS" onClick={onExploreClick} />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Right Chapter Stepper Rail (Desktop) */}
        <aside
          aria-label="Scroll sequence chapters"
          className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
          style={{
            opacity: effectiveProgress < 0.99 ? 1 : 0.35,
          }}
        >
          {HERO_BEATS.map((beat, idx) => {
            const active = (reducedMotion ? reducedBeatIdx : resolvedBeatIndex) === idx
            return (
              <button
                key={beat.id}
                type="button"
                data-cursor="CHAPTER"
                onClick={() => {
                  if (reducedMotion) {
                    handleSelectReducedBeat(idx)
                  } else {
                    const targetP =
                      idx === 0
                        ? 0.01
                        : idx === HERO_BEATS.length - 1
                          ? 0.95
                          : (beat.startProgress + beat.endProgress) * 0.5
                    onJumpToProgress(targetP, sectionRef.current)
                  }
                }}
                className="group flex items-center gap-3 py-1 focus-visible:outline-2 focus-visible:outline-[#39FF14]"
              >
                <span
                  className={`font-mono-tech text-[10px] tracking-[0.22em] transition-all duration-300 ${
                    active
                      ? 'text-[#39FF14] opacity-100 translate-x-0'
                      : 'text-zinc-400 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                >
                  {beat.headline}
                </span>
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    active
                      ? 'w-7 bg-[#39FF14] shadow-[0_0_12px_#39FF14]'
                      : 'w-2 bg-white/30 group-hover:bg-[#39FF14]/70'
                  }`}
                />
              </button>
            )
          })}
        </aside>

        {/* Reduced Motion Chapter Switcher */}
        {reducedMotion && (
          <div className="pointer-events-auto absolute inset-x-0 bottom-20 z-30 flex flex-wrap justify-center gap-2 px-4">
            {HERO_BEATS.map((beat, idx) => (
              <button
                key={beat.id}
                type="button"
                onClick={() => handleSelectReducedBeat(idx)}
                className={`rounded-full border px-4 py-2 font-mono-tech text-[11px] tracking-widest uppercase transition-colors ${
                  reducedBeatIdx === idx
                    ? 'border-[#39FF14] bg-[#39FF14] text-black font-bold'
                    : 'border-white/20 bg-black/75 text-zinc-200 hover:border-[#39FF14]/60'
                }`}
              >
                {beat.indexLabel.split(' ')[0]} · {beat.headline}
              </button>
            ))}
          </div>
        )}

        {/* Bottom HUD Progress Bar & Scroll Cue */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 px-5 pb-5 sm:px-10 sm:pb-7">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ChevronDown
                className={`h-4 w-4 text-[#39FF14] ${
                  reducedMotion ? '' : 'animate-bounce'
                }`}
              />
              <span className="font-mono-tech text-[10px] tracking-[0.28em] text-zinc-300 uppercase">
                {reducedMotion
                  ? 'REDUCED MOTION // SELECT CHAPTER'
                  : effectiveProgress > 0.88
                    ? 'SEQUENCE COMPLETE // CONTINUE TO LINEUP'
                    : `SCROLL TO SCRUB // ${totalFrames} WEBP FRAMES`}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-1 w-28 overflow-hidden rounded-full bg-white/15 sm:w-44">
                <div
                  className="h-full bg-[#39FF14] shadow-[0_0_12px_#39FF14] transition-[width] duration-75"
                  style={{ width: `${Math.round(effectiveProgress * 100)}%` }}
                />
              </div>
              <span className="font-mono-tech w-10 text-right text-[11px] text-[#39FF14]">
                {Math.round(effectiveProgress * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
