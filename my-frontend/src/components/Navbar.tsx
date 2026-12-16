import { ExploreButton } from './ExploreButton'
import { MonsterClawLogo } from './MonsterClawLogo'

interface NavbarProps {
  onNavigate: (targetSelector: string) => void
  activeFrame: number
  totalFrames: number
}

export function Navbar({ onNavigate, activeFrame, totalFrames }: NavbarProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-6">
      <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/55 px-4 py-2.5 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.5)] sm:px-6">
        {/* Brand */}
        <button
          type="button"
          data-cursor="HOME"
          onClick={() => onNavigate('#hero-sequence')}
          className="group flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#39FF14]"
        >
          <MonsterClawLogo className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
          <div className="leading-none">
            <span className="font-display block text-lg tracking-wider text-white">
              MONSTER
            </span>
            <span className="font-mono-tech block text-[9px] tracking-[0.34em] text-[#39FF14]">
              ENERGY
            </span>
          </div>
        </button>

        {/* Nav Links */}
        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {[
            { label: 'SEQUENCE', href: '#hero-sequence' },
            { label: 'TELEMETRY', href: '#telemetry' },
            { label: 'FLAVORS', href: '#flavors' },
          ].map((item) => (
            <button
              key={item.href}
              type="button"
              data-cursor="JUMP"
              onClick={() => onNavigate(item.href)}
              className="font-mono-tech text-[11px] tracking-[0.22em] text-zinc-300 transition-colors hover:text-[#39FF14] focus-visible:outline-2 focus-visible:outline-[#39FF14]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Frame Telemetry + Explore CTA */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-[#39FF14]/25 bg-[#0b110a]/80 px-3 py-1.5 font-mono-tech text-[10px] tracking-widest text-zinc-300 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#39FF14] shadow-[0_0_8px_#39FF14]" />
            <span>
              FRM {String(activeFrame + 1).padStart(3, '0')}/
              {String(totalFrames).padStart(3, '0')}
            </span>
          </div>

          <ExploreButton
            label="EXPLORE"
            variant="outline"
            onClick={() => onNavigate('#flavors')}
            className="!px-4 !py-2 !text-[11px]"
          />
        </div>
      </div>
    </header>
  )
}
