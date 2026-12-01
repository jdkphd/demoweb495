import React, {useMemo, useState} from 'react';
import {
  Check,
  Copy,
  Download,
  PanelBottom,
  PanelLeft,
  PanelRight,
  RotateCcw,
  Shuffle,
  SlidersHorizontal,
  Type,
  X,
} from 'lucide-react';
import {
  ACCENT_SWATCHES,
  AESTHETIC_PRESETS,
  DEFAULT_TWEAKS,
} from '../data/presets';
import {DEFAULT_SITE_COPY, SiteCopy} from '../types/siteCopy';
import {
  BackgroundTexture,
  BodyFontOption,
  ButtonStyle,
  CanvasThemeId,
  CapabilitiesLayout,
  CardTreatment,
  CaseStudiesLayout,
  DesignTweaks,
  DisplayFontOption,
  DividerStyle,
  HeadingWrap,
  HeroComposition,
  ImageTreatment,
  IndexStyle,
  LeadEmphasis,
  LinkStyle,
  MonoFontOption,
  MotionSpeed,
  NeutralTemperature,
  RadiusScale,
  SectionRhythm,
  TweaksDockPosition,
  VisibleSections,
} from '../types/tweaks';

interface TweaksWorkbenchProps {
  tweaks: DesignTweaks;
  copy: SiteCopy;
  inlineEditEnabled: boolean;
  isOpen: boolean;
  dockPosition: TweaksDockPosition;
  onToggleOpen: (open: boolean) => void;
  onToggleInlineEdit: (enabled: boolean) => void;
  onChangeDock: (pos: TweaksDockPosition) => void;
  onUpdate: (partial: Partial<DesignTweaks>) => void;
  onUpdateCopy: (partial: Partial<SiteCopy>) => void;
  onResetCopy: () => void;
  onApplyPreset: (presetId: string) => void;
  onReset: () => void;
  onJumpToSection: (sectionId: string) => void;
}

type TweakTab = 'presets' | 'typography' | 'color' | 'layout' | 'copy' | 'export';

const DISPLAY_FONTS: DisplayFontOption[] = [
  'Plus Jakarta Sans',
  'Outfit',
  'Bricolage Grotesque',
  'Fraunces',
  'Playfair Display',
  'Barlow Condensed',
  'Oswald',
  'Manrope',
];

const BODY_FONTS: BodyFontOption[] = [
  'DM Sans',
  'Plus Jakarta Sans',
  'Public Sans',
  'Manrope',
  'Source Serif 4',
  'Lora',
];

const MONO_FONTS: MonoFontOption[] = ['JetBrains Mono', 'IBM Plex Mono', 'Space Mono'];

const CANVAS_OPTIONS: {id: CanvasThemeId; label: string; swatch: string}[] = [
  {id: 'clinical-white', label: 'Clinical White', swatch: '#FFFFFF'},
  {id: 'warm-alabaster', label: 'Warm Alabaster', swatch: '#FAF8F4'},
  {id: 'cool-lab', label: 'Cool Lab Slate', swatch: '#F1F5F9'},
  {id: 'deep-obsidian', label: 'Deep Obsidian', swatch: '#080B11'},
  {id: 'midnight-navy', label: 'Midnight Navy', swatch: '#09111E'},
];

const SECTION_LABELS: {key: keyof VisibleSections; label: string; anchor: string}[] = [
  {key: 'heroMetrics', label: 'Hero KPI Strip', anchor: 'hero'},
  {key: 'capabilities', label: 'Core Capabilities', anchor: 'capabilities'},
  {key: 'calibrationModel', label: 'VO₂ Calibration Modeler', anchor: 'calibration'},
  {key: 'caseStudies', label: 'Case Studies & Proof', anchor: 'case-studies'},
  {key: 'advisoryAndPrincipal', label: 'Advisory & Principal Bio', anchor: 'advisory'},
  {key: 'intakeForm', label: 'Briefing Intake Form', anchor: 'contact'},
];

