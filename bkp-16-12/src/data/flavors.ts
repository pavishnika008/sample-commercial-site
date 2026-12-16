export interface MonsterFlavor {
  id: string
  code: string
  name: string
  series: string
  tagline: string
  description: string
  accent: string
  glowRgba: string
  canPrimary: string
  canSecondary: string
  clawColor: string
  caffeineMg: number
  sugarG: number
  calories: number
  volumeMl: number
  notes: string[]
  intensity: number
}

export const MONSTER_FLAVORS: MonsterFlavor[] = [
  {
    id: 'original-green',
    code: 'M-01',
    name: 'ORIGINAL GREEN',
    series: 'CLASSIC SERIES',
    tagline: 'Tear into the iconic sweet & salty citrus punch.',
    description:
      'The unmistakable black-and-neon-green flagship. Packed with our signature energy blend, B-vitamins, taurine, and 160mg of caffeine to ignite peak output.',
    accent: '#39FF14',
    glowRgba: 'rgba(57, 255, 20, 0.42)',
    canPrimary: '#0B0E0B',
    canSecondary: '#162814',
    clawColor: '#39FF14',
    caffeineMg: 160,
    sugarG: 54,
    calories: 210,
    volumeMl: 500,
    notes: ['Bold Citrus', 'Sweet-Salty Kick', 'Classic Energy Blend'],
    intensity: 98,
  },
  {
    id: 'zero-ultra',
    code: 'M-02',
    name: 'ZERO ULTRA',
    series: 'ULTRA SERIES',
    tagline: 'Zero sugar. Light crisp citrus. Maximum altitude.',
    description:
      'For those who never settle. A refreshing, lighter-tasting sparkling citrus profile engineered with zero sugar and a full Monster energy payload.',
    accent: '#E2E8F0',
    glowRgba: 'rgba(226, 232, 240, 0.36)',
    canPrimary: '#D7DEE6',
    canSecondary: '#94A3B8',
    clawColor: '#1E293B',
    caffeineMg: 150,
    sugarG: 0,
    calories: 10,
    volumeMl: 500,
    notes: ['Crisp Grapefruit', 'Zero Sugar', 'Frost Finish'],
    intensity: 92,
  },
  {
    id: 'ultra-fiesta',
    code: 'M-03',
    name: 'ULTRA FIESTA MANGO',
    series: 'ULTRA SERIES',
    tagline: 'Juicy mango collision with zero sugar restraint.',
    description:
      'Electric cyan attitude meets ripe tropical mango flavor. Smooth carbonation, zero sugar, and relentless energy crafted for late nights and early starts.',
    accent: '#00D4FF',
    glowRgba: 'rgba(0, 212, 255, 0.42)',
    canPrimary: '#0891B2',
    canSecondary: '#0E7490',
    clawColor: '#E0F7FF',
    caffeineMg: 150,
    sugarG: 0,
    calories: 10,
    volumeMl: 500,
    notes: ['Ripe Mango', 'Electric Cyan', 'Zero Sugar'],
    intensity: 90,
  },
  {
    id: 'ultra-watermelon',
    code: 'M-04',
    name: 'ULTRA WATERMELON',
    series: 'ULTRA SERIES',
    tagline: 'Summer voltage bottled in crisp crimson rush.',
    description:
      'Refreshing watermelon punch with a sharp fizz and zero sugar crash. Built to sustain high-intensity sessions from warm-up to final lap.',
    accent: '#FF2A54',
    glowRgba: 'rgba(255, 42, 84, 0.42)',
    canPrimary: '#BE123C',
    canSecondary: '#881337',
    clawColor: '#FFE4E6',
    caffeineMg: 150,
    sugarG: 0,
    calories: 10,
    volumeMl: 500,
    notes: ['Fresh Watermelon', 'Sharp Fizz', 'Zero Sugar'],
    intensity: 91,
  },
  {
    id: 'ultra-sunrise',
    code: 'M-05',
    name: 'ULTRA SUNRISE',
    series: 'ULTRA SERIES',
    tagline: 'Solar orange citrus built to own the dawn.',
    description:
      'Bright, zesty orange nectar balanced with sparkling clarity and zero sugar. Light enough to crush before sunrise, strong enough to carry the day.',
    accent: '#FF7A00',
    glowRgba: 'rgba(255, 122, 0, 0.44)',
    canPrimary: '#EA580C',
    canSecondary: '#9A3412',
    clawColor: '#FFF7ED',
    caffeineMg: 150,
    sugarG: 0,
    calories: 10,
    volumeMl: 500,
    notes: ['Zesty Orange', 'Sparkling Citrus', 'Zero Sugar'],
    intensity: 89,
  },
  {
    id: 'khaotic-tropical',
    code: 'M-06',
    name: 'KHAOTIC TROPICAL',
    series: 'JUICE SERIES',
    tagline: 'Real tropical juice fused with full Monster fury.',
    description:
      'Reimagined tropical orange fusion packed with real fruit juice flavors—peach, pineapple, and citrus—supercharged with the full 160mg energy kick.',
    accent: '#FFB800',
    glowRgba: 'rgba(255, 184, 0, 0.44)',
    canPrimary: '#D97706',
    canSecondary: '#78350F',
    clawColor: '#FEF3C7',
    caffeineMg: 160,
    sugarG: 37,
    calories: 150,
    volumeMl: 500,
    notes: ['Tropical Orange', 'Pineapple & Peach', 'Juice Blend'],
    intensity: 95,
  },
  {
    id: 'ultra-violet',
    code: 'M-07',
    name: 'ULTRA VIOLET',
    series: 'ULTRA SERIES',
    tagline: 'Crisp pixie-dust grape with midnight attitude.',
    description:
      'Sweet-tart citrus grape that hits smooth and finishes clean. Zero sugar, electrified with our full vitamin-B and caffeine matrix.',
    accent: '#A855F7',
    glowRgba: 'rgba(168, 85, 247, 0.44)',
    canPrimary: '#7E22CE',
    canSecondary: '#4C1D95',
    clawColor: '#F3E8FF',
    caffeineMg: 150,
    sugarG: 0,
    calories: 10,
    volumeMl: 500,
    notes: ['Citrus Grape', 'Velvet Fizz', 'Zero Sugar'],
    intensity: 90,
  },
]
