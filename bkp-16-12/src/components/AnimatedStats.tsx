import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap } from 'lucide-react'
import { MONSTER_STATS } from '../data/stats'

gsap.registerPlugin(ScrollTrigger)

interface AnimatedStatsProps {
  reducedMotion: boolean
}

export function AnimatedStats({ reducedMotion }: AnimatedStatsProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [displayValues, setDisplayValues] = useState<number[]>(() =>
    MONSTER_STATS.map(() => 0)
  )
  const [hasTriggered, setHasTriggered] = useState(false)

  useEffect(() => {
    if (reducedMotion) return

    const el = sectionRef.current
    if (!el) return

    const counters = MONSTER_STATS.map(() => ({ val: 0 }))

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.stat-card-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        }
      )

      ScrollTrigger.create({
        trigger: el,
        start: 'top 76%',
        once: true,
        onEnter: () => {
          setHasTriggered(true)
          MONSTER_STATS.forEach((stat, idx) => {
            gsap.to(counters[idx], {
              val: stat.value,
              duration: 1.4,
              delay: idx * 0.1,
              ease: 'power2.out',
              onUpdate: () => {
                setDisplayValues((prev) => {
                  const next = [...prev]
                  next[idx] = Math.round(counters[idx].val)
                  return next
                })
              },
            })
          })
        },
      })
    }, el)

    return () => ctx.revert()
  }, [reducedMotion])

  const renderedValues = reducedMotion ? MONSTER_STATS.map((s) => s.value) : displayValues
  const renderedTriggered = reducedMotion || hasTriggered

  return (
    <section
      id="telemetry"
      ref={sectionRef}
      className="relative z-10 overflow-hidden bg-[#050505] py-24 sm:py-32"
    >
      {/* Ambient neon floor glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-[#39FF14]/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
        <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#39FF14]/30 bg-[#39FF14]/10 px-3 py-1">
              <Zap className="h-3.5 w-3.5 text-[#39FF14]" />
              <span className="font-mono-tech text-[10px] tracking-[0.28em] text-[#39FF14] uppercase">
                FORMULA TELEMETRY
              </span>
            </div>
            <h2 className="font-display text-5xl leading-[0.94] text-white sm:text-6xl">
              ENGINEERED FOR{' '}
              <span className="text-[#39FF14] neon-text-glow">MAXIMUM OUTPUT</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-zinc-400">
            Every can locks in cold-filtered carbonation, high-voltage caffeine, and essential
            B-vitamins calibrated to keep you dialed in past the redline.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MONSTER_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className="stat-card-reveal group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-[#0f130e] to-[#080908] p-6 transition-all duration-300 hover:border-[#39FF14]/45 hover:shadow-[0_0_35px_rgba(57,255,20,0.14)]"
            >
              {/* Top corner accent */}
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono-tech text-[10px] tracking-[0.26em] text-zinc-500">
                  SPEC // 0{idx + 1}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#39FF14]/70 group-hover:bg-[#39FF14] group-hover:shadow-[0_0_10px_#39FF14]" />
              </div>

              <div className="font-display flex items-baseline gap-1.5 text-6xl leading-none text-white">
                <span>{renderedValues[idx]}</span>
                <span className="text-3xl text-[#39FF14]">{stat.suffix}</span>
              </div>

              <h3 className="font-mono-tech mt-3 text-xs font-bold tracking-[0.2em] text-zinc-200">
                {stat.label}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-zinc-400">{stat.detail}</p>

              {/* Animated gauge bar */}
              <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#1f7d0c] to-[#39FF14] transition-all duration-1000 ease-out shadow-[0_0_12px_rgba(57,255,20,0.65)]"
                  style={{ width: renderedTriggered ? `${stat.barPercent}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
