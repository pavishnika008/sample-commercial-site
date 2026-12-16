import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Compass, Layers } from 'lucide-react';
import { HERO_PHASES } from '../data/haldenData';

gsap.registerPlugin(ScrollTrigger);

interface HeroCanvasScrubProps {
  totalFrames: number;
  firstFrameReady: boolean;
  backgroundLoadedCount: number;
  isMobile: boolean;
  reducedMotion: boolean;
  getFrame: (index: number) => HTMLImageElement | null;
  onScrollProgressChange: (progress: number) => void;
  onJumpToPortfolio: () => void;
  onJumpToProgress: (sectionElement: HTMLElement, targetRatio: number) => void;
}

function getPhaseIndexForProgress(progress: number): number {
  if (progress < 0.25) return 0;
  if (progress < 0.55) return 1;
  if (progress < 0.8) return 2;
  return 3;
}

function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  const imgW = img.naturalWidth || img.width;
  const imgH = img.naturalHeight || img.height;
  if (!imgW || !imgH) return;

  const canvasRatio = canvasWidth / canvasHeight;
  const imgRatio = imgW / imgH;

  let drawW: number;
  let drawH: number;
  let offsetX = 0;
  let offsetY = 0;

  if (canvasRatio > imgRatio) {
    drawW = canvasWidth;
    drawH = canvasWidth / imgRatio;
    offsetY = (canvasHeight - drawH) * 0.5;
  } else {
    drawH = canvasHeight;
    drawW = canvasHeight * imgRatio;
    offsetX = (canvasWidth - drawW) * 0.5;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

export function HeroCanvasScrub({
  totalFrames,
  firstFrameReady,
  backgroundLoadedCount,
  isMobile,
  reducedMotion,
  getFrame,
  onScrollProgressChange,
  onJumpToPortfolio,
  onJumpToProgress,
}: HeroCanvasScrubProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollCueRef = useRef<HTMLDivElement | null>(null);

  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  const [heroProgress, setHeroProgress] = useState(0);
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const [currentFrameDisplay, setCurrentFrameDisplay] = useState(1);

  const renderFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const img = getFrame(frameIndex);
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      drawImageCover(ctx, img, width, height);
      ctx.restore();
    },
    [getFrame]
  );

  // Instant first-frame draw & resize redraw
  useEffect(() => {
    if (!firstFrameReady) return;
    renderFrame(currentFrameRef.current);

    const onResize = () => renderFrame(currentFrameRef.current);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [firstFrameReady, renderFrame]);

  // Progressive lazy-load refresh: if background frames finish decoding, redraw current frame cleanly
  useEffect(() => {
    if (!firstFrameReady) return;
    renderFrame(currentFrameRef.current);
  }, [backgroundLoadedCount, firstFrameReady, renderFrame]);

  // GSAP ScrollTrigger scrubbing (disabled when prefers-reduced-motion is active)
  useEffect(() => {
    if (reducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.35,
          onUpdate: (self) => {
            const p = self.progress;
            const nextFrame = Math.min(
              totalFrames - 1,
              Math.max(0, Math.round(p * (totalFrames - 1)))
            );

            if (nextFrame !== currentFrameRef.current) {
              currentFrameRef.current = nextFrame;
              setCurrentFrameDisplay(nextFrame + 1);

              if (rafRef.current !== null) {
                cancelAnimationFrame(rafRef.current);
              }
              rafRef.current = requestAnimationFrame(() => {
                renderFrame(nextFrame);
              });
            }

            setHeroProgress(p);
            onScrollProgressChange(p);

            const phaseIdx = getPhaseIndexForProgress(p);
            setActivePhaseIndex((prev) => (prev === phaseIdx ? prev : phaseIdx));
          },
        },
      });

      // Timeline normalized to 100 units matching 0% -> 100% scroll progress
      const [p0, p1, p2, p3] = phaseRefs.current;

      if (scrollCueRef.current) {
        tl.to(scrollCueRef.current, { opacity: 0, y: 12, duration: 5 }, 0);
      }

      if (p0) {
        tl.set(p0, { opacity: 1, y: 0 }, 0);
        tl.to(p0, { opacity: 0, y: -26, duration: 4 }, 21);
      }

      if (p1) {
        tl.fromTo(
          p1,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 4 },
          24.5
        );
        tl.to(p1, { opacity: 0, y: -26, duration: 4 }, 51);
      }

      if (p2) {
        tl.fromTo(
          p2,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 4 },
          55
        );
        tl.to(p2, { opacity: 0, y: -26, duration: 4 }, 76);
      }

      if (p3) {
        tl.fromTo(
          p3,
          { opacity: 0, y: 32 },
          { opacity: 1, y: 0, duration: 4 },
          80
        );
        // Anchor timeline end precisely at 100
        tl.to(p3, { opacity: 1, duration: 16 }, 84);
      }
    }, sectionRef);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      ctx.revert();
    };
  }, [totalFrames, reducedMotion, renderFrame, onScrollProgressChange]);

  const handlePhaseSelect = (idx: number) => {
    const midpoint =
      idx === 0
        ? 0.08
        : idx === 1
          ? 0.38
          : idx === 2
            ? 0.67
            : 0.92;

    if (reducedMotion) {
      const targetFrame = Math.round(midpoint * (totalFrames - 1));
      currentFrameRef.current = targetFrame;
      setCurrentFrameDisplay(targetFrame + 1);
      setActivePhaseIndex(idx);
      setHeroProgress(midpoint);
      onScrollProgressChange(midpoint);
      renderFrame(targetFrame);
      return;
    }

    if (sectionRef.current) {
      onJumpToProgress(sectionRef.current, midpoint);
    }
  };

  const activePhase = HERO_PHASES[activePhaseIndex] ?? HERO_PHASES[0];
  const pctDisplay = String(Math.round(heroProgress * 100)).padStart(3, '0');
  const frameDisplay = String(currentFrameDisplay).padStart(3, '0');

  return (
    <section
      id="hero-sequence"
      ref={sectionRef}
      aria-label="HALDEN Construction Evolution Sequence"
      className={`relative w-full bg-[#09090b] ${
        reducedMotion ? 'h-screen min-h-[680px]' : 'h-[500vh]'
      }`}
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#09090b]">
        {/* HTML Canvas Rendering WebP Sequence */}
        <canvas
          ref={canvasRef}
          className="block h-full w-full object-cover"
          aria-hidden="true"
        />

        {/* Subtle Architectural Drafting Grid + Editorial Contrast Vignettes */}
        <div className="pointer-events-none absolute inset-0 arch-grid opacity-45" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#09090b]/85 via-[#09090b]/35 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#09090b] via-[#09090b]/60 to-transparent" />

        {/* Architectural Corner Registration Marks */}
        <div className="pointer-events-none absolute top-20 left-5 hidden h-5 w-5 border-t border-l border-[#e89b3c]/50 md:left-10 md:block" />
        <div className="pointer-events-none absolute top-20 right-5 hidden h-5 w-5 border-t border-r border-[#e89b3c]/50 md:right-10 md:block" />

        {/* Phase Editorial Overlays */}
        <div className="pointer-events-none absolute inset-0 mx-auto max-w-7xl px-5 md:px-10">
          {HERO_PHASES.map((phase, idx) => {
            const isVisibleReduced = reducedMotion && activePhaseIndex === idx;
            const alignmentClasses =
              phase.align === 'right'
                ? 'top-24 right-5 left-5 md:top-28 md:right-10 md:left-auto md:max-w-lg md:text-right'
                : phase.align === 'bottom-left'
                  ? 'bottom-32 left-5 right-5 md:bottom-36 md:left-10 md:right-auto md:max-w-xl'
                  : 'top-24 left-5 right-5 md:top-28 md:left-10 md:right-auto md:max-w-xl';

            return (
              <div
                key={phase.id}
                ref={(el) => {
                  phaseRefs.current[idx] = el;
                }}
                style={{
                  opacity: reducedMotion ? (isVisibleReduced ? 1 : 0) : idx === 0 ? 1 : 0,
                }}
                className={`absolute ${alignmentClasses} transition-none`}
              >
                <div
                  className={`hud-glass-amber relative overflow-hidden p-5 md:p-7 ${
                    phase.align === 'right'
                      ? 'border-r-2 border-r-[#e89b3c]'
                      : 'border-l-2 border-l-[#e89b3c]'
                  }`}
                >
                  {/* Top Meta Tag */}
                  <div
                    className={`mb-3 flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#e89b3c] uppercase ${
                      phase.align === 'right' ? 'md:justify-end' : ''
                    }`}
                  >
                    <span>
                      PHASE {phase.code} // {phase.label}
                    </span>
                    <span className="text-[#7c808b]">
                      [{Math.round(phase.range[0] * 100)}%–{Math.round(phase.range[1] * 100)}%]
                    </span>
                  </div>

                  {/* Bold Condensed Display Headline */}
                  <h2 className="font-display text-4xl font-extrabold leading-[0.94] tracking-[0.04em] text-[#e6e4dd] uppercase sm:text-5xl md:text-6xl">
                    {phase.headline}
                  </h2>

                  {/* Technical Sans-Serif Subline */}
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-[#b8b6af] md:text-[15px]">
                    {phase.subline}
                  </p>

                  {/* Phase Telemetry Strip */}
                  <div
                    className={`mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3 font-mono text-[10px] tracking-[0.18em] text-[#7c808b] uppercase ${
                      phase.align === 'right' ? 'md:justify-end' : ''
                    }`}
                  >
                    <span>
                      ELEV:{' '}
                      <strong className="font-medium text-[#e6e4dd]">
                        {phase.telemetry.elevation}
                      </strong>
                    </span>
                    <span>
                      {phase.telemetry.metricLabel}:{' '}
                      <strong className="font-medium text-[#f7be6d]">
                        {phase.telemetry.metricValue}
                      </strong>
                    </span>
                  </div>

                  {/* Interactive CTA appears during completion phase */}
                  {idx === 3 && (
                    <div className="pointer-events-auto mt-5">
                      <button
                        type="button"
                        onClick={onJumpToPortfolio}
                        data-magnetic
                        className="group inline-flex items-center gap-2.5 border border-[#e89b3c] bg-[#e89b3c] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#09090b] uppercase transition-all hover:bg-[#f7be6d] hover:shadow-[0_0_26px_rgba(232,155,60,0.5)]"
                      >
                        <span>Explore Developments</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Initial Scroll Cue */}
        {!reducedMotion && (
          <div
            ref={scrollCueRef}
            className="pointer-events-none absolute bottom-28 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2 md:bottom-32"
          >
            <div className="hud-glass flex items-center gap-2.5 rounded-full px-4 py-1.5 font-mono text-[10px] tracking-[0.26em] text-[#e6e4dd] uppercase">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#e89b3c]" />
              <span>Scroll To Construct</span>
            </div>
          </div>
        )}

        {/* Persistent Bottom Glassmorphic HUD Bar */}
        <div className="absolute right-0 bottom-0 left-0 z-30 px-4 pb-4 md:px-8 md:pb-6">
          <div className="hud-glass mx-auto max-w-7xl px-4 py-3 md:px-6">
            {/* Segmented Progress Bar */}
            <div className="mb-3 grid grid-cols-4 gap-1.5">
              {HERO_PHASES.map((phase, idx) => {
                const [start, end] = phase.range;
                const localRatio = Math.max(
                  0,
                  Math.min(1, (heroProgress - start) / (end - start))
                );
                const isActive = activePhaseIndex === idx;

                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => handlePhaseSelect(idx)}
                    data-magnetic
                    aria-label={`Jump to ${phase.label}`}
                    className="group relative flex flex-col gap-1.5 text-left focus:outline-none"
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.16em] uppercase md:text-[10px]">
                      <span
                        className={`transition-colors ${
                          isActive
                            ? 'text-[#f7be6d]'
                            : 'text-[#7c808b] group-hover:text-[#e6e4dd]'
                        }`}
                      >
                        <span className="hidden sm:inline">{phase.code} // </span>
                        {phase.label}
                      </span>
                    </div>
                    <div className="h-1 w-full overflow-hidden bg-white/10">
                      <div
                        className={`h-full transition-colors ${
                          isActive ? 'bg-[#e89b3c]' : 'bg-[#e89b3c]/60'
                        }`}
                        style={{
                          width: `${
                            reducedMotion
                              ? isActive
                                ? 100
                                : 0
                              : localRatio * 100
                          }%`,
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Telemetry Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] tracking-[0.18em] text-[#7c808b] uppercase md:text-[11px]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5 text-[#b8b6af]">
                  <Compass className="h-3.5 w-3.5 text-[#e89b3c]" />
                  <span>{activePhase.telemetry.sector}</span>
                </span>
                <span className="hidden items-center gap-1.5 md:inline-flex">
                  <Layers className="h-3.5 w-3.5 text-[#7c808b]" />
                  <span>{isMobile ? '120F ADAPTIVE' : '240F MASTER'}</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="tabular-nums">
                  FRAME{' '}
                  <strong className="text-[#e6e4dd]">{frameDisplay}</strong>/
                  {String(totalFrames).padStart(3, '0')}
                </span>
                <span className="border-l border-white/15 pl-4 text-[#e89b3c] tabular-nums">
                  {pctDisplay}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
