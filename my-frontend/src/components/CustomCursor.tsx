import { useEffect, useRef, useState } from 'react'

interface CustomCursorProps {
  disabled: boolean
}

export function CustomCursor({ disabled }: CustomCursorProps) {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const [cursorLabel, setCursorLabel] = useState<string>('')
  const [visible, setVisible] = useState(false)
  const [finePointer, setFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false
    return window.matchMedia('(pointer: fine)').matches
  })

  const enabled = !disabled && finePointer

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(pointer: fine)')
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (enabled) {
      document.body.classList.add('custom-cursor-active')
    } else {
      document.body.classList.remove('custom-cursor-active')
    }
    return () => {
      document.body.classList.remove('custom-cursor-active')
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) return

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      setVisible(true)

      const target = e.target as HTMLElement | null
      const interactive = target?.closest<HTMLElement>('[data-cursor], button, a')
      if (interactive) {
        const label = interactive.getAttribute('data-cursor') || 'OPEN'
        setCursorLabel(label)
      } else {
        setCursorLabel('')
      }
    }

    const onPointerLeave = () => {
      setVisible(false)
    }

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2
      ringY += (mouseY - ringY) * 0.2

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      rafId = window.requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('mouseleave', onPointerLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  const hasLabel = Boolean(cursorLabel)

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Ring / Pill */}
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out ${
          hasLabel
            ? 'h-9 w-24 border-[#39FF14] bg-[#39FF14]/15 backdrop-blur-sm shadow-[0_0_22px_rgba(57,255,20,0.4)]'
            : 'h-9 w-9 border-[#39FF14]/65 bg-transparent'
        }`}
      >
        {hasLabel && (
          <span className="font-mono-tech text-[9px] font-bold tracking-[0.2em] text-[#39FF14]">
            {cursorLabel}
          </span>
        )}
      </div>

      {/* Center Pinpoint Dot */}
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 rounded-full bg-[#39FF14] shadow-[0_0_10px_#39FF14] transition-opacity duration-150 ${
          hasLabel ? 'h-1.5 w-1.5 opacity-0' : 'h-2 w-2 opacity-100'
        }`}
      />
    </div>
  )
}
