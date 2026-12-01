import React, {useMemo, useState} from 'react';
import {AlertCircle, ArrowRight, CheckCircle2, ChevronDown, ChevronUp, SlidersHorizontal} from 'lucide-react';
import {CaseStudyItem, PRINCIPAL_PROFILE} from '../data/consultingData';
import {getContrastTextColor, ThemePalette} from '../data/presets';
import {SiteCopy} from '../types/siteCopy';
import {DesignTweaks} from '../types/tweaks';
import {CalibrationModel} from './CalibrationModel';
import {EditableText} from './EditableText';
import {ResilientImage} from './ResilientImage';

interface ConsultingBodyProps {
  tweaks: DesignTweaks;
  palette: ThemePalette;
  copy: SiteCopy;
  canEditText: boolean;
  onUpdateCopy: (partial: Partial<SiteCopy>) => void;
  onOpenTweaks: () => void;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export const ConsultingBody: React.FC<ConsultingBodyProps> = ({
  tweaks,
  palette,
  copy,
  canEditText,
  onUpdateCopy,
  onOpenTweaks,
}) => {
  const [domainFilter, setDomainFilter] = useState<'All' | CaseStudyItem['domain']>('All');
  const [expandedStudyId, setExpandedStudyId] = useState<string | null>('wearable-vo2-510k');
  const [selectedTier, setSelectedTier] = useState<string>('Validation Study Architecture');

  // Intake form state
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    organization: '',
    domain: 'Cardiorespiratory & Wearables',
    brief: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedBrief, setSubmittedBrief] = useState<typeof formState | null>(null);

  const radiusPx = useMemo(() => {
    switch (tweaks.radiusScale) {
      case 'sharp':
        return '0px';
      case 'technical':
        return '4px';
      case 'modern':
        return '10px';
      case 'soft':
        return '18px';
    }
  }, [tweaks.radiusScale]);

  const sectionPadY = useMemo(() => {
    switch (tweaks.sectionRhythm) {
      case 'compact':
        return 'py-12';
      case 'balanced':
        return 'py-20';
      case 'airy':
        return 'py-28';
      case 'monumental':
        return 'py-36';
    }
  }, [tweaks.sectionRhythm]);

  const cardStyle: React.CSSProperties = useMemo(() => {
    if (tweaks.cardTreatment === 'borderless') {
      return {
        backgroundColor: 'transparent',
        border: '1px solid transparent',
      };
    }
    if (tweaks.cardTreatment === 'tonal') {
      return {
        backgroundColor: palette.surface,
        border: '1px solid transparent',
      };
    }
    if (tweaks.cardTreatment === 'elevated') {
      return {
        backgroundColor: palette.isDark ? palette.surface : '#FFFFFF',
        border: `1px solid ${palette.border}`,
        boxShadow: palette.isDark
          ? '0 10px 30px -12px rgba(0,0,0,0.65)'
          : '0 12px 32px -14px rgba(15,23,42,0.12)',
      };
    }
    return {
      backgroundColor: palette.surface,
      border: `1px solid ${palette.border}`,
    };
  }, [tweaks.cardTreatment, palette]);

  const dividerBorderStyle: React.CSSProperties = useMemo(() => {
    if (tweaks.dividerStyle === 'whitespace') return {};
    if (tweaks.dividerStyle === 'dashed') {
      return {borderTop: `1px dashed ${palette.borderStrong}`};
    }
    if (tweaks.dividerStyle === 'structural') {
      return {borderTop: `2px solid ${palette.borderStrong}`};
    }
    return {borderTop: `1px solid ${palette.border}`};
  }, [tweaks.dividerStyle, palette]);

  const accentContrastText = useMemo(
    () => getContrastTextColor(tweaks.accentHex),
    [tweaks.accentHex],
  );

  const primaryButtonStyle: React.CSSProperties = useMemo(() => {
    const borderRadius =
      tweaks.buttonStyle === 'sharp'
        ? '0px'
        : tweaks.buttonStyle === 'capsule'
          ? '9999px'
          : '6px';

    if (tweaks.buttonStyle === 'outline') {
      return {
        backgroundColor: 'transparent',
        color: 'var(--twk-accent)',
        border: '1.5px solid var(--twk-accent)',
        borderRadius,
      };
    }

    return {
      backgroundColor: 'var(--twk-accent)',
      color: accentContrastText,
      border: '1px solid var(--twk-accent)',
      borderRadius,
    };
  }, [tweaks.buttonStyle, accentContrastText]);

  const secondaryButtonStyle: React.CSSProperties = useMemo(() => {
    const borderRadius =
      tweaks.buttonStyle === 'sharp'
        ? '0px'
        : tweaks.buttonStyle === 'capsule'
          ? '9999px'
          : '6px';
    return {
      backgroundColor: 'transparent',
      color: palette.text,
      border: `1px solid ${palette.borderStrong}`,
      borderRadius,
    };
  }, [tweaks.buttonStyle, palette]);

  const linkClass =
    tweaks.linkStyle === 'always-underline'
      ? 'underline underline-offset-4'
      : tweaks.linkStyle === 'accent-only'
        ? 'hover:opacity-80'
        : 'hover:underline underline-offset-4';

  const formatIndex = (idx: number) => {
    if (tweaks.indexStyle === 'none') return '';
    if (tweaks.indexStyle === 'roman') return `${ROMAN_NUMERALS[idx] ?? idx + 1}. `;
    return `${String(idx + 1).padStart(2, '0')}. `;
  };

  const leadParagraphClass =
    tweaks.leadEmphasis === 'dropcap'
      ? 'vespera-lead-drop'
      : tweaks.leadEmphasis === 'larger'
        ? 'text-[1.08em]'
        : '';

  const filteredStudies = useMemo(() => {
    if (domainFilter === 'All') return copy.caseStudies;
    return copy.caseStudies.filter((s) => s.domain === domainFilter);
  }, [domainFilter, copy.caseStudies]);

  const updateHeroMetric = (index: number, field: 'label' | 'value' | 'unit' | 'context', val: string) => {
    const next = copy.heroMetrics.map((m, i) => (i === index ? {...m, [field]: val} : m));
    onUpdateCopy({heroMetrics: next});
  };

