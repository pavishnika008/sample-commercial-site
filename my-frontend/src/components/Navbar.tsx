import { ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  scrollProgress: number;
  onNavigate: (targetId: string) => void;
}

export function Navbar({ scrollProgress, onNavigate }: NavbarProps) {
  const pct = Math.round(scrollProgress * 100);

  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 py-3 md:px-8 md:py-4">
      <nav
        aria-label="Primary Navigation"
        className="hud-glass mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 md:px-6"
      >
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('hero-sequence')}
          data-magnetic
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-white/20 bg-[#17181d] transition-colors group-hover:border-[#e89b3c]">
            <span className="h-2 w-2 bg-[#e89b3c]" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-xl font-extrabold leading-none tracking-[0.18em] text-[#e6e4dd] uppercase">
              HALDEN
            </span>
            <span className="font-mono text-[9px] tracking-[0.24em] text-[#7c808b] uppercase">
              URBAN DEVELOPMENTS
            </span>
          </div>
        </button>

        {/* Center Nav Links */}
        <div className="hidden items-center gap-8 md:flex">
          {[
            { id: 'hero-sequence', label: 'Sequence' },
            { id: 'portfolio', label: 'Portfolio' },
            { id: 'milestones', label: 'Milestones' },
            { id: 'specifications', label: 'Blueprints' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              data-magnetic
              className="font-mono text-xs tracking-[0.2em] text-[#b8b6af] uppercase transition-colors hover:text-[#e89b3c]"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right HUD Telemetry & CTA */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="hidden items-center gap-2 border-r border-white/10 pr-4 font-mono text-[11px] text-[#7c808b] sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e89b3c]" />
            <span className="tabular-nums">ELEV {String(pct).padStart(3, '0')}%</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            data-magnetic
            className="inline-flex items-center gap-1.5 border border-[#e89b3c]/50 bg-[#e89b3c]/10 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.16em] text-[#f7be6d] uppercase transition-all hover:border-[#e89b3c] hover:bg-[#e89b3c] hover:text-[#09090b]"
          >
            <span>Developments</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </nav>
    </header>
  );
}
