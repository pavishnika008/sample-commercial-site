import type { SVGProps } from 'react'

interface MonsterClawLogoProps extends SVGProps<SVGSVGElement> {
  color?: string
}

export function MonsterClawLogo({
  color = '#39FF14',
  className = 'h-8 w-8',
  ...rest
}: MonsterClawLogoProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {/* Left jagged claw */}
      <path
        d="M22 18C27 21 31 24 34 29C31 38 30 50 32 63C34 75 33 88 28 103C25 93 24 81 23 68C21 51 19 36 22 18Z"
        fill={color}
      />
      {/* Center jagged claw */}
      <path
        d="M52 12C59 15 64 19 67 25C63 36 62 50 64 66C66 81 64 95 57 110C54 98 53 84 52 69C50 49 48 31 52 12Z"
        fill={color}
      />
      {/* Right jagged claw */}
      <path
        d="M84 19C91 22 96 26 99 32C94 42 93 54 95 67C97 79 95 92 89 104C86 94 85 82 84 70C82 52 80 36 84 19Z"
        fill={color}
      />
      {/* Top bridge slash accents */}
      <path
        d="M15 22L28 19L24 27L15 22Z"
        fill={color}
      />
      <path
        d="M44 16L58 13L53 21L44 16Z"
        fill={color}
      />
      <path
        d="M76 23L90 20L85 28L76 23Z"
        fill={color}
      />
    </svg>
  )
}
