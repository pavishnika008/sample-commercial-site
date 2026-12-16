import type { MonsterFlavor } from '../data/flavors'
import { MonsterClawLogo } from './MonsterClawLogo'

interface MonsterCanArtProps {
  flavor: MonsterFlavor
  isVisible: boolean
}

export function MonsterCanArt({ flavor, isVisible }: MonsterCanArtProps) {
  if (!isVisible) {
    return (
      <div
        aria-hidden="true"
        className="mx-auto h-52 w-24 animate-pulse rounded-2xl bg-white/5"
      />
    )
  }

  return (
    <div className="relative mx-auto flex h-56 w-28 items-center justify-center select-none">
      {/* Colored backlight behind can */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 bottom-4 rounded-full blur-2xl transition-opacity duration-500"
        style={{ backgroundColor: flavor.glowRgba }}
      />

      {/* Metallic Cylinder Can Body */}
      <div
        className="relative flex h-52 w-[92px] flex-col items-center justify-between overflow-hidden rounded-[18px] border border-white/20 shadow-[0_24px_45px_rgba(0,0,0,0.85)]"
        style={{
          background: `linear-gradient(90deg, ${flavor.canSecondary} 0%, ${flavor.canPrimary} 36%, ${flavor.canPrimary} 64%, #030303 100%)`,
        }}
      >
        {/* Brushed Aluminum Top Rim & Pull Tab */}
        <div className="relative h-4 w-full bg-gradient-to-b from-zinc-200 via-zinc-400 to-zinc-700 shadow-inner">
          <div className="mx-auto mt-0.5 h-1.5 w-10 rounded-full bg-zinc-900/45" />
        </div>

        {/* Specular vertical cylinder highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 w-4 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
        />

        {/* Top neck label */}
        <div className="mt-1 text-center">
          <span
            className="font-mono-tech block text-[7px] font-bold tracking-[0.24em] uppercase opacity-85"
            style={{ color: flavor.clawColor }}
          >
            {flavor.series.replace(' SERIES', '')}
          </span>
        </div>

        {/* Center Monster Claw */}
        <div className="relative my-auto flex flex-col items-center">
          <MonsterClawLogo
            color={flavor.clawColor}
            className="h-20 w-20 drop-shadow-[0_0_12px_rgba(0,0,0,0.55)]"
          />
          <span
            className="font-display mt-1 text-[11px] tracking-[0.14em]"
            style={{ color: flavor.clawColor }}
          >
            MONSTER
          </span>
          <span
            className="font-mono-tech text-[6px] tracking-[0.3em] opacity-80"
            style={{ color: flavor.clawColor }}
          >
            ENERGY
          </span>
        </div>

        {/* Condensation droplet sparkles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'radial-gradient(circle at 24% 30%, rgba(255,255,255,0.7) 1px, transparent 1.5px), radial-gradient(circle at 72% 48%, rgba(255,255,255,0.6) 1px, transparent 1.5px), radial-gradient(circle at 38% 74%, rgba(255,255,255,0.55) 1.2px, transparent 1.8px), radial-gradient(circle at 66% 22%, rgba(255,255,255,0.6) 0.9px, transparent 1.4px)',
          }}
        />

        {/* Bottom Aluminum Rim */}
        <div className="h-2.5 w-full bg-gradient-to-t from-zinc-400 via-zinc-600 to-zinc-900" />
      </div>
    </div>
  )
}
