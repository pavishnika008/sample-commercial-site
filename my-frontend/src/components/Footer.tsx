import { ArrowUp } from 'lucide-react'
import { MonsterClawLogo } from './MonsterClawLogo'

interface FooterProps {
  onBackToTop: () => void
  onNavigate: (selector: string) => void
}

export function Footer({ onBackToTop, onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[#39FF14]/20 bg-[#040504] py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:flex-row sm:items-center sm:px-10">
        <div className="flex items-center gap-3.5">
          <MonsterClawLogo className="h-9 w-9" />
          <div>
            <p className="font-display text-xl tracking-wider text-white">
              MONSTER ENERGY <span className="text-[#39FF14]">// SHOWCASE</span>
            </p>
            <p className="font-mono-tech text-[10px] tracking-[0.22em] text-zinc-500 uppercase">
              INTERACTIVE SCROLL EXPERIENCE · REACT · GSAP · LENIS
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <button
            type="button"
            data-cursor="JUMP"
            onClick={() => onNavigate('#hero-sequence')}
            className="font-mono-tech text-[11px] tracking-[0.2em] text-zinc-400 transition-colors hover:text-[#39FF14]"
          >
            SEQUENCE
          </button>
          <button
            type="button"
            data-cursor="JUMP"
            onClick={() => onNavigate('#telemetry')}
            className="font-mono-tech text-[11px] tracking-[0.2em] text-zinc-400 transition-colors hover:text-[#39FF14]"
          >
            TELEMETRY
          </button>
          <button
            type="button"
            data-cursor="JUMP"
            onClick={() => onNavigate('#flavors')}
            className="font-mono-tech text-[11px] tracking-[0.2em] text-zinc-400 transition-colors hover:text-[#39FF14]"
          >
            FLAVORS
          </button>

          <button
            type="button"
            data-cursor="TOP"
            onClick={onBackToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-full border border-[#39FF14]/40 bg-[#39FF14]/10 px-4 py-2 font-mono-tech text-[10px] font-bold tracking-[0.22em] text-[#39FF14] transition-all hover:bg-[#39FF14] hover:text-black"
          >
            <span>TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/5 px-5 pt-6 sm:px-10">
        <p className="font-mono-tech text-[10px] tracking-[0.18em] text-zinc-600">
          UNLEASH THE BEAST. FAN-CONCEPT INTERACTIVE PRODUCT SHOWCASE. ALL TRADEMARKS BELONG TO
          THEIR RESPECTIVE OWNERS.
        </p>
      </div>
    </footer>
  )
}