export const TweaksWorkbench: React.FC<TweaksWorkbenchProps> = ({
  tweaks,
  copy,
  inlineEditEnabled,
  isOpen,
  dockPosition,
  onToggleOpen,
  onToggleInlineEdit,
  onChangeDock,
  onUpdate,
  onUpdateCopy,
  onResetCopy,
  onApplyPreset,
  onReset,
  onJumpToSection,
}) => {
  const [activeTab, setActiveTab] = useState<TweakTab>('presets');
  const [copiedType, setCopiedType] = useState<'css' | 'json' | null>(null);
  const copyModified = useMemo(
    () => JSON.stringify(copy) !== JSON.stringify(DEFAULT_SITE_COPY),
    [copy],
  );

  const activePresetName =
    AESTHETIC_PRESETS.find((p) => p.id === tweaks.presetId)?.name ?? 'Custom Aesthetic';

  const cssTokenOutput = useMemo(() => {
    return `:root {
  --font-display: "${tweaks.displayFont}", sans-serif;
  --font-body: "${tweaks.bodyFont}", sans-serif;
  --font-mono: "${tweaks.monoFont}", monospace;
  --font-size-base: ${tweaks.bodySizePx}px;
  --hero-scale: ${tweaks.heroScale};
  --section-scale: ${tweaks.sectionScale};
  --line-height-body: ${tweaks.bodyLineHeight};
  --measure-body: ${tweaks.bodyMeasureCh}ch;
  --tracking-display: ${tweaks.displayTrackingEm}em;
  --tracking-body: ${tweaks.bodyTrackingEm}em;
  --color-accent: ${tweaks.accentHex};
  --container-max: ${tweaks.containerMaxPx}px;
  --card-padding: ${tweaks.cardPaddingPx}px;
  --radius-scale: ${tweaks.radiusScale};
}`;
  }, [tweaks]);

  const jsonTokenOutput = useMemo(() => JSON.stringify(tweaks, null, 2), [tweaks]);

  const handleCopy = async (type: 'css' | 'json') => {
    const text = type === 'css' ? cssTokenOutput : jsonTokenOutput;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([jsonTokenOutput], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vespera-design-tokens.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRandomize = () => {
    const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    onUpdate({
      presetId: 'custom',
      displayFont: pick(DISPLAY_FONTS),
      bodyFont: pick(BODY_FONTS),
      monoFont: pick(MONO_FONTS),
      canvasTheme: pick(CANVAS_OPTIONS).id,
      accentHex: pick(ACCENT_SWATCHES).hex,
      cardTreatment: pick<CardTreatment>(['hairline', 'tonal', 'elevated', 'borderless']),
      backgroundTexture: pick<BackgroundTexture>(['none', 'grid', 'dots', 'ruled']),
      heroComposition: pick<HeroComposition>([
        'split-50',
        'asymmetric-60',
        'centered-stack',
        'editorial-left',
      ]),
      capabilitiesLayout: pick<CapabilitiesLayout>([
        'bento',
        'numbered-rows',
        'grid-2',
        'grid-3',
      ]),
      caseStudiesLayout: pick<CaseStudiesLayout>([
        'featured-split',
        'grid-2',
        'alternating',
        'table',
      ]),
      radiusScale: pick<RadiusScale>(['sharp', 'technical', 'modern', 'soft']),
      dividerStyle: pick<DividerStyle>(['hairline', 'dashed', 'structural', 'whitespace']),
      buttonStyle: pick<ButtonStyle>(['sharp', 'rounded', 'capsule', 'outline']),
      indexStyle: pick<IndexStyle>(['numeric', 'roman', 'none']),
    });
  };

  // Compact floating Tweaks Bar (when collapsed) — strictly <= 42px height for mobile sticky budget
  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <div
          className="flex items-center gap-2 h-10 px-3 rounded-lg border shadow-lg bg-zinc-950 text-zinc-100 border-zinc-800"
          style={{fontFamily: '"DM Sans", sans-serif'}}
        >
          <span
            className="w-3 h-3 rounded-sm shrink-0 border border-white/20"
            style={{backgroundColor: tweaks.accentHex}}
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-zinc-300 whitespace-nowrap hidden sm:inline">
            {activePresetName}
          </span>
          <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <button
            type="button"
            onClick={() => onToggleOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-white"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Tweaks</span>
          </button>
        </div>
      </div>
    );
  }

  // Dock positioning classes (isolated neutral dark studio chrome for guaranteed legibility)
  const dockContainerClass =
    dockPosition === 'bottom'
      ? 'fixed bottom-0 inset-x-0 z-50 h-[44vh] min-h-[320px] max-h-[460px] border-t'
      : dockPosition === 'left'
        ? 'fixed top-0 left-0 bottom-0 z-50 w-full sm:w-[400px] border-r'
        : 'fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[400px] border-l';

  const isBottom = dockPosition === 'bottom';

  return (
    <aside
      aria-label="Design Tweaks Workbench"
      className={`${dockContainerClass} bg-zinc-950 text-zinc-100 border-zinc-800 shadow-2xl flex flex-col select-none`}
      style={{fontFamily: '"DM Sans", sans-serif', fontSize: '13px', lineHeight: 1.45}}
    >
      {/* Top Studio Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-zinc-800 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <SlidersHorizontal className="w-4 h-4 text-zinc-300 shrink-0" />
          <span className="font-semibold text-sm text-white whitespace-nowrap">Tweaks</span>
          <span className="text-zinc-600" aria-hidden="true">
            ·
          </span>
          <span className="text-xs text-zinc-400 truncate">{activePresetName}</span>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleRandomize}
            title="Randomize aesthetic"
            aria-label="Randomize aesthetic"
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onReset}
            title="Reset to defaults"
            aria-label="Reset to defaults"
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <span className="w-px h-4 bg-zinc-800 mx-1" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onChangeDock('left')}
            title="Dock left"
            aria-label="Dock left"
            className={`p-1.5 rounded transition-colors cursor-pointer hidden md:inline-flex ${
              dockPosition === 'left' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
            }`}
          >
            <PanelLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeDock('bottom')}
            title="Dock bottom"
            aria-label="Dock bottom"
            className={`p-1.5 rounded transition-colors cursor-pointer hidden md:inline-flex ${
              dockPosition === 'bottom' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
            }`}
          >
            <PanelBottom className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeDock('right')}
            title="Dock right"
            aria-label="Dock right"
            className={`p-1.5 rounded transition-colors cursor-pointer hidden md:inline-flex ${
              dockPosition === 'right' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
            }`}
          >
            <PanelRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onToggleOpen(false)}
            title="Close Tweaks"
            aria-label="Close Tweaks"
            className="p-1.5 rounded hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors ml-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Direct Text Editing Toggle Strip */}
      <div className="flex items-center justify-between gap-2 px-4 py-2 border-b border-zinc-800 bg-zinc-900/90 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <Type className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
          <span className="text-[11px] text-zinc-300 truncate">
            {inlineEditEnabled
              ? 'Click any text on the page to edit directly'
              : 'Direct inline text editing paused'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onToggleInlineEdit(!inlineEditEnabled)}
          className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            inlineEditEnabled
              ? 'bg-white text-zinc-950 hover:bg-zinc-200'
              : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
          }`}
        >
          {inlineEditEnabled ? 'Edit Mode: On' : 'Edit Mode: Off'}
        </button>
      </div>

      {/* Body Focus Quick Jump Bar */}
      <div className="flex items-center gap-1.5 px-4 py-2 border-b border-zinc-800/80 bg-zinc-900/60 overflow-x-auto shrink-0">
        <span className="text-[11px] font-medium text-zinc-500 whitespace-nowrap mr-1">
          Inspect body:
        </span>
        {[
          {id: 'hero', label: 'Hero'},
          {id: 'capabilities', label: 'Capabilities'},
          {id: 'calibration', label: 'Modeler'},
          {id: 'case-studies', label: 'Cases'},
          {id: 'advisory', label: 'Principal'},
          {id: 'contact', label: 'Brief'},
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onJumpToSection(item.id)}
            className="px-2 py-1 text-[11px] font-medium rounded bg-zinc-800/70 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Primary Tabs */}
      <div className="grid grid-cols-6 border-b border-zinc-800 bg-zinc-900/30 shrink-0">
        {(
          [
            {id: 'presets', label: 'Presets'},
            {id: 'typography', label: 'Type'},
            {id: 'color', label: 'Color'},
            {id: 'layout', label: 'Body'},
            {id: 'copy', label: 'Copy'},
            {id: 'export', label: 'Tokens'},
          ] as {id: TweakTab; label: string}[]
        ).map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`py-2.5 text-xs font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'border-white text-white bg-zinc-900'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Scrollable Controls Body */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* TAB 1: PRESETS */}
        {activeTab === 'presets' && (
          <div className={isBottom ? 'grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3' : 'space-y-2.5'}>
            {AESTHETIC_PRESETS.map((preset) => {
              const isSelected = tweaks.presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onApplyPreset(preset.id)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-white bg-zinc-800/90'
                      : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700 hover:bg-zinc-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-semibold text-xs text-white">{preset.name}</span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span
                        className="w-3 h-3 rounded-sm border border-white/20"
                        style={{backgroundColor: preset.tweaks.accentHex}}
                      />
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                    </div>
                  </div>
                  <p className="text-[11px] text-zinc-400 leading-snug mb-2">{preset.subtitle}</p>
                  <div className="text-[11px] text-zinc-500 font-mono">
                    {preset.tweaks.displayFont} · {preset.tweaks.bodyFont}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* TAB 2: TYPOGRAPHY */}
        {activeTab === 'typography' && (
          <div className={isBottom ? 'grid grid-cols-1 md:grid-cols-3 gap-6' : 'space-y-5'}>
            <div className="space-y-4">
              <ControlSelect
                label="Display Headline Font"
                value={tweaks.displayFont}
                options={DISPLAY_FONTS.map((f) => ({value: f, label: f}))}
                onChange={(v) => onUpdate({presetId: 'custom', displayFont: v as DisplayFontOption})}
              />
              <ControlSelect
                label="Body Copy Font"
                value={tweaks.bodyFont}
                options={BODY_FONTS.map((f) => ({value: f, label: f}))}
                onChange={(v) => onUpdate({presetId: 'custom', bodyFont: v as BodyFontOption})}
              />
              <ControlSelect
                label="Telemetry / Data Mono Font"
                value={tweaks.monoFont}
                options={MONO_FONTS.map((f) => ({value: f, label: f}))}
                onChange={(v) => onUpdate({presetId: 'custom', monoFont: v as MonoFontOption})}
              />
              <ControlSegmented
                label="Display Font Weight"
                value={String(tweaks.displayWeight)}
                options={[
                  {value: '500', label: '500 Medium'},
                  {value: '600', label: '600 Semi'},
                  {value: '700', label: '700 Bold'},
                ]}
                onChange={(v) =>
                  onUpdate({presetId: 'custom', displayWeight: Number(v) as 500 | 600 | 700})
                }
              />
              <ControlSegmented
                label="Body Font Weight"
                value={String(tweaks.bodyWeight)}
                options={[
                  {value: '400', label: '400 Regular'},
                  {value: '500', label: '500 Medium'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', bodyWeight: Number(v) as 400 | 500})}
              />
            </div>

            <div className="space-y-4">
              <ControlSlider
                label="Base Body Size"
                value={tweaks.bodySizePx}
                min={13}
                max={20}
                step={0.5}
                unit="px"
                onChange={(v) => onUpdate({presetId: 'custom', bodySizePx: v})}
              />
              <ControlSlider
                label="Hero Headline Scale"
                value={tweaks.heroScale}
                min={0.8}
                max={1.35}
                step={0.05}
                unit="×"
                onChange={(v) => onUpdate({presetId: 'custom', heroScale: v})}
              />
              <ControlSlider
                label="Section Heading Scale"
                value={tweaks.sectionScale}
                min={0.85}
                max={1.3}
                step={0.05}
                unit="×"
                onChange={(v) => onUpdate({presetId: 'custom', sectionScale: v})}
              />
              <ControlSlider
                label="Body Line Height"
                value={tweaks.bodyLineHeight}
                min={1.35}
                max={1.95}
                step={0.02}
                unit=""
                onChange={(v) => onUpdate({presetId: 'custom', bodyLineHeight: v})}
              />
            </div>

            <div className="space-y-4">
              <ControlSlider
                label="Body Paragraph Measure"
                value={tweaks.bodyMeasureCh}
                min={50}
                max={84}
                step={2}
                unit="ch"
                onChange={(v) => onUpdate({presetId: 'custom', bodyMeasureCh: v})}
              />
              <ControlSlider
                label="Heading Letter Spacing"
                value={tweaks.displayTrackingEm}
                min={-0.05}
                max={0.03}
                step={0.005}
                unit="em"
                onChange={(v) => onUpdate({presetId: 'custom', displayTrackingEm: v})}
              />
              <ControlSlider
                label="Body Letter Spacing"
                value={tweaks.bodyTrackingEm}
                min={-0.02}
                max={0.03}
                step={0.005}
                unit="em"
                onChange={(v) => onUpdate({presetId: 'custom', bodyTrackingEm: v})}
              />
              <ControlSegmented
                label="Headline Line Wrapping"
                value={tweaks.headingWrap}
                options={[
                  {value: 'balance', label: 'Balance'},
                  {value: 'pretty', label: 'Pretty'},
                  {value: 'normal', label: 'Standard'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', headingWrap: v as HeadingWrap})}
              />
              <ControlSegmented
                label="Editorial Lead Paragraph"
                value={tweaks.leadEmphasis}
                options={[
                  {value: 'none', label: 'Plain'},
                  {value: 'larger', label: 'Lead Scale'},
                  {value: 'dropcap', label: 'Drop Cap'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', leadEmphasis: v as LeadEmphasis})}
              />
            </div>
          </div>
        )}

        {/* TAB 3: COLOR & SURFACE */}
        {activeTab === 'color' && (
          <div className={isBottom ? 'grid grid-cols-1 md:grid-cols-3 gap-6' : 'space-y-5'}>
            <div className="space-y-4">
              <div>
                <div className="text-xs font-medium text-zinc-300 mb-2">Canvas Palette</div>
                <div className="grid grid-cols-2 gap-1.5">
                  {CANVAS_OPTIONS.map((c) => {
                    const active = tweaks.canvasTheme === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => onUpdate({presetId: 'custom', canvasTheme: c.id})}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded border text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-white bg-zinc-800 text-white'
                            : 'border-zinc-800 bg-zinc-900/60 text-zinc-300 hover:border-zinc-700'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-sm border border-zinc-600 shrink-0"
                          style={{backgroundColor: c.swatch}}
                        />
                        <span className="truncate">{c.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-zinc-300">Accent Color</span>
                  <span className="text-[11px] font-mono text-zinc-400 uppercase">
                    {tweaks.accentHex}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {ACCENT_SWATCHES.map((swatch) => {
                    const active = tweaks.accentHex.toLowerCase() === swatch.hex.toLowerCase();
                    return (
                      <button
                        key={swatch.hex}
                        type="button"
                        onClick={() => onUpdate({presetId: 'custom', accentHex: swatch.hex})}
                        title={swatch.name}
                        aria-label={`Select accent ${swatch.name}`}
                        className={`w-7 h-7 rounded-md border transition-transform cursor-pointer ${
                          active ? 'border-white scale-110' : 'border-white/15 hover:scale-105'
                        }`}
                        style={{backgroundColor: swatch.hex}}
                      />
                    );
                  })}
                  <label
                    className="inline-flex items-center gap-1.5 px-2 h-7 rounded-md border border-zinc-700 bg-zinc-900 text-[11px] text-zinc-300 cursor-pointer hover:border-zinc-500"
                    title="Custom hex color"
                  >
                    <input
                      type="color"
                      value={tweaks.accentHex}
                      onChange={(e) => onUpdate({presetId: 'custom', accentHex: e.target.value})}
                      className="w-4 h-4 bg-transparent border-0 p-0 cursor-pointer"
                    />
                    <span>Custom</span>
                  </label>
                </div>
              </div>

              <ControlSegmented
                label="Neutral Undertone"
                value={tweaks.neutralTemp}
                options={[
                  {value: 'cool', label: 'Cool Slate'},
                  {value: 'neutral', label: 'Pure'},
                  {value: 'warm', label: 'Warm Stone'},
                ]}
                onChange={(v) =>
                  onUpdate({presetId: 'custom', neutralTemp: v as NeutralTemperature})
                }
              />
            </div>

            <div className="space-y-4">
              <ControlSegmented
                label="Card & Container Surface"
                value={tweaks.cardTreatment}
                options={[
                  {value: 'hairline', label: 'Hairline'},
                  {value: 'tonal', label: 'Tonal Fill'},
                  {value: 'elevated', label: 'Shadow'},
                  {value: 'borderless', label: 'Borderless'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', cardTreatment: v as CardTreatment})}
              />

              <ControlSegmented
                label="Background Pattern"
                value={tweaks.backgroundTexture}
                options={[
                  {value: 'none', label: 'Clean'},
                  {value: 'grid', label: '24px Grid'},
                  {value: 'dots', label: 'Dots'},
                  {value: 'ruled', label: 'Ruled'},
                ]}
                onChange={(v) =>
                  onUpdate({presetId: 'custom', backgroundTexture: v as BackgroundTexture})
                }
              />

              <ControlSegmented
                label="Photography Color Grading"
                value={tweaks.imageTreatment}
                options={[
                  {value: 'natural', label: 'Natural'},
                  {value: 'desaturated', label: 'Muted Lab'},
                  {value: 'monochrome', label: 'Monochrome'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', imageTreatment: v as ImageTreatment})}
              />
            </div>

            <div className="space-y-4">
              <ControlSlider
                label="Hero Overlay Scrim Opacity"
                value={tweaks.heroScrimOpacity}
                min={15}
                max={85}
                step={5}
                unit="%"
                onChange={(v) => onUpdate({presetId: 'custom', heroScrimOpacity: v})}
              />

              <ControlSegmented
                label="Text Link Styling"
                value={tweaks.linkStyle}
                options={[
                  {value: 'hover-underline', label: 'Hover Line'},
                  {value: 'always-underline', label: 'Underlined'},
                  {value: 'accent-only', label: 'Accent Hue'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', linkStyle: v as LinkStyle})}
              />

              <ControlSegmented
                label="Transition Speed"
                value={tweaks.motionSpeed}
                options={[
                  {value: 'instant', label: 'Instant'},
                  {value: 'crisp', label: 'Crisp 180ms'},
                  {value: 'smooth', label: 'Smooth 340ms'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', motionSpeed: v as MotionSpeed})}
              />
            </div>
          </div>
        )}

        {/* TAB 4: BODY & LAYOUT */}
        {activeTab === 'layout' && (
          <div className={isBottom ? 'grid grid-cols-1 md:grid-cols-3 gap-6' : 'space-y-5'}>
            <div className="space-y-4">
              <ControlSlider
                label="Body Container Width"
                value={tweaks.containerMaxPx}
                min={940}
                max={1400}
                step={20}
                unit="px"
                onChange={(v) => onUpdate({presetId: 'custom', containerMaxPx: v})}
              />

              <ControlSegmented
                label="Section Vertical Rhythm"
                value={tweaks.sectionRhythm}
                options={[
                  {value: 'compact', label: 'Compact'},
                  {value: 'balanced', label: 'Balanced'},
                  {value: 'airy', label: 'Airy'},
                  {value: 'monumental', label: 'Monumental'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', sectionRhythm: v as SectionRhythm})}
              />

              <ControlSegmented
                label="Hero Architecture"
                value={tweaks.heroComposition}
                options={[
                  {value: 'asymmetric-60', label: '60/40 Split'},
                  {value: 'split-50', label: '50/50 Split'},
                  {value: 'centered-stack', label: 'Centered'},
                  {value: 'editorial-left', label: 'Editorial'},
                ]}
                onChange={(v) =>
                  onUpdate({presetId: 'custom', heroComposition: v as HeroComposition})
                }
              />

              <ControlSegmented
                label="Capabilities Layout"
                value={tweaks.capabilitiesLayout}
                options={[
                  {value: 'bento', label: 'Bento'},
                  {value: 'numbered-rows', label: 'Rows'},
                  {value: 'grid-2', label: '2-Col'},
                  {value: 'grid-3', label: '3-Col'},
                ]}
                onChange={(v) =>
                  onUpdate({presetId: 'custom', capabilitiesLayout: v as CapabilitiesLayout})
                }
              />
            </div>

            <div className="space-y-4">
              <ControlSegmented
                label="Case Studies Layout"
                value={tweaks.caseStudiesLayout}
                options={[
                  {value: 'featured-split', label: 'Featured'},
                  {value: 'grid-2', label: 'Cards'},
                  {value: 'alternating', label: 'Alternating'},
                  {value: 'table', label: 'Data Table'},
                ]}
                onChange={(v) =>
                  onUpdate({presetId: 'custom', caseStudiesLayout: v as CaseStudiesLayout})
                }
              />

              <ControlSegmented
                label="Corner Radius Scale"
                value={tweaks.radiusScale}
                options={[
                  {value: 'sharp', label: '0px Sharp'},
                  {value: 'technical', label: '4px Tech'},
                  {value: 'modern', label: '10px Mod'},
                  {value: 'soft', label: '18px Soft'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', radiusScale: v as RadiusScale})}
              />

              <ControlSlider
                label="Card Internal Padding"
                value={tweaks.cardPaddingPx}
                min={16}
                max={40}
                step={2}
                unit="px"
                onChange={(v) => onUpdate({presetId: 'custom', cardPaddingPx: v})}
              />

              <ControlSegmented
                label="Section Divider Rule"
                value={tweaks.dividerStyle}
                options={[
                  {value: 'hairline', label: '1px Line'},
                  {value: 'dashed', label: 'Dashed'},
                  {value: 'structural', label: '2px Rule'},
                  {value: 'whitespace', label: 'None'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', dividerStyle: v as DividerStyle})}
              />
            </div>

            <div className="space-y-4">
              <ControlSegmented
                label="Button Geometry"
                value={tweaks.buttonStyle}
                options={[
                  {value: 'sharp', label: 'Sharp'},
                  {value: 'rounded', label: 'Rounded'},
                  {value: 'capsule', label: 'Capsule'},
                  {value: 'outline', label: 'Outline'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', buttonStyle: v as ButtonStyle})}
              />

              <ControlSegmented
                label="Editorial Numbering"
                value={tweaks.indexStyle}
                options={[
                  {value: 'numeric', label: '01. Digits'},
                  {value: 'roman', label: 'I. Roman'},
                  {value: 'none', label: 'Unnumbered'},
                ]}
                onChange={(v) => onUpdate({presetId: 'custom', indexStyle: v as IndexStyle})}
              />

              <div>
                <div className="text-xs font-medium text-zinc-300 mb-2">
                  Body Section Composition
                </div>
                <div className="space-y-1.5">
                  {SECTION_LABELS.map((sec) => {
                    const checked = tweaks.visibleSections[sec.key];
                    return (
                      <label
                        key={sec.key}
                        className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-900 cursor-pointer"
                      >
                        <span className="text-xs text-zinc-200">{sec.label}</span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            onUpdate({
                              presetId: 'custom',
                              visibleSections: {
                                ...tweaks.visibleSections,
                                [sec.key]: e.target.checked,
                              },
                            })
                          }
                          className="accent-white w-3.5 h-3.5 cursor-pointer"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: COPY EDITOR */}
        {activeTab === 'copy' && (
          <div className={isBottom ? 'grid grid-cols-1 md:grid-cols-3 gap-6' : 'space-y-4'}>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-white">Header & Hero Copy</span>
                {copyModified && (
                  <button
                    type="button"
                    onClick={onResetCopy}
                    className="text-[11px] text-zinc-300 hover:text-white underline underline-offset-2 cursor-pointer"
                  >
                    Reset all text
                  </button>
                )}
              </div>
              <ControlInput
                label="Brand Wordmark"
                value={copy.brandName}
                onChange={(v) => onUpdateCopy({brandName: v})}
              />
              <ControlInput
                label="Top Bar Primary CTA"
                value={copy.headerCta}
                onChange={(v) => onUpdateCopy({headerCta: v})}
              />
              <ControlInput
                label="Hero Kicker"
                value={copy.heroKicker}
                onChange={(v) => onUpdateCopy({heroKicker: v})}
              />
            </div>

            <div className="space-y-3">
              <ControlTextarea
                label="Hero Headline"
                value={copy.heroHeadline}
                rows={2}
                onChange={(v) => onUpdateCopy({heroHeadline: v})}
              />
              <ControlTextarea
                label="Hero Lead Paragraph"
                value={copy.heroLead}
                rows={3}
                onChange={(v) => onUpdateCopy({heroLead: v})}
              />
              <div className="grid grid-cols-2 gap-2">
                <ControlInput
                  label="Hero Primary CTA"
                  value={copy.heroPrimaryCta}
                  onChange={(v) => onUpdateCopy({heroPrimaryCta: v})}
                />
                <ControlInput
                  label="Hero Secondary CTA"
                  value={copy.heroSecondaryCta}
                  onChange={(v) => onUpdateCopy({heroSecondaryCta: v})}
                />
              </div>
            </div>

            <div className="space-y-3">
              <ControlInput
                label="Capabilities Section Heading"
                value={copy.capabilitiesTitle}
                onChange={(v) => onUpdateCopy({capabilitiesTitle: v})}
              />
              <ControlInput
                label="Case Studies Section Heading"
                value={copy.caseStudiesTitle}
                onChange={(v) => onUpdateCopy({caseStudiesTitle: v})}
              />
              <ControlInput
                label="Principal Name"
                value={copy.principal.name}
                onChange={(v) => onUpdateCopy({principal: {...copy.principal, name: v}})}
              />
              <ControlTextarea
                label="Principal Quote"
                value={copy.principal.quote}
                rows={2}
                onChange={(v) => onUpdateCopy({principal: {...copy.principal, quote: v}})}
              />
            </div>
          </div>
        )}

        {/* TAB 6: TOKENS & EXPORT */}
        {activeTab === 'export' && (
          <div className={isBottom ? 'grid grid-cols-1 md:grid-cols-2 gap-4' : 'space-y-4'}>
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-zinc-300">CSS Custom Properties</span>
                <button
                  type="button"
                  onClick={() => handleCopy('css')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-xs text-white cursor-pointer"
                >
                  {copiedType === 'css' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedType === 'css' ? 'Copied' : 'Copy CSS'}</span>
                </button>
              </div>
              <pre className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 overflow-x-auto max-h-56">
                {cssTokenOutput}
              </pre>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-zinc-300">Design Token JSON</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopy('json')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-zinc-800 hover:bg-zinc-700 text-xs text-white cursor-pointer"
                  >
                    {copiedType === 'json' ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    <span>{copiedType === 'json' ? 'Copied' : 'Copy JSON'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadJson}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white text-zinc-950 hover:bg-zinc-200 text-xs font-medium cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
              <pre className="p-3 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] font-mono text-zinc-300 overflow-x-auto max-h-44">
                {jsonTokenOutput}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status & Quick Reset Footer */}
      <div className="flex items-center justify-between px-4 py-2.5 border-t border-zinc-800 bg-zinc-950 text-[11px] text-zinc-400 shrink-0">
        <span>
          {tweaks.displayFont} / {tweaks.bodySizePx}px / {tweaks.containerMaxPx}px
        </span>
        {JSON.stringify(tweaks) !== JSON.stringify(DEFAULT_TWEAKS) && (
          <button
            type="button"
            onClick={onReset}
            className="text-zinc-200 hover:text-white underline underline-offset-2 cursor-pointer"
          >
            Reset all tweaks
          </button>
        )}
      </div>
    </aside>
  );
};

/* ---------- Subcontrols ---------- */

interface ControlSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (value: number) => void;
}

const ControlSlider: React.FC<ControlSliderProps> = ({
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}) => (
  <div>
    <div className="flex items-center justify-between mb-1.5">
      <span className="text-xs font-medium text-zinc-300">{label}</span>
      <span className="text-[11px] font-mono text-zinc-400 tabular-nums">
        {value}
        {unit}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full accent-white cursor-pointer"
    />
  </div>
);

interface ControlSelectProps {
  label: string;
  value: string;
  options: {value: string; label: string}[];
  onChange: (value: string) => void;
}

const ControlSelect: React.FC<ControlSelectProps> = ({label, value, options, onChange}) => (
  <div>
    <label className="block text-xs font-medium text-zinc-300 mb-1.5">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 cursor-pointer"
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

interface ControlSegmentedProps {
  label: string;
  value: string;
  options: {value: string; label: string}[];
  onChange: (value: string) => void;
}

const ControlSegmented: React.FC<ControlSegmentedProps> = ({label, value, options, onChange}) => (
  <div>
    <div className="text-xs font-medium text-zinc-300 mb-1.5">{label}</div>
    <div
      className="grid gap-1 p-1 rounded-md bg-zinc-900 border border-zinc-800"
      style={{gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))`}}
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`px-1.5 py-1 text-[11px] font-medium rounded transition-colors truncate cursor-pointer ${
              active ? 'bg-zinc-100 text-zinc-950' : 'text-zinc-400 hover:text-white'
            }`}
            title={opt.label}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  </div>
);

interface ControlInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

const ControlInput: React.FC<ControlInputProps> = ({label, value, onChange}) => (
  <div>
    <label className="block text-[11px] font-medium text-zinc-400 mb-1">{label}</label>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500"
    />
  </div>
);

interface ControlTextareaProps {
  label: string;
  value: string;
  rows?: number;
  onChange: (value: string) => void;
}

const ControlTextarea: React.FC<ControlTextareaProps> = ({
  label,
  value,
  rows = 3,
  onChange,
}) => (
  <div>
    <label className="block text-[11px] font-medium text-zinc-400 mb-1">{label}</label>
    <textarea
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-800 text-xs text-white focus:outline-none focus:border-zinc-500 leading-relaxed"
    />
  </div>
);

