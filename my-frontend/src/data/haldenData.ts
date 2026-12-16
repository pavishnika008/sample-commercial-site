export interface HeroPhase {
  id: string;
  code: string;
  label: string;
  range: [number, number];
  headline: string;
  subline: string;
  telemetry: {
    elevation: string;
    metricLabel: string;
    metricValue: string;
    sector: string;
  };
  align: 'left' | 'right' | 'bottom-left' | 'center-bottom';
}

export const HERO_PHASES: HeroPhase[] = [
  {
    id: 'demolition',
    code: '01',
    label: 'DEMOLITION',
    range: [0, 0.25],
    headline: 'BREAKING OLD GROUND.',
    subline:
      'High-reach hydraulic demolition clearing legacy monoliths down to virgin bedrock.',
    telemetry: {
      elevation: '-04.2 M',
      metricLabel: 'BREAKER TORQUE',
      metricValue: '420 kN·m',
      sector: 'PARCEL 01 // EXCAVATION',
    },
    align: 'left',
  },
  {
    id: 'foundation',
    code: '02',
    label: 'FOUNDATION & CRAFT',
    range: [0.25, 0.55],
    headline: 'ENGINEERED FROM THE CORE.',
    subline:
      'High-strength post-tensioned concrete pours and seismic rebar cages anchored deep below grade.',
    telemetry: {
      elevation: '-32.0 M',
      metricLabel: 'CONCRETE GRADE',
      metricValue: '8,500 PSI',
      sector: 'CAISSON MATRIX // CORE',
    },
    align: 'right',
  },
  {
    id: 'skyline',
    code: '03',
    label: 'SKYSCRAPER RISE',
    range: [0.55, 0.8],
    headline: 'SHAPING THE SKYLINE.',
    subline:
      'Unitized low-iron glass curtain walls rising between dual luffing-jib cranes at golden hour.',
    telemetry: {
      elevation: '+246.8 M',
      metricLabel: 'VERTICAL TIER',
      metricValue: '64 STORIES',
      sector: 'CROWN // GOLDEN HOUR',
    },
    align: 'left',
  },
  {
    id: 'completion',
    code: '04',
    label: 'NIGHT ACTIVATION',
    range: [0.8, 1.0],
    headline: 'BUILT FOR MODERN LIVING.',
    subline:
      'Illuminated travertine and bronze retail podiums anchoring an active 24-hour metropolitan avenue.',
    telemetry: {
      elevation: '±00.0 M',
      metricLabel: 'CERTIFICATION',
      metricValue: 'LEED PLATINUM',
      sector: 'PODIUM // STREET LEVEL',
    },
    align: 'bottom-left',
  },
];