  const updateCapability = (
    id: string,
    field: 'title' | 'domain' | 'deliverable' | 'summary' | 'metricsLabel' | 'metricsValue',
    val: string,
  ) => {
    const next = copy.capabilities.map((c) => (c.id === id ? {...c, [field]: val} : c));
    onUpdateCopy({capabilities: next});
  };

  const updateCaseStudy = (
    id: string,
    field:
      | 'title'
      | 'clientType'
      | 'timeframe'
      | 'headlineMetric'
      | 'headlineUnit'
      | 'baselineComparison'
      | 'summary',
    val: string,
  ) => {
    const next = copy.caseStudies.map((s) => (s.id === id ? {...s, [field]: val} : s));
    onUpdateCopy({caseStudies: next});
  };

  const updateCaseStudyMethodology = (id: string, stepIdx: number, val: string) => {
    const next = copy.caseStudies.map((s) => {
      if (s.id !== id) return s;
      const methodology = s.methodology.map((step, i) => (i === stepIdx ? val : step));
      return {...s, methodology};
    });
    onUpdateCopy({caseStudies: next});
  };

  const updateEngagementTier = (
    id: string,
    field: 'name' | 'duration' | 'cadence' | 'scope',
    val: string,
  ) => {
    const next = copy.engagementTiers.map((t) => (t.id === id ? {...t, [field]: val} : t));
    onUpdateCopy({engagementTiers: next});
  };

  const updateTierDeliverable = (id: string, delivIdx: number, val: string) => {
    const next = copy.engagementTiers.map((t) => {
      if (t.id !== id) return t;
      const deliverables = t.deliverables.map((d, i) => (i === delivIdx ? val : d));
      return {...t, deliverables};
    });
    onUpdateCopy({engagementTiers: next});
  };

  const handleRequestWithTier = (tierName: string) => {
    setSelectedTier(tierName);
    const el = document.getElementById('contact');
    el?.scrollIntoView({behavior: 'smooth'});
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = formState.email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!formState.name.trim()) {
      setFormError('Please provide your full name.');
      return;
    }
    if (!emailValid) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (!formState.organization.trim()) {
      setFormError('Please include your organization or research team name.');
      return;
    }
    if (formState.brief.trim().length < 20) {
      setFormError('Please share at least a brief 1–2 sentence overview of the physiological objective.');
      return;
    }

