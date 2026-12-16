export interface HeroBeat {
  id: string
  indexLabel: string
  telemetry: string
  headline: string
  subline: string
  startProgress: number
  endProgress: number
  align: 'left' | 'right' | 'center'
  showExplore?: boolean
}

export const HERO_BEATS: HeroBeat[] = [
  {
    id: 'unleash',
    indexLabel: '01 / 04',
    telemetry: 'ROTATION // 360° CHASSIS LOCK',
    headline: 'UNLEASH THE BEAST',
    subline:
      'Precision-chilled aluminum armor charged with high-voltage energy. Scroll to ignite the sequence.',
    startProgress: 0.0,
    endProgress: 0.27,
    align: 'left',
  },
  {
    id: 'ice-cold',
    indexLabel: '02 / 04',
    telemetry: 'PRESSURE // TAB CRACKED AT 2°C',
    headline: 'ICE COLD. ZERO LIMITS.',
    subline:
      'Sub-zero condensation meets instant carbonation release. Snap the seal and feel the surge.',
    startProgress: 0.28,
    endProgress: 0.48,
    align: 'right',
  },
  {
    id: 'fuel-fire',
    indexLabel: '03 / 04',
    telemetry: 'SURGE // 160MG IGNITION BURST',
    headline: 'FUEL YOUR FIRE',
    subline:
      'Taurine, L-Carnitine, Panax Ginseng, and B-Vitamins unleashed in a single kinetic wave.',
    startProgress: 0.49,
    endProgress: 0.71,
    align: 'left',
  },
  {
    id: 'every-flavor',
    indexLabel: '04 / 04',
    telemetry: 'LINEUP // 07 SIGNATURE EDITIONS',
    headline: 'EVERY FLAVOR. ONE ATTITUDE.',
    subline:
      'From Classic Original Green to Zero Sugar Ultra titans—pick your weapon and own the moment.',
    startProgress: 0.72,
    endProgress: 1.0,
    align: 'center',
    showExplore: true,
  },
]

export interface StatMetric {
  id: string
  label: string
  value: number
  suffix: string
  detail: string
  barPercent: number
}

export const MONSTER_STATS: StatMetric[] = [
  {
    id: 'caffeine',
    label: 'HIGH-VOLTAGE CAFFEINE',
    value: 160,
    suffix: 'MG',
    detail: 'Clean focus and sustained peak output per 500ml can',
    barPercent: 92,
  },
  {
    id: 'volume',
    label: 'FULL-THROTTLE VOLUME',
    value: 500,
    suffix: 'ML',
    detail: 'Ice-cold brushed aluminum engineered for endurance',
    barPercent: 100,
  },
  {
    id: 'vitamins',
    label: 'B-VITAMIN MATRIX',
    value: 400,
    suffix: '%',
    detail: 'Vitamins B2, B3, B6 & B12 supporting energy metabolism',
    barPercent: 86,
  },
  {
    id: 'sugar-ultra',
    label: 'ULTRA SERIES SUGAR',
    value: 0,
    suffix: 'G',
    detail: 'Zero sugar crash across all Ultra signature editions',
    barPercent: 18,
  },
]
