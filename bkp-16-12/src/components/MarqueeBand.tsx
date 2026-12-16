const PRIMARY_ITEMS = [
  'UNLEASH THE BEAST',
  'ICE COLD. ZERO LIMITS.',
  'FUEL YOUR FIRE',
  'EVERY FLAVOR. ONE ATTITUDE.',
  '160MG HIGH-VOLTAGE CAFFEINE',
]

const SECONDARY_ITEMS = [
  'ORIGINAL GREEN',
  'ZERO ULTRA',
  'ULTRA FIESTA MANGO',
  'ULTRA WATERMELON',
  'ULTRA SUNRISE',
  'KHAOTIC TROPICAL',
  'ULTRA VIOLET',
]

export function MarqueeBand() {
  return (
    <section
      aria-label="Monster Energy kinetic marquee"
      className="relative z-10 overflow-hidden border-y border-[#39FF14]/20 bg-[#070907] py-6 select-none"
    >
      {/* Top Neon Strip */}
      <div className="marquee-wrapper overflow-hidden py-2">
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {[...PRIMARY_ITEMS, ...PRIMARY_ITEMS].map((text, idx) => (
            <div key={`p-${idx}`} className="flex items-center gap-8">
              <span className="font-display text-4xl tracking-wide text-white sm:text-6xl">
                {text}
              </span>
              <span className="inline-block h-3 w-3 rotate-45 bg-[#39FF14] shadow-[0_0_14px_#39FF14]" />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Reverse Mono Strip */}
      <div className="marquee-wrapper mt-2 overflow-hidden border-t border-white/5 pt-3">
        <div className="animate-marquee-reverse flex items-center gap-6 whitespace-nowrap">
          {[...SECONDARY_ITEMS, ...SECONDARY_ITEMS, ...SECONDARY_ITEMS].map((text, idx) => (
            <div key={`s-${idx}`} className="flex items-center gap-6">
              <span className="font-mono-tech text-xs tracking-[0.3em] text-[#39FF14]/85 uppercase sm:text-sm">
                {text}
              </span>
              <span className="font-mono-tech text-xs text-zinc-600">//</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