    setFormError(null);
    setSubmittedBrief({...formState});
  };

  const textureClass =
    tweaks.backgroundTexture === 'grid'
      ? 'vespera-bg-grid'
      : tweaks.backgroundTexture === 'dots'
        ? 'vespera-bg-dots'
        : tweaks.backgroundTexture === 'ruled'
          ? 'vespera-bg-ruled'
          : '';

  const containerStyle: React.CSSProperties = {
    maxWidth: `${tweaks.containerMaxPx}px`,
  };

  return (
    <div className={`min-h-screen ${textureClass}`}>
      {/* TOP BAR CONTRACT: Strictly 3 zones separated by gap-8 */}
      <header
        style={{
          borderBottom: `1px solid ${palette.border}`,
          backgroundColor: palette.bg,
        }}
      >
        <div
          className="mx-auto px-6 py-4 flex items-center justify-between gap-8"
          style={containerStyle}
        >
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            className="vespera-display text-lg whitespace-nowrap shrink-0"
            style={{color: palette.text}}
          >
            <EditableText
              value={copy.brandName}
              onChange={(val) => onUpdateCopy({brandName: val})}
              canEdit={canEditText}
            />
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            style={{color: palette.textMuted}}
          >
            <a
              href="#capabilities"
              className={`${linkClass} transition-colors whitespace-nowrap shrink-0 hover:text-[var(--twk-text)]`}
            >
              Capabilities
            </a>
            <a
              href="#calibration"
              className={`${linkClass} transition-colors whitespace-nowrap shrink-0 hover:text-[var(--twk-text)]`}
            >
              Calibration
            </a>
            <a
              href="#case-studies"
              className={`${linkClass} transition-colors whitespace-nowrap shrink-0 hover:text-[var(--twk-text)]`}
            >
              Case Studies
            </a>
            <button
              type="button"
              onClick={onOpenTweaks}
              className={`${linkClass} inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer`}
              style={{color: 'var(--twk-accent)'}}
            >
              <span>Tweaks</span>
            </button>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
              style={primaryButtonStyle}
            >
              <EditableText
                value={copy.headerCta}
                onChange={(val) => onUpdateCopy({headerCta: val})}
                canEdit={canEditText}
              />
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section id="hero" className={sectionPadY}>
          <div className="mx-auto px-6" style={containerStyle}>
            {tweaks.heroComposition === 'centered-stack' ? (
              <div className="space-y-10">
                <div className="max-w-3xl mx-auto text-center">
                  <p
                    className="text-xs font-medium tracking-wide mb-4"
                    style={{color: 'var(--twk-text-muted)'}}
                  >
                    <EditableText
                      value={copy.heroKicker}
                      onChange={(val) => onUpdateCopy({heroKicker: val})}
                      canEdit={canEditText}
                    />
                  </p>
                  <h1
                    className="vespera-display mx-auto mb-5"
                    style={{
                      fontSize: `calc(clamp(2.25rem, 4vw, 3.75rem) * ${tweaks.heroScale})`,
                      lineHeight: 1.08,
                    }}
                  >
                    <EditableText
                      value={copy.heroHeadline}
                      onChange={(val) => onUpdateCopy({heroHeadline: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </h1>
                  <p
                    className={`vespera-measure mx-auto mb-8 ${leadParagraphClass}`}
                    style={{color: palette.textMuted}}
                  >
                    <EditableText
                      value={copy.heroLead}
                      onChange={(val) => onUpdateCopy({heroLead: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                      style={primaryButtonStyle}
                    >
                      <EditableText
                        value={copy.heroPrimaryCta}
                        onChange={(val) => onUpdateCopy({heroPrimaryCta: val})}
                        canEdit={canEditText}
                      />
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#case-studies"
                      className="inline-flex items-center px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                      style={secondaryButtonStyle}
                    >
                      <EditableText
                        value={copy.heroSecondaryCta}
                        onChange={(val) => onUpdateCopy({heroSecondaryCta: val})}
                        canEdit={canEditText}
                      />
                    </a>
                  </div>
                </div>

                <div
                  className="relative overflow-hidden"
                  style={{borderRadius: radiusPx, border: `1px solid ${palette.border}`}}
                >
                  <ResilientImage
                    src="/src/assets/images/hero_physiology_lab_1796153747858.jpg"
                    alt="Cardiopulmonary ergometry and metabolic cart testing in the Vespera physiology lab"
                    treatment={tweaks.imageTreatment}
                    className="w-full aspect-[16/9] object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between text-white"
                    style={{
                      background: `linear-gradient(to top, rgba(0,0,0,${tweaks.heroScrimOpacity / 100}) 0%, rgba(0,0,0,${(tweaks.heroScrimOpacity / 100) * 0.4}) 55%, transparent 100%)`,
                    }}
                  >
                    <p className="text-xs sm:text-sm font-medium max-w-xl">
                      <EditableText
                        value={copy.heroCaptionCentered}
                        onChange={(val) => onUpdateCopy({heroCaptionCentered: val})}
                        canEdit={canEditText}
                      />
                    </p>
                  </div>
                </div>
              </div>
            ) : tweaks.heroComposition === 'editorial-left' ? (
              <div className="space-y-10">
                <div className="max-w-4xl">
                  <p
                    className="text-xs font-medium tracking-wide mb-4"
                    style={{color: 'var(--twk-text-muted)'}}
                  >
                    <EditableText
                      value={copy.heroKicker}
                      onChange={(val) => onUpdateCopy({heroKicker: val})}
                      canEdit={canEditText}
                    />
                  </p>
                  <h1
                    className="vespera-display mb-6"
                    style={{
                      fontSize: `calc(clamp(2.35rem, 4.4vw, 4rem) * ${tweaks.heroScale})`,
                      lineHeight: 1.06,
                    }}
                  >
                    <EditableText
                      value={copy.heroHeadline}
                      onChange={(val) => onUpdateCopy({heroHeadline: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </h1>
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <p
                      className={`vespera-measure ${leadParagraphClass}`}
                      style={{color: palette.textMuted}}
                    >
                      <EditableText
                        value={copy.heroLead}
                        onChange={(val) => onUpdateCopy({heroLead: val})}
                        canEdit={canEditText}
                        multiline
                      />
                    </p>
                    <div className="flex items-center gap-3 shrink-0">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0"
                        style={primaryButtonStyle}
                      >
                        <EditableText
                          value={copy.heroPrimaryCta}
                          onChange={(val) => onUpdateCopy({heroPrimaryCta: val})}
                          canEdit={canEditText}
                        />
                        <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="relative overflow-hidden"
                  style={{borderRadius: radiusPx, border: `1px solid ${palette.border}`}}
                >
                  <ResilientImage
                    src="/src/assets/images/hero_physiology_lab_1796153747858.jpg"
                    alt="Cardiopulmonary ergometry and metabolic cart testing in the Vespera physiology lab"
                    treatment={tweaks.imageTreatment}
                    className="w-full aspect-[16/9] max-h-[520px] object-cover"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: `linear-gradient(to top, rgba(0,0,0,${tweaks.heroScrimOpacity / 100}) 0%, transparent 55%)`,
                    }}
                  />
                </div>
              </div>
            ) : (
              /* split-50 or asymmetric-60 */
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
                <div
                  className={`${
                    tweaks.heroComposition === 'asymmetric-60' ? 'lg:col-span-7' : 'lg:col-span-6'
                  } flex flex-col justify-between gap-8`}
                >
                  <div>
                    <p
                      className="text-xs font-medium tracking-wide mb-4"
                      style={{color: 'var(--twk-text-muted)'}}
                    >
                      <EditableText
                        value={copy.heroKicker}
                        onChange={(val) => onUpdateCopy({heroKicker: val})}
                        canEdit={canEditText}
                      />
                    </p>
                    <h1
                      className="vespera-display mb-5"
                      style={{
                        fontSize: `calc(clamp(2.25rem, 3.8vw, 3.6rem) * ${tweaks.heroScale})`,
                        lineHeight: 1.08,
                      }}
                    >
                      <EditableText
                        value={copy.heroHeadline}
                        onChange={(val) => onUpdateCopy({heroHeadline: val})}
                        canEdit={canEditText}
                        multiline
                      />
                    </h1>
                    <p
                      className={`vespera-measure ${leadParagraphClass}`}
                      style={{color: palette.textMuted}}
                    >
                      <EditableText
                        value={copy.heroLead}
                        onChange={(val) => onUpdateCopy({heroLead: val})}
                        canEdit={canEditText}
                        multiline
                      />
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0"
                      style={primaryButtonStyle}
                    >
                      <EditableText
                        value={copy.heroPrimaryCta}
                        onChange={(val) => onUpdateCopy({heroPrimaryCta: val})}
                        canEdit={canEditText}
                      />
                      <ArrowRight className="w-4 h-4" />
                    </a>
                    <a
                      href="#capabilities"
                      className="inline-flex items-center px-5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                      style={secondaryButtonStyle}
                    >
                      <EditableText
                        value={copy.heroSecondaryCta}
                        onChange={(val) => onUpdateCopy({heroSecondaryCta: val})}
                        canEdit={canEditText}
                      />
                    </a>
                  </div>
                </div>

                <div
                  className={`${
                    tweaks.heroComposition === 'asymmetric-60' ? 'lg:col-span-5' : 'lg:col-span-6'
                  } relative overflow-hidden min-h-[300px]`}
                  style={{borderRadius: radiusPx, border: `1px solid ${palette.border}`}}
                >
                  <ResilientImage
                    src="/src/assets/images/hero_physiology_lab_1796153747858.jpg"
                    alt="Cardiopulmonary ergometry and metabolic cart testing in the Vespera physiology lab"
                    treatment={tweaks.imageTreatment}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 p-5 text-white"
                    style={{
                      background: `linear-gradient(to top, rgba(0,0,0,${tweaks.heroScrimOpacity / 100}) 0%, transparent 100%)`,
                    }}
                  >
                    <p className="text-xs font-medium opacity-95">
                      <EditableText
                        value={copy.heroCaptionSplit}
                        onChange={(val) => onUpdateCopy({heroCaptionSplit: val})}
                        canEdit={canEditText}
                      />
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Full-width 4-column KPI strip below hero split */}
            {tweaks.visibleSections.heroMetrics && (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 pt-8"
                style={{borderTop: `1px solid ${palette.border}`}}
              >
                {copy.heroMetrics.map((kpi, idx) => (
                  <div key={idx}>
                    <div
                      className="text-xs font-medium mb-1"
                      style={{color: palette.textMuted}}
                    >
                      <EditableText
                        value={kpi.label}
                        onChange={(val) => updateHeroMetric(idx, 'label', val)}
                        canEdit={canEditText}
                      />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="vespera-mono text-2xl font-semibold">
                        <EditableText
                          value={kpi.value}
                          onChange={(val) => updateHeroMetric(idx, 'value', val)}
                          canEdit={canEditText}
                        />
                      </span>
                      <span
                        className="vespera-mono text-xs"
                        style={{color: 'var(--twk-accent)'}}
                      >
                        <EditableText
                          value={kpi.unit}
                          onChange={(val) => updateHeroMetric(idx, 'unit', val)}
                          canEdit={canEditText}
                        />
                      </span>
                    </div>
                    <div
                      className="text-xs mt-1"
                      style={{color: palette.textMuted}}
                    >
                      <EditableText
                        value={kpi.context}
                        onChange={(val) => updateHeroMetric(idx, 'context', val)}
                        canEdit={canEditText}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CAPABILITIES SECTION */}
        {tweaks.visibleSections.capabilities && (
          <section id="capabilities" className={sectionPadY} style={dividerBorderStyle}>
            <div className="mx-auto px-6" style={containerStyle}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <p
                    className="vespera-mono text-xs uppercase tracking-wider mb-2"
                    style={{color: 'var(--twk-accent)'}}
                  >
                    <EditableText
                      value={copy.capabilitiesEyebrow}
                      onChange={(val) => onUpdateCopy({capabilitiesEyebrow: val})}
                      canEdit={canEditText}
                    />
                  </p>
                  <h2
                    className="vespera-display"
                    style={{
                      fontSize: `calc(clamp(1.65rem, 2.6vw, 2.35rem) * ${tweaks.sectionScale})`,
                      lineHeight: 1.15,
                    }}
                  >
                    <EditableText
                      value={copy.capabilitiesTitle}
                      onChange={(val) => onUpdateCopy({capabilitiesTitle: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </h2>
                </div>
                <p
                  className="text-sm max-w-md"
                  style={{color: palette.textMuted}}
                >
                  <EditableText
                    value={copy.capabilitiesIntro}
                    onChange={(val) => onUpdateCopy({capabilitiesIntro: val})}
                    canEdit={canEditText}
                    multiline
                  />
                </p>
              </div>

              {tweaks.capabilitiesLayout === 'numbered-rows' ? (
                <div style={{borderTop: `1px solid ${palette.border}`}}>
                  {copy.capabilities.map((cap, idx) => (
                    <div
                      key={cap.id}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-7 items-start"
                      style={{borderBottom: `1px solid ${palette.border}`}}
                    >
                      <div className="lg:col-span-4">
                        <h3 className="vespera-display text-xl mb-1.5">
                          {formatIndex(idx)}
                          <EditableText
                            value={cap.title}
                            onChange={(val) => updateCapability(cap.id, 'title', val)}
                            canEdit={canEditText}
                          />
                        </h3>
                        <p className="text-xs vespera-mono" style={{color: palette.textMuted}}>
                          <EditableText
                            value={cap.domain}
                            onChange={(val) => updateCapability(cap.id, 'domain', val)}
                            canEdit={canEditText}
                          />
                        </p>
                      </div>
                      <div className="lg:col-span-5">
                        <p className="vespera-measure text-sm" style={{color: palette.textMuted}}>
                          <EditableText
                            value={cap.summary}
                            onChange={(val) => updateCapability(cap.id, 'summary', val)}
                            canEdit={canEditText}
                            multiline
                          />
                        </p>
                      </div>
                      <div className="lg:col-span-3 lg:text-right">
                        <div className="text-xs mb-1" style={{color: palette.textMuted}}>
                          <EditableText
                            value={cap.metricsLabel}
                            onChange={(val) => updateCapability(cap.id, 'metricsLabel', val)}
                            canEdit={canEditText}
                          />
                        </div>
                        <div
                          className="vespera-mono text-lg font-semibold"
                          style={{color: 'var(--twk-accent)'}}
                        >
                          <EditableText
                            value={cap.metricsValue}
                            onChange={(val) => updateCapability(cap.id, 'metricsValue', val)}
                            canEdit={canEditText}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className={`grid gap-6 ${
                    tweaks.capabilitiesLayout === 'grid-3'
                      ? 'grid-cols-1 md:grid-cols-3'
                      : tweaks.capabilitiesLayout === 'grid-2'
                        ? 'grid-cols-1 md:grid-cols-2'
                        : 'grid-cols-1 md:grid-cols-3'
                  }`}
                >
                  {copy.capabilities.map((cap, idx) => {
                    const spanClass =
                      tweaks.capabilitiesLayout === 'bento' && cap.featured
                        ? 'md:col-span-2'
                        : 'md:col-span-1';

                    return (
                      <article
                        key={cap.id}
                        className={`${spanClass} flex flex-col justify-between gap-6`}
                        style={{
                          ...cardStyle,
                          borderRadius: radiusPx,
                          padding: `${tweaks.cardPaddingPx}px`,
                        }}
                      >
                        <div>
                          <div
                            className="text-xs vespera-mono mb-3"
                            style={{color: palette.textMuted}}
                          >
                            <EditableText
                              value={cap.domain}
                              onChange={(val) => updateCapability(cap.id, 'domain', val)}
                              canEdit={canEditText}
                            />
                          </div>
                          <h3 className="vespera-display text-xl mb-3">
                            {formatIndex(idx)}
                            <EditableText
                              value={cap.title}
                              onChange={(val) => updateCapability(cap.id, 'title', val)}
                              canEdit={canEditText}
                            />
                          </h3>
                          <p
                            className="vespera-measure text-sm"
                            style={{color: palette.textMuted}}
                          >
                            <EditableText
                              value={cap.summary}
                              onChange={(val) => updateCapability(cap.id, 'summary', val)}
                              canEdit={canEditText}
                              multiline
                            />
                          </p>
                        </div>

                        <div
                          className="pt-4 flex items-baseline justify-between gap-4"
                          style={{borderTop: `1px solid ${palette.border}`}}
                        >
                          <span className="text-xs" style={{color: palette.textMuted}}>
                            <EditableText
                              value={cap.deliverable}
                              onChange={(val) => updateCapability(cap.id, 'deliverable', val)}
                              canEdit={canEditText}
                            />
                          </span>
                          <span
                            className="vespera-mono text-sm font-semibold whitespace-nowrap shrink-0"
                            style={{color: 'var(--twk-accent)'}}
                          >
                            <EditableText
                              value={cap.metricsValue}
                              onChange={(val) => updateCapability(cap.id, 'metricsValue', val)}
                              canEdit={canEditText}
                            />
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* INTERACTIVE CALIBRATION MODEL */}
        {tweaks.visibleSections.calibrationModel && (
          <section id="calibration" className={sectionPadY} style={dividerBorderStyle}>
            <div className="mx-auto px-6" style={containerStyle}>
              <CalibrationModel
                tweaks={tweaks}
                palette={palette}
                cardStyle={cardStyle}
                radiusPx={radiusPx}
                copy={copy}
                canEditText={canEditText}
                onUpdateCopy={onUpdateCopy}
              />
            </div>
          </section>
        )}

        {/* CASE STUDIES / EMPIRICAL PROOF */}
        {tweaks.visibleSections.caseStudies && (
          <section id="case-studies" className={sectionPadY} style={dividerBorderStyle}>
            <div className="mx-auto px-6" style={containerStyle}>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <p
                    className="vespera-mono text-xs uppercase tracking-wider mb-2"
                    style={{color: 'var(--twk-accent)'}}
                  >
                    <EditableText
                      value={copy.caseStudiesEyebrow}
                      onChange={(val) => onUpdateCopy({caseStudiesEyebrow: val})}
                      canEdit={canEditText}
                    />
                  </p>
                  <h2
                    className="vespera-display"
                    style={{
                      fontSize: `calc(clamp(1.65rem, 2.6vw, 2.35rem) * ${tweaks.sectionScale})`,
                      lineHeight: 1.15,
                    }}
                  >
                    <EditableText
                      value={copy.caseStudiesTitle}
                      onChange={(val) => onUpdateCopy({caseStudiesTitle: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </h2>
                </div>

                {/* Functional domain filter buttons */}
                <div
                  className="inline-flex items-center gap-1 p-1 self-start"
                  style={{
                    backgroundColor: palette.surface,
                    border: `1px solid ${palette.border}`,
                    borderRadius: radiusPx,
                  }}
                >
                  {(['All', 'Cardiorespiratory', 'Environmental', 'Metabolic'] as const).map(
                    (domain) => {
                      const active = domainFilter === domain;
                      return (
                        <button
                          key={domain}
                          type="button"
                          onClick={() => setDomainFilter(domain)}
                          className="px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          style={{
                            borderRadius: `calc(${radiusPx} * 0.65)`,
                            backgroundColor: active ? 'var(--twk-accent)' : 'transparent',
                            color: active ? accentContrastText : palette.textMuted,
                          }}
                        >
                          {domain}
                        </button>
                      );
                    },
                  )}
                </div>
              </div>

              {tweaks.caseStudiesLayout === 'table' ? (
                <div
                  className="overflow-x-auto"
                  style={{
                    ...cardStyle,
                    borderRadius: radiusPx,
                  }}
                >
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr style={{borderBottom: `1px solid ${palette.border}`}}>
                        <th className="p-4 text-xs font-medium" style={{color: palette.textMuted}}>
                          Engagement
                        </th>
                        <th className="p-4 text-xs font-medium" style={{color: palette.textMuted}}>
                          Domain
                        </th>
                        <th className="p-4 text-xs font-medium" style={{color: palette.textMuted}}>
                          Scope
                        </th>
                        <th className="p-4 text-xs font-medium text-right" style={{color: palette.textMuted}}>
                          Outcome
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStudies.map((study) => (
                        <tr
                          key={study.id}
                          style={{borderBottom: `1px solid ${palette.border}`}}
                        >
                          <td className="p-4 align-top">
                            <div className="font-semibold text-sm">
                              <EditableText
                                value={study.title}
                                onChange={(val) => updateCaseStudy(study.id, 'title', val)}
                                canEdit={canEditText}
                              />
                            </div>
                            <div className="text-xs mt-1" style={{color: palette.textMuted}}>
                              <EditableText
                                value={study.clientType}
                                onChange={(val) => updateCaseStudy(study.id, 'clientType', val)}
                                canEdit={canEditText}
                              />
                            </div>
                          </td>
                          <td className="p-4 align-top text-xs vespera-mono">{study.domain}</td>
                          <td className="p-4 align-top text-xs vespera-mono" style={{color: palette.textMuted}}>
                            <EditableText
                              value={study.timeframe}
                              onChange={(val) => updateCaseStudy(study.id, 'timeframe', val)}
                              canEdit={canEditText}
                            />
                          </td>
                          <td className="p-4 align-top text-right">
                            <div
                              className="vespera-mono text-base font-semibold"
                              style={{color: 'var(--twk-accent)'}}
                            >
                              <EditableText
                                value={study.headlineMetric}
                                onChange={(val) => updateCaseStudy(study.id, 'headlineMetric', val)}
                                canEdit={canEditText}
                              />
                            </div>
                            <div className="text-xs" style={{color: palette.textMuted}}>
                              <EditableText
                                value={study.headlineUnit}
                                onChange={(val) => updateCaseStudy(study.id, 'headlineUnit', val)}
                                canEdit={canEditText}
                              />
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div
                  className={`grid gap-8 ${
                    tweaks.caseStudiesLayout === 'grid-2'
                      ? 'grid-cols-1 md:grid-cols-2'
                      : 'grid-cols-1'
                  }`}
                >
                  {filteredStudies.map((study, idx) => {
                    const isExpanded = expandedStudyId === study.id;
                    const isAlternatingReverse =
                      tweaks.caseStudiesLayout === 'alternating' && idx % 2 === 1;
                    const isHorizontal =
                      tweaks.caseStudiesLayout === 'featured-split' ||
                      tweaks.caseStudiesLayout === 'alternating';

                    return (
                      <article
                        key={study.id}
                        className={`overflow-hidden ${
                          isHorizontal && study.imageUrl
                            ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch'
                            : 'flex flex-col'
                        }`}
                        style={{
                          ...cardStyle,
                          borderRadius: radiusPx,
                        }}
                      >
                        {study.imageUrl && (
                          <div
                            className={`${
                              isHorizontal
                                ? `lg:col-span-5 ${isAlternatingReverse ? 'lg:order-2' : ''}`
                                : ''
                            }`}
                          >
                            <ResilientImage
                              src={study.imageUrl}
                              alt={study.imageAlt ?? study.title}
                              treatment={tweaks.imageTreatment}
                              className={`w-full object-cover ${
                                isHorizontal ? 'h-64 lg:h-full' : 'aspect-[4/3]'
                              }`}
                            />
                          </div>
                        )}

                        <div
                          className={`${
                            isHorizontal && study.imageUrl ? 'lg:col-span-7' : ''
                          } flex flex-col justify-between gap-6`}
                          style={{padding: `${tweaks.cardPaddingPx}px`}}
                        >
                          <div>
                            <div
                              className="flex flex-wrap items-center gap-2 text-xs vespera-mono mb-3"
                              style={{color: palette.textMuted}}
                            >
                              <span>{study.domain}</span>
                              <span aria-hidden="true">·</span>
                              <EditableText
                                value={study.clientType}
                                onChange={(val) => updateCaseStudy(study.id, 'clientType', val)}
                                canEdit={canEditText}
                              />
                              <span aria-hidden="true">·</span>
                              <EditableText
                                value={study.timeframe}
                                onChange={(val) => updateCaseStudy(study.id, 'timeframe', val)}
                                canEdit={canEditText}
                              />
                            </div>

                            <h3 className="vespera-display text-2xl mb-3">
                              <EditableText
                                value={study.title}
                                onChange={(val) => updateCaseStudy(study.id, 'title', val)}
                                canEdit={canEditText}
                              />
                            </h3>
                            <p
                              className="vespera-measure text-sm mb-5"
                              style={{color: palette.textMuted}}
                            >
                              <EditableText
                                value={study.summary}
                                onChange={(val) => updateCaseStudy(study.id, 'summary', val)}
                                canEdit={canEditText}
                                multiline
                              />
                            </p>

                            <div
                              className="flex flex-wrap items-baseline gap-3 py-3"
                              style={{
                                borderTop: `1px solid ${palette.border}`,
                                borderBottom: `1px solid ${palette.border}`,
                              }}
                            >
                              <span
                                className="vespera-mono text-2xl font-bold"
                                style={{color: 'var(--twk-accent)'}}
                              >
                                <EditableText
                                  value={study.headlineMetric}
                                  onChange={(val) => updateCaseStudy(study.id, 'headlineMetric', val)}
                                  canEdit={canEditText}
                                />
                              </span>
                              <span className="text-xs font-medium">
                                <EditableText
                                  value={study.headlineUnit}
                                  onChange={(val) => updateCaseStudy(study.id, 'headlineUnit', val)}
                                  canEdit={canEditText}
                                />
                              </span>
                              <span
                                className="text-xs vespera-mono ml-auto"
                                style={{color: palette.textMuted}}
                              >
                                <EditableText
                                  value={study.baselineComparison}
                                  onChange={(val) =>
                                    updateCaseStudy(study.id, 'baselineComparison', val)
                                  }
                                  canEdit={canEditText}
                                />
                              </span>
                            </div>

                            {isExpanded && (
                              <ul className="mt-4 space-y-2 text-sm" style={{color: palette.textMuted}}>
                                {study.methodology.map((step, stepIdx) => (
                                  <li key={stepIdx} className="flex items-start gap-2.5">
                                    <span
                                      className="vespera-mono text-xs mt-0.5 shrink-0"
                                      style={{color: 'var(--twk-accent)'}}
                                    >
                                      {String(stepIdx + 1).padStart(2, '0')}
                                    </span>
                                    <EditableText
                                      value={step}
                                      onChange={(val) =>
                                        updateCaseStudyMethodology(study.id, stepIdx, val)
                                      }
                                      canEdit={canEditText}
                                      multiline
                                    />
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>

                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedStudyId(isExpanded ? null : study.id)
                              }
                              className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                              style={{color: 'var(--twk-accent)'}}
                            >
                              <span>
                                {isExpanded ? 'Hide Methodology Notes' : 'Inspect Methodology Notes'}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        )}

        {/* ADVISORY ENGAGEMENT MODELS & PRINCIPAL BIO */}
        {tweaks.visibleSections.advisoryAndPrincipal && (
          <section id="advisory" className={sectionPadY} style={dividerBorderStyle}>
            <div className="mx-auto px-6 space-y-16" style={containerStyle}>
              {/* Engagement Models */}
              <div>
                <div className="mb-8">
                  <p
                    className="vespera-mono text-xs uppercase tracking-wider mb-2"
                    style={{color: 'var(--twk-accent)'}}
                  >
                    <EditableText
                      value={copy.advisoryEyebrow}
                      onChange={(val) => onUpdateCopy({advisoryEyebrow: val})}
                      canEdit={canEditText}
                    />
                  </p>
                  <h2
                    className="vespera-display"
                    style={{
                      fontSize: `calc(clamp(1.65rem, 2.6vw, 2.35rem) * ${tweaks.sectionScale})`,
                      lineHeight: 1.15,
                    }}
                  >
                    <EditableText
                      value={copy.advisoryTitle}
                      onChange={(val) => onUpdateCopy({advisoryTitle: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {copy.engagementTiers.map((tier, idx) => (
                    <div
                      key={tier.id}
                      className="flex flex-col justify-between gap-6"
                      style={{
                        ...cardStyle,
                        borderRadius: radiusPx,
                        padding: `${tweaks.cardPaddingPx}px`,
                      }}
                    >
                      <div>
                        <div
                          className="text-xs vespera-mono mb-2"
                          style={{color: palette.textMuted}}
                        >
                          <EditableText
                            value={tier.duration}
                            onChange={(val) => updateEngagementTier(tier.id, 'duration', val)}
                            canEdit={canEditText}
                          />
                          {' · '}
                          <EditableText
                            value={tier.cadence}
                            onChange={(val) => updateEngagementTier(tier.id, 'cadence', val)}
                            canEdit={canEditText}
                          />
                        </div>
                        <h3 className="vespera-display text-xl mb-3">
                          {formatIndex(idx)}
                          <EditableText
                            value={tier.name}
                            onChange={(val) => updateEngagementTier(tier.id, 'name', val)}
                            canEdit={canEditText}
                          />
                        </h3>
                        <p className="text-sm mb-5" style={{color: palette.textMuted}}>
                          <EditableText
                            value={tier.scope}
                            onChange={(val) => updateEngagementTier(tier.id, 'scope', val)}
                            canEdit={canEditText}
                            multiline
                          />
                        </p>
                        <ul className="space-y-2 text-xs" style={{color: palette.textMuted}}>
                          {tier.deliverables.map((deliv, delivIdx) => (
                            <li key={delivIdx} className="flex items-start gap-2">
                              <span style={{color: 'var(--twk-accent)'}} aria-hidden="true">
                                —
                              </span>
                              <EditableText
                                value={deliv}
                                onChange={(val) => updateTierDeliverable(tier.id, delivIdx, val)}
                                canEdit={canEditText}
                              />
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRequestWithTier(tier.name)}
                        className="w-full py-2.5 px-4 text-xs font-semibold transition-colors cursor-pointer"
                        style={secondaryButtonStyle}
                      >
                        Scope {tier.name}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Principal Physiologist Bio */}
              <div
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
                style={{
                  ...cardStyle,
                  borderRadius: radiusPx,
                  overflow: 'hidden',
                }}
              >
                <div className="lg:col-span-4">
                  <ResilientImage
                    src={PRINCIPAL_PROFILE.imageUrl}
                    alt={PRINCIPAL_PROFILE.imageAlt}
                    treatment={tweaks.imageTreatment}
                    className="w-full h-80 lg:h-full object-cover object-top"
                  />
                </div>
                <div
                  className="lg:col-span-8 flex flex-col justify-between gap-6"
                  style={{padding: `${tweaks.cardPaddingPx}px`}}
                >
                  <div>
                    <div
                      className="text-xs vespera-mono mb-2"
                      style={{color: palette.textMuted}}
                    >
                      <EditableText
                        value={copy.principal.credentials}
                        onChange={(val) =>
                          onUpdateCopy({principal: {...copy.principal, credentials: val}})
                        }
                        canEdit={canEditText}
                      />
                    </div>
                    <h3 className="vespera-display text-2xl mb-1">
                      <EditableText
                        value={copy.principal.name}
                        onChange={(val) =>
                          onUpdateCopy({principal: {...copy.principal, name: val}})
                        }
                        canEdit={canEditText}
                      />
                    </h3>
                    <p
                      className="text-sm font-medium mb-5"
                      style={{color: 'var(--twk-accent)'}}
                    >
                      <EditableText
                        value={copy.principal.role}
                        onChange={(val) =>
                          onUpdateCopy({principal: {...copy.principal, role: val}})
                        }
                        canEdit={canEditText}
                      />
                    </p>
                    <p
                      className={`vespera-measure text-sm mb-6 ${leadParagraphClass}`}
                      style={{color: palette.textMuted}}
                    >
                      <EditableText
                        value={copy.principal.bio}
                        onChange={(val) =>
                          onUpdateCopy({principal: {...copy.principal, bio: val}})
                        }
                        canEdit={canEditText}
                        multiline
                      />
                    </p>
                  </div>

                  <blockquote
                    className="pt-5 text-sm italic"
                    style={{
                      borderTop: `1px solid ${palette.border}`,
                      color: palette.text,
                    }}
                  >
                    “
                    <EditableText
                      value={copy.principal.quote}
                      onChange={(val) =>
                        onUpdateCopy({principal: {...copy.principal, quote: val}})
                      }
                      canEdit={canEditText}
                      multiline
                    />
                    ”
                  </blockquote>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CONSULTATION INTAKE FORM */}
        {tweaks.visibleSections.intakeForm && (
          <section id="contact" className={sectionPadY} style={dividerBorderStyle}>
            <div className="mx-auto px-6" style={containerStyle}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                <div className="lg:col-span-5">
                  <p
                    className="vespera-mono text-xs uppercase tracking-wider mb-2"
                    style={{color: 'var(--twk-accent)'}}
                  >
                    <EditableText
                      value={copy.contactEyebrow}
                      onChange={(val) => onUpdateCopy({contactEyebrow: val})}
                      canEdit={canEditText}
                    />
                  </p>
                  <h2
                    className="vespera-display mb-4"
                    style={{
                      fontSize: `calc(clamp(1.65rem, 2.6vw, 2.35rem) * ${tweaks.sectionScale})`,
                      lineHeight: 1.15,
                    }}
                  >
                    <EditableText
                      value={copy.contactTitle}
                      onChange={(val) => onUpdateCopy({contactTitle: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </h2>
                  <p
                    className="vespera-measure text-sm mb-6"
                    style={{color: palette.textMuted}}
                  >
                    <EditableText
                      value={copy.contactIntro}
                      onChange={(val) => onUpdateCopy({contactIntro: val})}
                      canEdit={canEditText}
                      multiline
                    />
                  </p>
                  <div
                    className="space-y-2 text-xs vespera-mono"
                    style={{color: palette.textMuted}}
                  >
                    <div>
                      <EditableText
                        value={copy.contactEmail}
                        onChange={(val) => onUpdateCopy({contactEmail: val})}
                        canEdit={canEditText}
                      />
                    </div>
                    <div>
                      <EditableText
                        value={copy.contactLocations}
                        onChange={(val) => onUpdateCopy({contactLocations: val})}
                        canEdit={canEditText}
                      />
                    </div>
                  </div>
                </div>

                <div
                  className="lg:col-span-7"
                  style={{
                    ...cardStyle,
                    borderRadius: radiusPx,
                    padding: `${tweaks.cardPaddingPx}px`,
                  }}
                >
                  {submittedBrief ? (
                    <div className="space-y-4">
                      <div
                        className="inline-flex items-center gap-2 text-sm font-semibold"
                        style={{color: 'var(--twk-accent)'}}
                      >
                        <CheckCircle2 className="w-5 h-5" />
                        <span>Technical briefing received</span>
                      </div>
                      <p className="text-sm" style={{color: palette.textMuted}}>
                        Thank you, {submittedBrief.name}. Your inquiry for{' '}
                        <strong style={{color: palette.text}}>{submittedBrief.organization}</strong>{' '}
                        ({submittedBrief.domain} · {selectedTier}) has been logged for principal review.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedBrief(null);
                          setFormState({
                            name: '',
                            email: '',
                            organization: '',
                            domain: 'Cardiorespiratory & Wearables',
                            brief: '',
                          });
                        }}
                        className="px-4 py-2 text-xs font-semibold cursor-pointer"
                        style={secondaryButtonStyle}
                      >
                        Submit Another Brief
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="intake-name" className="block text-xs font-medium mb-1.5">
                            Full Name
                          </label>
                          <input
                            id="intake-name"
                            type="text"
                            value={formState.name}
                            onChange={(e) => setFormState({...formState, name: e.target.value})}
                            placeholder="Dr. Marcus Chen"
                            className="w-full px-3 py-2 text-sm bg-transparent focus:outline-none"
                            style={{
                              border: `1px solid ${palette.borderStrong}`,
                              borderRadius: `calc(${radiusPx} * 0.75)`,
                              color: palette.text,
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="intake-email" className="block text-xs font-medium mb-1.5">
                            Work Email
                          </label>
                          <input
                            id="intake-email"
                            type="email"
                            value={formState.email}
                            onChange={(e) => setFormState({...formState, email: e.target.value})}
                            placeholder="m.chen@biometriclabs.io"
                            className="w-full px-3 py-2 text-sm bg-transparent focus:outline-none"
                            style={{
                              border: `1px solid ${palette.borderStrong}`,
                              borderRadius: `calc(${radiusPx} * 0.75)`,
                              color: palette.text,
                            }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="intake-org" className="block text-xs font-medium mb-1.5">
                            Organization
                          </label>
                          <input
                            id="intake-org"
                            type="text"
                            value={formState.organization}
                            onChange={(e) =>
                              setFormState({...formState, organization: e.target.value})
                            }
                            placeholder="Aether Biosensors Inc."
                            className="w-full px-3 py-2 text-sm bg-transparent focus:outline-none"
                            style={{
                              border: `1px solid ${palette.borderStrong}`,
                              borderRadius: `calc(${radiusPx} * 0.75)`,
                              color: palette.text,
                            }}
                          />
                        </div>
                        <div>
                          <label htmlFor="intake-domain" className="block text-xs font-medium mb-1.5">
                            Primary Physiology Domain
                          </label>
                          <select
                            id="intake-domain"
                            value={formState.domain}
                            onChange={(e) => setFormState({...formState, domain: e.target.value})}
                            className="w-full px-3 py-2 text-sm focus:outline-none cursor-pointer"
                            style={{
                              backgroundColor: palette.bg,
                              border: `1px solid ${palette.borderStrong}`,
                              borderRadius: `calc(${radiusPx} * 0.75)`,
                              color: palette.text,
                            }}
                          >
                            <option value="Cardiorespiratory & Wearables">
                              Cardiorespiratory & Wearables
                            </option>
                            <option value="Environmental & Thermal Stress">
                              Environmental & Thermal Stress
                            </option>
                            <option value="Autonomic & HRV Architecture">
                              Autonomic & HRV Architecture
                            </option>
                            <option value="Metabolic & Glycemic Trials">
                              Metabolic & Glycemic Trials
                            </option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="intake-brief" className="block text-xs font-medium mb-1.5">
                          Project Scope & Engagement Model ({selectedTier})
                        </label>
                        <textarea
                          id="intake-brief"
                          rows={4}
                          value={formState.brief}
                          onChange={(e) => setFormState({...formState, brief: e.target.value})}
                          placeholder="Outline your target physiological metrics, hardware/therapeutic stage, and study timeline..."
                          className="w-full px-3 py-2 text-sm bg-transparent focus:outline-none"
                          style={{
                            border: `1px solid ${palette.borderStrong}`,
                            borderRadius: `calc(${radiusPx} * 0.75)`,
                            color: palette.text,
                          }}
                        />
                      </div>

                      {formError && (
                        <div
                          role="alert"
                          className="flex items-center gap-2 text-xs font-medium text-rose-500"
                        >
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{formError}</span>
                        </div>
                      )}

                      <div className="flex items-center justify-between gap-4 pt-2">
                        <span className="text-xs" style={{color: palette.textMuted}}>
                          <EditableText
                            value={copy.contactNdaNote}
                            onChange={(val) => onUpdateCopy({contactNdaNote: val})}
                            canEdit={canEditText}
                          />
                        </span>
                        <button
                          type="submit"
                          className="px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                          style={primaryButtonStyle}
                        >
                          <EditableText
                            value={copy.contactSubmitLabel}
                            onChange={(val) => onUpdateCopy({contactSubmitLabel: val})}
                            canEdit={canEditText}
                          />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* QUIET FOOTER */}
      <footer
        className="py-10"
        style={{borderTop: `1px solid ${palette.border}`}}
      >
        <div
          className="mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs"
          style={{...containerStyle, color: palette.textMuted}}
        >
          <div className="flex items-center gap-3">
            <span className="vespera-display font-semibold" style={{color: palette.text}}>
              <EditableText
                value={copy.brandName}
                onChange={(val) => onUpdateCopy({brandName: val})}
                canEdit={canEditText}
              />
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <EditableText
                value={copy.footerTagline}
                onChange={(val) => onUpdateCopy({footerTagline: val})}
                canEdit={canEditText}
              />
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#capabilities" className={linkClass}>
              Capabilities
            </a>
            <a href="#case-studies" className={linkClass}>
              Case Studies
            </a>
            <a href="#contact" className={linkClass}>
              Contact
            </a>
            <button
              type="button"
              onClick={onOpenTweaks}
              className="inline-flex items-center gap-1.5 font-medium cursor-pointer"
              style={{color: 'var(--twk-accent)'}}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize Design Tweaks</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
