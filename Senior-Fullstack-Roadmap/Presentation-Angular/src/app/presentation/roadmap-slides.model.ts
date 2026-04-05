/** Discriminated union describing each slide in the roadmap deck. */

export interface HeroSlide {
  kind: 'hero';
  id: string;
  brand: string;
  title: string;
  tagline: string;
  kpis: { label: string; value: string }[];
  footer: string;
}

export interface BulletSlide {
  kind: 'bullet';
  id: string;
  title: string;
  titleGradient?: boolean;
  items: { lead: string; text: string; code?: string }[];
  footer?: string;
  footerLinks?: { label: string; href: string }[];
}

export interface OrderedSlide {
  kind: 'ordered';
  id: string;
  title: string;
  titleGradient?: boolean;
  items: string[];
  footer?: string;
}

export interface KpiLinksSlide {
  kind: 'kpi-links';
  id: string;
  title: string;
  titleGradient?: boolean;
  kpis: { label: string; href: string; linkText: string }[];
  footer?: string;
}

export interface DeploySlide {
  kind: 'deploy';
  id: string;
  title: string;
  titleGradient?: boolean;
  subtitle: string;
  steps: { text: string; code?: string }[];
  footer?: string;
}

export type RoadmapSlide =
  | HeroSlide
  | BulletSlide
  | OrderedSlide
  | KpiLinksSlide
  | DeploySlide;
