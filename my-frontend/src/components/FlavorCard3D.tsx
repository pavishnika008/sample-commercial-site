import { useEffect, useRef, useState } from 'react'
import { Flame } from 'lucide-react'
import type { MonsterFlavor } from '../data/flavors'
import { MonsterCanArt } from './MonsterCanArt'

interface FlavorCard3DProps {
  flavor: MonsterFlavor
  isSelected: boolean
  reducedMotion: boolean
  onSelect: (flavor: MonsterFlavor) => void
}

export function FlavorCard3D({
  flavor,
  isSelected,
  reducedMotion,
  onSelect,
}: FlavorCard3DProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null)
  const [isVisible, setIsVisible] = useState<boolean>(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window)
  )
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false })

  // Lazy-hydrate card visual layers as cards enter near viewport
  useEffect(() => {
    const el = cardRef.current
    if (!el || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '160px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || e.pointerType === 'touch') return
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width
    const py = (e.clientY - rect.top) / rect.height

    const ry = (px - 0.5) * 18
    const rx = (0.5 - py) * 18
    setTilt({
      rx,
      ry,
      mx: Math.round(px * 100),
      my: Math.round(py * 100),
      hovered: true,
    })
  }

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, hovered: false })
  }

  return (
    <button
      ref={cardRef}
      type="button"
      data-cursor="INSPECT"
      onClick={() => onSelect(flavor)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-pressed={isSelected}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${
              tilt.hovered ? -6 : 0
            }px)`,
        borderColor: isSelected || tilt.hovered ? flavor.accent : 'rgba(255,255,255,0.1)',
        boxShadow:
          isSelected || tilt.hovered
            ? `0 20px 55px -15px ${flavor.glowRgba}, 0 0 0 1px ${flavor.accent}44`
            : '0 14px 36px -18px rgba(0,0,0,0.9)',
      }}
      className="group relative flex w-full flex-col overflow-hidden rounded-3xl border bg-gradient-to-b from-[#111311] via-[#0a0b0a] to-[#060606] p-6 text-left transition-[transform,box-shadow,border-color] duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]"
    >
      {/* Dynamic Colored Pointer Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovered || isSelected ? 1 : 0.28,
          background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, ${flavor.glowRgba} 0%, transparent 62%)`,
        }}
      />

      {/* Top Row: Code & Series */}
      <div className="relative z-10 flex w-full items-center justify-between">
        <span
          className="font-mono-tech rounded-full border px-2.5 py-1 text-[10px] font-bold tracking-[0.24em]"
          style={{
            borderColor: `${flavor.accent}55`,
            color: flavor.accent,
            backgroundColor: `${flavor.accent}12`,
          }}
        >
          {flavor.code}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.22em] text-zinc-400">
          {flavor.series}
        </span>
      </div>

      {/* 3D Pop-Out Can Visual */}
      <div
        className="relative z-10 my-6 transition-transform duration-300"
        style={{
          transform:
            !reducedMotion && tilt.hovered
              ? 'translateZ(36px) scale(1.06)'
              : 'translateZ(0px) scale(1)',
        }}
      >
        <MonsterCanArt flavor={flavor} isVisible={isVisible} />
      </div>

      {/* Flavor Copy */}
      <div className="relative z-10 mt-auto">
        <h3 className="font-display text-3xl leading-none tracking-wide text-white">
          {flavor.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-400">
          {flavor.tagline}
        </p>

        {/* Bottom Specs Row */}
        <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono-tech text-[10px] tracking-widest text-zinc-300">
          <span>{flavor.caffeineMg}MG CAFFEINE</span>
          <span>{flavor.sugarG}G SUGAR</span>
          <span
            className="inline-flex items-center gap-1 font-bold"
            style={{ color: flavor.accent }}
          >
            <Flame className="h-3 w-3" />
            {flavor.intensity}
          </span>
        </div>
      </div>
    </button>
  )
}
