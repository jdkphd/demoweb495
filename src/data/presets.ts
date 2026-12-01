import {AestheticPreset, CanvasThemeId, DesignTweaks, NeutralTemperature} from '../types/tweaks';

export const DEFAULT_TWEAKS: DesignTweaks = {
  presetId: 'clinical-swiss',
  displayFont: 'Plus Jakarta Sans',
  bodyFont: 'DM Sans',
  monoFont: 'JetBrains Mono',
  bodySizePx: 16,
  heroScale: 1,
  sectionScale: 1,
  bodyLineHeight: 1.62,
  bodyMeasureCh: 66,
  displayTrackingEm: -0.025,
  bodyTrackingEm: 0,
  displayWeight: 600,
  bodyWeight: 400,
  headingWrap: 'balance',
  leadEmphasis: 'larger',
  canvasTheme: 'clinical-white',
  accentHex: '#1D4ED8',
  neutralTemp: 'cool',
  cardTreatment: 'hairline',
  backgroundTexture: 'none',
  heroScrimOpacity: 45,
  imageTreatment: 'natural',
  linkStyle: 'hover-underline',
  containerMaxPx: 1200,
  sectionRhythm: 'balanced',
  heroComposition: 'asymmetric-60',
  capabilitiesLayout: 'bento',
  caseStudiesLayout: 'featured-split',
  radiusScale: 'technical',
  cardPaddingPx: 28,
  dividerStyle: 'hairline',
  buttonStyle: 'rounded',
  indexStyle: 'numeric',
  motionSpeed: 'crisp',
  visibleSections: {
    heroMetrics: true,
    calibrationModel: true,
    capabilities: true,
    caseStudies: true,
    advisoryAndPrincipal: true,
    intakeForm: true,
  },
};

export const AESTHETIC_PRESETS: AestheticPreset[] = [
  {
    id: 'clinical-swiss',
    name: 'Clinical Swiss',
    subtitle: 'Crisp laboratory white, cobalt precision, tight sans geometry',
    tweaks: DEFAULT_TWEAKS,
  },
  {
    id: 'editorial-monograph',
    name: 'Editorial Monograph',
    subtitle: 'Warm alabaster paper, forest accent, serif display & drop caps',
    tweaks: {
      ...DEFAULT_TWEAKS,
      presetId: 'editorial-monograph',
      displayFont: 'Fraunces',
      bodyFont: 'Public Sans',
      monoFont: 'IBM Plex Mono',
      bodySizePx: 17,
      heroScale: 1.08,
      bodyLineHeight: 1.72,
      bodyMeasureCh: 62,
      displayTrackingEm: -0.015,
      displayWeight: 600,
      leadEmphasis: 'dropcap',
      canvasTheme: 'warm-alabaster',
      accentHex: '#065F46',
      neutralTemp: 'warm',
      cardTreatment: 'borderless',
      backgroundTexture: 'none',
      heroScrimOpacity: 50,
      imageTreatment: 'desaturated',
      linkStyle: 'always-underline',
      containerMaxPx: 1120,
      sectionRhythm: 'airy',
      heroComposition: 'editorial-left',
      capabilitiesLayout: 'numbered-rows',
      caseStudiesLayout: 'alternating',
      radiusScale: 'sharp',
      cardPaddingPx: 24,
      dividerStyle: 'structural',
      buttonStyle: 'sharp',
      indexStyle: 'roman',
    },
  },
  {
    id: 'biotech-obsidian',
    name: 'Biotech Obsidian',
    subtitle: 'Deep lab slate, calibrated cyan, technical grid & hairline surfaces',
    tweaks: {
      ...DEFAULT_TWEAKS,
      presetId: 'biotech-obsidian',
      displayFont: 'Outfit',
      bodyFont: 'Manrope',
      monoFont: 'JetBrains Mono',
      bodySizePx: 15,
      heroScale: 1.0,
      bodyLineHeight: 1.6,
      bodyTrackingEm: 0.01,
      displayTrackingEm: -0.02,
      canvasTheme: 'deep-obsidian',
      accentHex: '#06B6D4',
      neutralTemp: 'cool',
      cardTreatment: 'hairline',
      backgroundTexture: 'grid',
      heroScrimOpacity: 60,
      imageTreatment: 'natural',
      containerMaxPx: 1280,
      sectionRhythm: 'balanced',
      heroComposition: 'split-50',
      capabilitiesLayout: 'bento',
      caseStudiesLayout: 'grid-2',
      radiusScale: 'technical',
      cardPaddingPx: 24,
      dividerStyle: 'dashed',
      buttonStyle: 'sharp',
      indexStyle: 'numeric',
    },
  },
  {
    id: 'athletic-kinetic',
    name: 'Athletic Kinetic',
    subtitle: 'Condensed performance display, vermilion accent, high contrast',
    tweaks: {
      ...DEFAULT_TWEAKS,
      presetId: 'athletic-kinetic',
      displayFont: 'Barlow Condensed',
      bodyFont: 'DM Sans',
      monoFont: 'Space Mono',
      bodySizePx: 16,
      heroScale: 1.18,
      sectionScale: 1.12,
      displayTrackingEm: -0.01,
      displayWeight: 700,
      canvasTheme: 'cool-lab',
      accentHex: '#DC2626',
      neutralTemp: 'neutral',
      cardTreatment: 'tonal',
      backgroundTexture: 'dots',
      heroScrimOpacity: 55,
      imageTreatment: 'monochrome',
      containerMaxPx: 1320,
      sectionRhythm: 'compact',
      heroComposition: 'centered-stack',
      capabilitiesLayout: 'grid-2',
      caseStudiesLayout: 'featured-split',
      radiusScale: 'sharp',
      cardPaddingPx: 28,
      dividerStyle: 'structural',
      buttonStyle: 'sharp',
      indexStyle: 'numeric',
    },
  },
  {
    id: 'academic-broadsheet',
    name: 'Academic Broadsheet',
    subtitle: 'Serif body prose, midnight navy canvas, amber telemetry highlights',
    tweaks: {
      ...DEFAULT_TWEAKS,
      presetId: 'academic-broadsheet',
      displayFont: 'Playfair Display',
      bodyFont: 'Source Serif 4',
      monoFont: 'IBM Plex Mono',
      bodySizePx: 17,
      heroScale: 1.05,
      bodyLineHeight: 1.76,
      bodyMeasureCh: 64,
      displayTrackingEm: -0.01,
      bodyTrackingEm: 0.005,
      leadEmphasis: 'dropcap',
      canvasTheme: 'midnight-navy',
      accentHex: '#F59E0B',
      neutralTemp: 'cool',
      cardTreatment: 'hairline',
      backgroundTexture: 'none',
      heroScrimOpacity: 65,
      imageTreatment: 'desaturated',
      containerMaxPx: 1160,
      sectionRhythm: 'airy',
      heroComposition: 'asymmetric-60',
      capabilitiesLayout: 'numbered-rows',
      caseStudiesLayout: 'table',
      radiusScale: 'sharp',
      cardPaddingPx: 28,
      dividerStyle: 'hairline',
      buttonStyle: 'outline',
      indexStyle: 'roman',
    },
  },
];

