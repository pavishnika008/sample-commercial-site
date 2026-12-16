export interface NavLinkItem {
  label: string;
  href: string;
  code: string;
}

export interface MetricItem {
  value: number;
  suffix: string;
  label: string;
  sublabel: string;
}

export interface ZoningParcel {
  id: string;
  code: string;
  name: string;
  useType: string;
  areaSqFt: string;
  far: string;
  heightLimit: string;
  footprint: [number, number];
  height: number;
  position: [number, number, number];
  color: string;
}

export interface ProjectShowcaseItem {
  id: string;
  code: string;
  title: string;
  category: string;
  location: string;
  area: string;
  floors: string;
  completion: string;
  highlight: string;
  accentColor: string;
}