export interface PortfolioItem {
  id: string;
  code: string;
  category: string;
  title: string;
  location: string;
  area: string;
  heightOrSpan: string;
  status: string;
  year: string;
  summary: string;
  specs: string[];
  schematicType: 'tower' | 'podium' | 'mixed';
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'commercial-towers',
    code: 'TYPOLOGY // 01',
    category: 'Commercial Towers',
    title: 'HALDEN ONE & MERIDIAN EXCHANGE',
    location: 'Financial Core — North District',
    area: '780,000 SQ. FT.',
    heightOrSpan: '64 FLOORS · 268M',
    status: 'COMPLETED · 98% LEASED',
    year: '2026',
    summary:
      'Column-free Class-A skyplates wrapped in triple-silver low-E glazing, tuned mass dampers, and sky-garden atriums engineered for institutional headquarters.',
    specs: [
      '14m Clear Structural Spans',
      'Triple-Glazed Acoustic Curtain Wall',
      'Net-Zero Operational Carbon',
    ],
    schematicType: 'tower',
  },
  {
    id: 'luxury-retail-podiums',
    code: 'TYPOLOGY // 02',
    category: 'Luxury Retail Podiums',
    title: 'THE VESTIBULE AT AURELIA AVENUE',
    location: 'Cultural Promenade — Midtown',
    area: '410,000 SQ. FT.',
    heightOrSpan: '4-TIER PODIUM · 28M ATRIUM',
    status: 'FLAGSHIP ACTIVATED',
    year: '2025',
    summary:
      'Cantilevered board-formed concrete canopies, warm architectural bronze reveals, and double-height flagship vitrines designed for high-footfall evening hospitality.',
    specs: [
      '28m Column-Free Corner Cantilever',
      'Flamed Basalt & Architectural Bronze',
      '2,700K Warm Architectural Grazing',
    ],
    schematicType: 'podium',
  },
  {
    id: 'urban-mixed-use',
    code: 'TYPOLOGY // 03',
    category: 'Urban Mixed-Use',
    title: 'FOUNDRY QUARTER COMMONS',
    location: 'Transit Nexus — West Harbor',
    area: '610,000 SQ. FT.',
    heightOrSpan: '38 FLOORS · 3.2-ACRE PLAZA',
    status: 'PHASE II TOPPED OUT',
    year: '2027',
    summary:
      'Vertical neighborhood integrating sculpted concrete residential terraces, boutique ateliers, subterranean transit concourses, and public civic plazas.',
    specs: [
      'Direct Subterranean Rail Link',
      '42% Biophilic Public Open Space',
      'District Geothermal Exchange',
    ],
    schematicType: 'mixed',
  },
];

export interface MilestoneStat {
  id: string;
  target: number;
  decimals: number;
  prefix?: string;
  suffix: string;
  label: string;
  detail: string;
  code: string;
}

export const MILESTONES: MilestoneStat[] = [
  {
    id: 'landmarks',
    code: 'REC // 01',
    target: 24,
    decimals: 0,
    suffix: '+',
    label: 'LANDMARKS',
    detail: 'Completed towers, cultural podiums & civic districts across major metropolitan corridors.',
  },
  {
    id: 'sqft',
    code: 'REC // 02',
    target: 1.8,
    decimals: 1,
    suffix: 'M',
    label: 'SQ. FT.',
    detail: 'Precision-engineered commercial, luxury retail, and vertical mixed-use floorplate delivered.',
  },
  {
    id: 'delivery',
    code: 'REC // 03',
    target: 100,
    decimals: 0,
    suffix: '%',
    label: 'ON-TIME DELIVERY',
    detail: 'Schedule certainty backed by BIM digital twins, modular pre-cast systems & vertical integration.',
  },
];

export const BLUEPRINT_SPEC_ROW_A = [
  { code: 'SPEC-01', text: 'CAST-IN-PLACE 8,500 PSI CORE' },
  { code: 'SPEC-02', text: 'UNITIZED TRIPLE LOW-E CURTAIN WALL' },
  { code: 'SPEC-03', text: 'SEISMIC BASE ISOLATION MAT' },
  { code: 'SPEC-04', text: 'ARCHITECTURAL BRONZE MULLIONS' },
  { code: 'SPEC-05', text: 'LEED PLATINUM & WELL GOLD TARGET' },
  { code: 'SPEC-06', text: 'POST-TENSIONED 14M CLEAR SPANS' },
];

export const BLUEPRINT_SPEC_ROW_B = [
  { code: 'DWG-A104', text: 'WIND TUNNEL DAMPING: 1.4% CRITICAL' },
  { code: 'DWG-S208', text: 'DEEP CAISSON ANCHORAGE: -32.0M' },
  { code: 'DWG-E412', text: 'SOLAR HEAT GAIN COEFFICIENT: 0.24' },
  { code: 'DWG-M301', text: 'GEOTHERMAL CLOSED-LOOP EXCHANGE' },
  { code: 'DWG-L109', text: '2700K PODIUM FACADE ILLUMINATION' },
  { code: 'DWG-P002', text: '24/7 URBAN PLAZA MICROCLIMATE' },
];
