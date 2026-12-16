import { useEffect, useState } from 'react';

interface LoadingScreenProps {
  progress: number;
  firstFrameReady: boolean;
  isDone: boolean;
  totalFrames: number;
  isMobile: boolean;
}

export function LoadingScreen({
  progress,
  firstFrameReady,
  isDone,
  totalFrames,
  isMobile,
}: LoadingScreenProps) {
  const [shouldRender, setShouldRender] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!isDone) return;
    const t1 = setTimeout(() => setExiting(true), 180);
    const t2 = setTimeout(() => setShouldRender(false), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [isDone]);

  if (!shouldRender) return null;

  const paddedPct = String(Math.min(100, Math.max(0, progress))).padStart(3, '0');
  const firstFramePath = `/frames/${isMobile ? 'mobile' : 'desktop'}/frame_0001.webp`;

  return (
    <div
      aria-hidden={exiting}
      className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#09090b] concrete-grain transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        exiting ? 'opacity-0 pointer-events-none scale-[1.02]' : 'opacity-100'
      }`}
    >
      {/* Subtle architectural grid */}
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-80" />

      {/* Instant first-frame preview aperture behind subtle concrete scrim */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          firstFrameReady ? 'opacity-20' : 'opacity-0'
        }`}
      >
        <img
          src={firstFramePath}
          alt=""
          className="h-full w-full object-cover grayscale contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-[#09090b]/75 to-[#09090b]/90" />
      </div>

      {/* Top HUD bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2.5 w-2.5 bg-[#e89b3c] shadow-[0_0_12px_#e89b3c]" />
          <span className="font-mono text-xs tracking-[0.24em] text-[#b8b6af] uppercase">
            HALDEN // ARCHITECTURAL SEQUENCE
          </span>
        </div>
        <span className="font-mono text-xs tracking-[0.2em] text-[#7c808b] uppercase">
          {isMobile ? 'MOBILE 120F' : 'STUDIO 240F'}
        </span>
      </div>

      {/* Center focal architectural display */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
        <div className="mb-6 flex items-center gap-4">
          <div className="h-px w-10 bg-white/15 md:w-20" />
          <span className="font-mono text-[11px] tracking-[0.32em] text-[#e89b3c] uppercase">
            INITIALIZING STRUCTURAL CANVAS
          </span>
          <div className="h-px w-10 bg-white/15 md:w-20" />
        </div>

        <h1 className="font-display text-6xl font-extrabold tracking-[0.14em] text-[#e6e4dd] uppercase sm:text-8xl">
          HALDEN
        </h1>

        <p className="mt-2 font-mono text-xs tracking-[0.24em] text-[#7c808b] uppercase">
          {firstFrameReady
            ? 'FRAME 001 LOCKED // STREAMING SEQUENCE BUFFER'
            : 'ESTABLISHING BEDROCK FRAME'}
        </p>

        {/* Concrete & Amber Progress Bar */}
        <div className="mt-10 w-full max-w-md">
          <div className="mb-3 flex items-end justify-between">
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#7c808b] uppercase">
              BUFFER INTEGRITY ({totalFrames} WEBP)
            </span>
            <span className="font-display text-4xl font-bold tracking-wider text-[#e89b3c] tabular-nums">
              {paddedPct}%
            </span>
          </div>

          <div className="relative h-2 w-full overflow-hidden border border-white/15 bg-[#17181d]">
            <div
              className="h-full bg-gradient-to-r from-[#b56514] via-[#e89b3c] to-[#f7be6d] transition-[width] duration-150 ease-out shadow-[0_0_16px_rgba(232,155,60,0.65)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Drafting tick ruler */}
          <div className="mt-2 flex justify-between font-mono text-[10px] text-[#7c808b]/70">
            <span>000</span>
            <span>025</span>
            <span>055</span>
            <span>080</span>
            <span>100</span>
          </div>
        </div>
      </div>

      {/* Bottom status */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-6 py-4 font-mono text-[11px] tracking-[0.2em] text-[#7c808b] uppercase md:px-12">
        <span>CONCRETE · STEEL · LIGHT</span>
        <span className="text-[#b8b6af]">
          {firstFrameReady ? 'FIRST FRAME READY' : 'PRE-RENDERING...'}
        </span>
      </div>
    </div>
  );
}
