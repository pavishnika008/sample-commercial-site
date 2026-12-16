import { useEffect, useState } from 'react'
import { MonsterClawLogo } from './MonsterClawLogo'

interface LoadingScreenProps {
  progress: number
  isComplete: boolean
  firstFrameReady: boolean
  loadedCount: number
  totalFrames: number
}

export function LoadingScreen({
  progress,
  isComplete,
  firstFrameReady,
  loadedCount,
  totalFrames,
}: LoadingScreenProps) {
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    if (!isComplete) return
    const timer = window.setTimeout(() => {
      setDismissed(true)
    }, 380)
    return () => window.clearTimeout(timer)
  }, [isComplete])

  if (dismissed) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Monster Energy sequence ${progress}%`}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center transition-all duration-500 ${
        isComplete
          ? 'pointer-events-none opacity-0 scale-[1.02]'
          : 'opacity-100 scale-100'
      } ${firstFrameReady ? 'bg-[#050505]/78 backdrop-blur-md' : 'bg-[#050505]'}`}
    >
      {/* Ambient neon radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(57, 255, 20, 0.16) 0%, rgba(5, 5, 5, 0.85) 55%, #050505 100%)',
        }}
      />

      <div className="relative z-10 flex w-full max-w-md flex-col items-center px-6 text-center">
        {/* Pulsing Claw Emblem */}
        <div className="relative mb-6 flex items-center justify-center">
          <div className="absolute h-24 w-24 rounded-full bg-[#39FF14]/20 blur-2xl animate-pulse" />
          <MonsterClawLogo
            className="relative h-16 w-16 drop-shadow-[0_0_24px_rgba(57,255,20,0.8)]"
            color="#39FF14"
          />
        </div>

        <p className="font-mono-tech mb-2 text-[11px] tracking-[0.36em] text-[#39FF14] uppercase">
          {firstFrameReady ? 'FIRST FRAME LOCKED // BUFFERING SEQUENCE' : 'INITIALIZING HIGH-VOLTAGE SEQUENCE'}
        </p>

        {/* Big Percentage Readout */}
        <div className="font-display mb-5 text-7xl leading-none tracking-tight text-white sm:text-8xl neon-text-glow">
          {String(progress).padStart(2, '0')}
          <span className="text-[#39FF14]">%</span>
        </div>

        {/* Progress Bar */}
        <div className="relative h-2 w-full overflow-hidden rounded-full border border-[#39FF14]/30 bg-black/80">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1d7a0a] via-[#39FF14] to-[#a6ff4d] transition-[width] duration-150 ease-out shadow-[0_0_18px_rgba(57,255,20,0.9)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Frame Telemetry */}
        <div className="mt-4 flex w-full items-center justify-between font-mono-tech text-[11px] tracking-widest text-zinc-400">
          <span>FRAMES // {loadedCount}/{totalFrames}</span>
          <span className="text-[#39FF14]">24 FPS WEBP</span>
        </div>
      </div>
    </div>
  )
}
