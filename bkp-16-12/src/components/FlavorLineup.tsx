import { useMemo, useState } from 'react'
import { Flame, Sparkles } from 'lucide-react'
import { MONSTER_FLAVORS, type MonsterFlavor } from '../data/flavors'
import { FlavorCard3D } from './FlavorCard3D'

interface FlavorLineupProps {
  reducedMotion: boolean
}

const SERIES_FILTERS = ['ALL', 'CLASSIC', 'ULTRA', 'JUICE'] as const
type SeriesFilter = (typeof SERIES_FILTERS)[number]

export function FlavorLineup({ reducedMotion }: FlavorLineupProps) {
  const [filter, setFilter] = useState<SeriesFilter>('ALL')
  const [selectedFlavor, setSelectedFlavor] = useState<MonsterFlavor>(MONSTER_FLAVORS[0])

  const filteredFlavors = useMemo(() => {
    if (filter === 'ALL') return MONSTER_FLAVORS
    return MONSTER_FLAVORS.filter((f) => f.series.startsWith(filter))
  }, [filter])

  return (
    <section
      id="flavors"
      className="relative z-10 overflow-hidden border-t border-white/10 bg-[#050505] py-24 sm:py-32"
    >
      {/* Dynamic Colored Ambient Backdrop matching Selected Flavor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[52rem] -translate-x-1/2 rounded-full blur-[150px] transition-colors duration-700"
        style={{ backgroundColor: selectedFlavor.glowRgba, opacity: 0.3 }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
        {/* Header + Series Filter */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#39FF14]/35 bg-[#39FF14]/10 px-3 py-1">
              <Sparkles className="h-3.5 w-3.5 text-[#39FF14]" />
              <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#39FF14] uppercase">
                07 SIGNATURE EDITIONS
              </span>
            </div>
            <h2 className="font-display text-5xl leading-[0.94] text-white sm:text-6xl">
              EVERY FLAVOR.{' '}
              <span className="text-[#39FF14] neon-text-glow">ONE ATTITUDE.</span>
            </h2>
          </div>

          {/* Series Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter Monster flavors by series"
            className="flex flex-wrap gap-2"
          >
            {SERIES_FILTERS.map((item) => {
              const active = filter === item
              return (
                <button
                  key={item}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  data-cursor="FILTER"
                  onClick={() => setFilter(item)}
                  className={`rounded-full border px-4 py-2 font-mono-tech text-[11px] font-bold tracking-[0.2em] transition-all ${
                    active
                      ? 'border-[#39FF14] bg-[#39FF14] text-black shadow-[0_0_20px_rgba(57,255,20,0.4)]'
                      : 'border-white/15 bg-white/5 text-zinc-300 hover:border-[#39FF14]/50 hover:text-white'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>

        {/* Active Flavor Spotlight Inspector */}
        <div
          className="mb-12 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-3xl border bg-[#0b0d0b]/90 p-6 backdrop-blur-xl transition-all duration-500 sm:p-8 lg:grid-cols-12"
          style={{
            borderColor: `${selectedFlavor.accent}55`,
            boxShadow: `0 0 50px -20px ${selectedFlavor.glowRgba}`,
          }}
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="font-mono-tech rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.24em] text-black"
                style={{ backgroundColor: selectedFlavor.accent }}
              >
                ACTIVE SELECTION // {selectedFlavor.code}
              </span>
              <span className="font-mono-tech text-[11px] tracking-[0.22em] text-zinc-400">
                {selectedFlavor.series}
              </span>
            </div>

            <h3 className="font-display mt-4 text-4xl text-white sm:text-5xl">
              {selectedFlavor.name}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {selectedFlavor.description}
            </p>

            {/* Tasting Notes */}
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedFlavor.notes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-white/15 bg-black/50 px-3 py-1 font-mono-tech text-[10px] tracking-widest text-zinc-200 uppercase"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
            {[
              { label: 'CAFFEINE', value: `${selectedFlavor.caffeineMg} MG` },
              { label: 'SUGAR', value: `${selectedFlavor.sugarG} G` },
              { label: 'CALORIES', value: `${selectedFlavor.calories}` },
              { label: 'VOLUME', value: `${selectedFlavor.volumeMl} ML` },
            ].map((spec) => (
              <div
                key={spec.label}
                className="rounded-2xl border border-white/10 bg-black/60 p-4"
              >
                <span className="font-mono-tech block text-[10px] tracking-[0.22em] text-zinc-500">
                  {spec.label}
                </span>
                <span
                  className="font-display mt-1 flex items-center gap-1.5 text-2xl"
                  style={{ color: selectedFlavor.accent }}
                >
                  {spec.label === 'CAFFEINE' && <Flame className="h-4 w-4" />}
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3D Interactive Flavor Cards Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredFlavors.map((flavor) => (
            <FlavorCard3D
              key={flavor.id}
              flavor={flavor}
              isSelected={selectedFlavor.id === flavor.id}
              reducedMotion={reducedMotion}
              onSelect={setSelectedFlavor}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
