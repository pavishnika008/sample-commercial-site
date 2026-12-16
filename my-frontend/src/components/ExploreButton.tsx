import { ArrowDownRight } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'

interface ExploreButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string
  variant?: 'primary' | 'outline'
}

export function ExploreButton({
  label = 'EXPLORE LINEUP',
  variant = 'primary',
  className = '',
  ...props
}: ExploreButtonProps) {
  const baseStyles =
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-3.5 font-mono-tech text-xs font-bold tracking-[0.22em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39FF14]'

  const variantStyles =
    variant === 'primary'
      ? 'bg-[#39FF14] text-black shadow-[0_0_30px_rgba(57,255,20,0.45)] hover:bg-[#66ff47] hover:shadow-[0_0_45px_rgba(57,255,20,0.75)] hover:-translate-y-0.5'
      : 'border border-[#39FF14]/50 bg-black/60 text-[#39FF14] backdrop-blur-md hover:border-[#39FF14] hover:bg-[#39FF14] hover:text-black hover:shadow-[0_0_30px_rgba(57,255,20,0.45)]'

  return (
    <button
      type="button"
      data-cursor="EXPLORE"
      className={`${baseStyles} ${variantStyles} ${className}`}
      {...props}
    >
      {/* Kinetic highlight sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10">{label}</span>
      <ArrowDownRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
    </button>
  )
}
