export type DisplayFontOption =
  | 'Plus Jakarta Sans'
  | 'Outfit'
  | 'Bricolage Grotesque'
  | 'Fraunces'
  | 'Playfair Display'
  | 'Barlow Condensed'
  | 'Oswald'
  | 'Manrope';

export type BodyFontOption =
  | 'DM Sans'
  | 'Plus Jakarta Sans'
  | 'Public Sans'
  | 'Manrope'
  | 'Source Serif 4'
  | 'Lora';

export type MonoFontOption = 'JetBrains Mono' | 'IBM Plex Mono' | 'Space Mono';

export type CanvasThemeId =
  | 'clinical-white'
  | 'warm-alabaster'
  | 'cool-lab'
  | 'deep-obsidian'
  | 'midnight-navy';

export type NeutralTemperature = 'cool' | 'neutral' | 'warm';
export type CardTreatment = 'hairline' | 'tonal' | 'elevated' | 'borderless';
export type BackgroundTexture = 'none' | 'grid' | 'dots' | 'ruled';
export type ImageTreatment = 'natural' | 'desaturated' | 'monochrome';
export type LinkStyle = 'hover-underline' | 'always-underline' | 'accent-only';
export type SectionRhythm = 'compact' | 'balanced' | 'airy' | 'monumental';
export type HeroComposition = 'split-50' | 'asymmetric-60' | 'centered-stack' | 'editorial-left';
export type CapabilitiesLayout = 'bento' | 'numbered-rows' | 'grid-2' | 'grid-3';
export type CaseStudiesLayout = 'featured-split' | 'grid-2' | 'alternating' | 'table';
export type RadiusScale = 'sharp' | 'technical' | 'modern' | 'soft';
export type DividerStyle = 'hairline' | 'dashed' | 'structural' | 'whitespace';
export type ButtonStyle = 'sharp' | 'rounded' | 'capsule' | 'outline';
export type IndexStyle = 'numeric' | 'roman' | 'none';
export type HeadingWrap = 'balance' | 'pretty' | 'normal';
export type LeadEmphasis = 'none' | 'larger' | 'dropcap';
export type MotionSpeed = 'instant' | 'crisp' | 'smooth';
export type TweaksDockPosition = 'right' | 'bottom' | 'left';

export interface VisibleSections {
  heroMetrics: boolean;
  calibrationModel: boolean;
  capabilities: boolean;
  caseStudies: boolean;
  advisoryAndPrincipal: boolean;
  intakeForm: boolean;
}

export interface DesignTweaks {
  presetId: string;
  // Typography
  displayFont: DisplayFontOption;
  bodyFont: BodyFontOption;
  monoFont: MonoFontOption;
  bodySizePx: number;
  heroScale: number;
  sectionScale: number;
  bodyLineHeight: number;
  bodyMeasureCh: number;
  displayTrackingEm: number;
  bodyTrackingEm: number;
  displayWeight: 500 | 600 | 700;
  bodyWeight: 400 | 500;
  headingWrap: HeadingWrap;
  leadEmphasis: LeadEmphasis;
  // Color & Surface
  canvasTheme: CanvasThemeId;
  accentHex: string;
  neutralTemp: NeutralTemperature;
  cardTreatment: CardTreatment;
  backgroundTexture: BackgroundTexture;
  heroScrimOpacity: number;
  imageTreatment: ImageTreatment;
  linkStyle: LinkStyle;
  // Layout & Rhythm
  containerMaxPx: number;
  sectionRhythm: SectionRhythm;
  heroComposition: HeroComposition;
  capabilitiesLayout: CapabilitiesLayout;
  caseStudiesLayout: CaseStudiesLayout;
  radiusScale: RadiusScale;
  cardPaddingPx: number;
  dividerStyle: DividerStyle;
  buttonStyle: ButtonStyle;
  indexStyle: IndexStyle;
  // Motion & Sections
  motionSpeed: MotionSpeed;
  visibleSections: VisibleSections;
}

export interface AestheticPreset {
  id: string;
  name: string;
  subtitle: string;
  tweaks: DesignTweaks;
}
