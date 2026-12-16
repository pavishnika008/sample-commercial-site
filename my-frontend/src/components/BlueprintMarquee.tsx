import { BLUEPRINT_SPEC_ROW_A, BLUEPRINT_SPEC_ROW_B } from '../data/haldenData';

interface BlueprintMarqueeProps {
  reducedMotion: boolean;
}

export function BlueprintMarquee({ reducedMotion }: BlueprintMarqueeProps) {
  const rowA = reducedMotion
    ? BLUEPRINT_SPEC_ROW_A
    : [...BLUEPRINT_SPEC_ROW_A, ...BLUEPRINT_SPEC_ROW_A];
  const rowB = reducedMotion
    ? BLUEPRINT_SPEC_ROW_B
    : [...BLUEPRINT_SPEC_ROW_B, ...BLUEPRINT_SPEC_ROW_B];

  return (
    <section
      id="specifications"
      aria-label="Architectural Blueprint Specifications"
      className="marquee-wrapper relative overflow-hidden border-t border-b border-white/10 bg-[#09090b] py-16 md:py-20"
    >
      <div className="pointer-events-none absolute inset-0 arch-grid-fine opacity-70" />

      <div className="relative z-10 mx-auto mb-10 max-w-7xl px-5 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.24em] text-[#e89b3c] uppercase">
            <span className="inline-block h-2 w-2 bg-[#e89b3c]" />
            <span>BLUEPRINT // STRUCTURAL SPECIFICATION STREAM</span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#7c808b] uppercase">
            {reducedMotion
              ? 'STATIC ENGINEERING INDEX'
              : 'HOVER TO PAUSE TELEMETRY'}
          </span>
        </div>
      </div>

      {/* Row A */}
      <div className="relative z-10 overflow-hidden">
        <div
          className={`flex w-max items-center gap-4 px-5 ${
            reducedMotion ? 'flex-wrap justify-center w-full' : 'animate-marquee'
          }`}
        >
          {rowA.map((item, idx) => (
            <div
              key={`${item.code}-${idx}`}
              className="flex shrink-0 items-center gap-4 border border-white/10 bg-[#121318]/90 px-5 py-3.5 backdrop-blur-sm transition-colors hover:border-[#e89b3c]/50"
            >
              <span className="border border-[#e89b3c]/40 bg-[#e89b3c]/10 px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-[#f7be6d]">
                {item.code}
              </span>
              <span className="font-display text-xl font-bold tracking-[0.08em] text-[#e6e4dd] uppercase md:text-2xl">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row B */}
      <div className="relative z-10 mt-4 overflow-hidden">
        <div
          className={`flex w-max items-center gap-4 px-5 ${
            reducedMotion
              ? 'flex-wrap justify-center w-full'
              : 'animate-marquee-reverse'
          }`}
        >
          {rowB.map((item, idx) => (
            <div
              key={`${item.code}-${idx}`}
              className="flex shrink-0 items-center gap-4 border border-white/10 bg-[#17181d]/80 px-5 py-3 backdrop-blur-sm transition-colors hover:border-[#e89b3c]/50"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#7c808b]">
                [{item.code}]
              </span>
              <span className="font-mono text-xs tracking-[0.16em] text-[#b8b6af] uppercase md:text-sm">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
