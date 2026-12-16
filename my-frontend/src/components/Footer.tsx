import { ArrowUp, ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (targetId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative border-t border-white/10 bg-[#09090b] py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 arch-grid opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center border border-[#e89b3c]/50 bg-[#14151a]">
                <span className="h-2.5 w-2.5 bg-[#e89b3c]" />
              </span>
              <span className="font-display text-3xl font-extrabold tracking-[0.16em] text-[#e6e4dd] uppercase">
                HALDEN
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#7c808b]">
              Architectural development group engineering institutional
              commercial towers, luxury retail podiums, and transit-anchored
              urban districts.
            </p>
          </div>

          {/* Index Column */}
          <div className="md:col-span-3">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#e89b3c] uppercase">
              INDEX
            </span>
            <ul className="mt-4 space-y-2.5 font-mono text-xs tracking-[0.16em] text-[#b8b6af] uppercase">
              {[
                { id: 'hero-sequence', label: '01 / Construction Sequence' },
                { id: 'portfolio', label: '02 / Portfolio Typologies' },
                { id: 'milestones', label: '03 / Delivery Telemetry' },
                { id: 'specifications', label: '04 / Blueprint Specs' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    data-magnetic
                    className="transition-colors hover:text-[#e89b3c]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Coordinates & Action */}
          <div className="flex flex-col justify-between md:col-span-4 md:items-end md:text-right">
            <div>
              <span className="font-mono text-[11px] tracking-[0.22em] text-[#e89b3c] uppercase">
                HEADQUARTERS
              </span>
              <p className="mt-3 font-mono text-xs leading-relaxed tracking-[0.14em] text-[#b8b6af] uppercase">
                400 MERIDIAN PLAZA, SUITE 5200
                <br />
                40.7128° N · 74.0060° W
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                data-magnetic
                className="inline-flex items-center gap-2 border border-[#e89b3c]/60 bg-[#e89b3c]/10 px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#f7be6d] uppercase transition-colors hover:bg-[#e89b3c] hover:text-[#09090b]"
              >
                <span>Explore Developments</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('hero-sequence')}
                data-magnetic
                aria-label="Back to top"
                className="inline-flex items-center gap-2 border border-white/15 bg-[#121318] px-4 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#b8b6af] uppercase transition-colors hover:border-[#e89b3c] hover:text-[#e89b3c]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Ground Zero</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[11px] tracking-[0.18em] text-[#7c808b] uppercase sm:flex-row sm:items-center">
          <span>© 2026 HALDEN REAL ESTATE GROUP. ALL RIGHTS RESERVED.</span>
          <span>CONCRETE · STEEL · SUNSET AMBER</span>
        </div>
      </div>
    </footer>
  );
}
