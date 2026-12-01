import React, {useEffect, useMemo, useState} from 'react';
import {ConsultingBody} from './components/ConsultingBody';
import {TweaksWorkbench} from './components/TweaksWorkbench';
import {AESTHETIC_PRESETS, DEFAULT_TWEAKS, resolveThemePalette} from './data/presets';
import {DEFAULT_SITE_COPY, SiteCopy} from './types/siteCopy';
import {DesignTweaks, TweaksDockPosition} from './types/tweaks';

const STORAGE_KEY = 'vespera-design-tweaks-v1';
const COPY_STORAGE_KEY = 'vespera-site-copy-v1';

export default function App() {
  const [tweaks, setTweaks] = useState<DesignTweaks>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_TWEAKS,
          ...parsed,
          visibleSections: {
            ...DEFAULT_TWEAKS.visibleSections,
            ...(parsed.visibleSections ?? {}),
          },
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_TWEAKS;
  });

  const [siteCopy, setSiteCopy] = useState<SiteCopy>(() => {
    try {
      const saved = localStorage.getItem(COPY_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_SITE_COPY,
          ...parsed,
          principal: {
            ...DEFAULT_SITE_COPY.principal,
            ...(parsed.principal ?? {}),
          },
        };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_SITE_COPY;
  });

  const [tweaksOpen, setTweaksOpen] = useState<boolean>(false);
  const [inlineEditEnabled, setInlineEditEnabled] = useState<boolean>(true);
  const [dockPosition, setDockPosition] = useState<TweaksDockPosition>('right');

  const palette = useMemo(
    () => resolveThemePalette(tweaks.canvasTheme, tweaks.neutralTemp),
    [tweaks.canvasTheme, tweaks.neutralTemp],
  );

  // Sync Tailwind .dark class on <html> and persist tweaks + copy locally
  useEffect(() => {
    if (palette.isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tweaks));
    } catch {
      // Ignore storage quota errors
    }
  }, [palette.isDark, tweaks]);

  useEffect(() => {
    try {
      localStorage.setItem(COPY_STORAGE_KEY, JSON.stringify(siteCopy));
    } catch {
      // Ignore storage quota errors
    }
  }, [siteCopy]);

  const rootCssVars = useMemo(() => {
    const motionMs =
      tweaks.motionSpeed === 'instant'
        ? '0ms'
        : tweaks.motionSpeed === 'smooth'
          ? '340ms'
          : '180ms';

    const displayFallback =
      tweaks.displayFont === 'Fraunces' || tweaks.displayFont === 'Playfair Display'
        ? 'serif'
        : 'sans-serif';
    const bodyFallback =
      tweaks.bodyFont === 'Source Serif 4' || tweaks.bodyFont === 'Lora'
        ? 'serif'
        : 'sans-serif';

    return {
      '--twk-display-font': `"${tweaks.displayFont}", ${displayFallback}`,
      '--twk-body-font': `"${tweaks.bodyFont}", ${bodyFallback}`,
      '--twk-mono-font': `"${tweaks.monoFont}", monospace`,
      '--twk-body-size': `${tweaks.bodySizePx}px`,
      '--twk-body-lh': String(tweaks.bodyLineHeight),
      '--twk-body-measure': `${tweaks.bodyMeasureCh}ch`,
      '--twk-display-tracking': `${tweaks.displayTrackingEm}em`,
      '--twk-body-tracking': `${tweaks.bodyTrackingEm}em`,
      '--twk-display-weight': String(tweaks.displayWeight),
      '--twk-body-weight': String(tweaks.bodyWeight),
      '--twk-heading-wrap': tweaks.headingWrap,
      '--twk-bg': palette.bg,
      '--twk-surface': palette.surface,
      '--twk-surface-alt': palette.surfaceAlt,
      '--twk-text': palette.text,
      '--twk-text-muted': palette.textMuted,
      '--twk-border': palette.border,
      '--twk-border-strong': palette.borderStrong,
      '--twk-grid-line': palette.gridLine,
      '--twk-grid-dot': palette.gridDot,
      '--twk-accent': tweaks.accentHex,
      '--twk-motion': motionMs,
    } as React.CSSProperties;
  }, [tweaks, palette]);

  const handleUpdateTweaks = (partial: Partial<DesignTweaks>) => {
    setTweaks((prev) => ({...prev, ...partial}));
  };

  const handleUpdateCopy = (partial: Partial<SiteCopy>) => {
    setSiteCopy((prev) => ({...prev, ...partial}));
  };

  const handleResetCopy = () => {
    setSiteCopy(DEFAULT_SITE_COPY);
  };

  const handleApplyPreset = (presetId: string) => {
    const found = AESTHETIC_PRESETS.find((p) => p.id === presetId);
    if (found) {
      setTweaks(found.tweaks);
    }
  };

  const handleReset = () => {
    setTweaks(DEFAULT_TWEAKS);
  };

  const handleJumpToSection = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const dockPaddingClass = !tweaksOpen
    ? ''
    : dockPosition === 'right'
      ? 'lg:pr-[400px]'
      : dockPosition === 'left'
        ? 'lg:pl-[400px]'
        : 'pb-[46vh]';

  const canEditText = tweaksOpen && inlineEditEnabled;

  return (
    <div
      className={`vespera-root min-h-screen transition-[padding] duration-200 ${dockPaddingClass}`}
      style={rootCssVars}
    >
      <ConsultingBody
        tweaks={tweaks}
        palette={palette}
        copy={siteCopy}
        canEditText={canEditText}
        onUpdateCopy={handleUpdateCopy}
        onOpenTweaks={() => setTweaksOpen(true)}
      />

      <TweaksWorkbench
        tweaks={tweaks}
        copy={siteCopy}
        inlineEditEnabled={inlineEditEnabled}
        isOpen={tweaksOpen}
        dockPosition={dockPosition}
        onToggleOpen={setTweaksOpen}
        onToggleInlineEdit={setInlineEditEnabled}
        onChangeDock={setDockPosition}
        onUpdate={handleUpdateTweaks}
        onUpdateCopy={handleUpdateCopy}
        onResetCopy={handleResetCopy}
        onApplyPreset={handleApplyPreset}
        onReset={handleReset}
        onJumpToSection={handleJumpToSection}
      />
    </div>
  );
}