export const ACCENT_SWATCHES = [
  {name: 'Clinical Cobalt', hex: '#1D4ED8'},
  {name: 'Telemetry Cyan', hex: '#0891B2'},
  {name: 'Vascular Crimson', hex: '#DC2626'},
  {name: 'Botanical Forest', hex: '#065F46'},
  {name: 'Metabolic Amber', hex: '#D97706'},
  {name: 'Deep Indigo', hex: '#4338CA'},
  {name: 'Emerald Bio', hex: '#059669'},
];

export interface ThemePalette {
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  borderStrong: string;
  gridLine: string;
  gridDot: string;
}

export function resolveThemePalette(
  canvas: CanvasThemeId,
  temp: NeutralTemperature,
): ThemePalette {
  const isDark = canvas === 'deep-obsidian' || canvas === 'midnight-navy';

  if (canvas === 'deep-obsidian') {
    return {
      isDark: true,
      bg: temp === 'warm' ? '#0C0B0A' : '#080B11',
      surface: temp === 'warm' ? '#151311' : '#0F141E',
      surfaceAlt: temp === 'warm' ? '#1D1A17' : '#161D2B',
      text: '#F1F5F9',
      textMuted: '#94A3B8',
      border: 'rgba(148, 163, 184, 0.16)',
      borderStrong: 'rgba(148, 163, 184, 0.32)',
      gridLine: 'rgba(148, 163, 184, 0.06)',
      gridDot: 'rgba(148, 163, 184, 0.14)',
    };
  }

  if (canvas === 'midnight-navy') {
    return {
      isDark: true,
      bg: '#09111E',
      surface: '#101B2E',
      surfaceAlt: '#17253D',
      text: '#F8FAFC',
      textMuted: '#9FB0C7',
      border: 'rgba(159, 176, 199, 0.18)',
      borderStrong: 'rgba(159, 176, 199, 0.34)',
      gridLine: 'rgba(159, 176, 199, 0.06)',
      gridDot: 'rgba(159, 176, 199, 0.15)',
    };
  }

  if (canvas === 'warm-alabaster') {
    return {
      isDark: false,
      bg: '#FAF8F4',
      surface: '#F3EFE7',
      surfaceAlt: '#EAE4D8',
      text: '#1C1917',
      textMuted: '#57534E',
      border: 'rgba(28, 25, 23, 0.11)',
      borderStrong: 'rgba(28, 25, 23, 0.24)',
      gridLine: 'rgba(28, 25, 23, 0.05)',
      gridDot: 'rgba(28, 25, 23, 0.14)',
    };
  }

  if (canvas === 'cool-lab') {
    return {
      isDark: false,
      bg: '#F1F5F9',
      surface: '#FFFFFF',
      surfaceAlt: '#E2E8F0',
      text: '#0F172A',
      textMuted: '#475569',
      border: 'rgba(15, 23, 42, 0.11)',
      borderStrong: 'rgba(15, 23, 42, 0.24)',
      gridLine: 'rgba(15, 23, 42, 0.05)',
      gridDot: 'rgba(15, 23, 42, 0.14)',
    };
  }

  // clinical-white
  if (temp === 'warm') {
    return {
      isDark: false,
      bg: '#FFFFFF',
      surface: '#F7F6F3',
      surfaceAlt: '#EFECE6',
      text: '#18181B',
      textMuted: '#52525B',
      border: 'rgba(24, 24, 27, 0.1)',
      borderStrong: 'rgba(24, 24, 27, 0.22)',
      gridLine: 'rgba(24, 24, 27, 0.045)',
      gridDot: 'rgba(24, 24, 27, 0.12)',
    };
  }

  return {
    isDark: false,
    bg: '#FFFFFF',
    surface: '#F8FAFC',
    surfaceAlt: '#F1F5F9',
    text: '#0F172A',
    textMuted: '#475569',
    border: 'rgba(15, 23, 42, 0.1)',
    borderStrong: 'rgba(15, 23, 42, 0.22)',
    gridLine: 'rgba(15, 23, 42, 0.045)',
    gridDot: 'rgba(15, 23, 42, 0.12)',
  };
}

export function getContrastTextColor(hexColor: string): string {
  const clean = hexColor.replace('#', '');
  if (clean.length !== 6) return '#FFFFFF';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.62 ? '#0F172A' : '#FFFFFF';
}
