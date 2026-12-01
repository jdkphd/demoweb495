import React, {useMemo, useState} from 'react';
import {DesignTweaks} from '../types/tweaks';
import {SiteCopy} from '../types/siteCopy';
import {ThemePalette} from '../data/presets';
import {EditableText} from './EditableText';

interface CalibrationModelProps {
  tweaks: DesignTweaks;
  palette: ThemePalette;
  cardStyle: React.CSSProperties;
  radiusPx: string;
  copy: SiteCopy;
  canEditText: boolean;
  onUpdateCopy: (partial: Partial<SiteCopy>) => void;
}

interface CurvePoint {
  intensityPct: number;
  theoreticalVo2: number;
  empiricalVo2: number;
  vagalRmssd: number;
}

export const CalibrationModel: React.FC<CalibrationModelProps> = ({
  tweaks,
  palette,
  cardStyle,
  radiusPx,
  copy,
  canEditText,
  onUpdateCopy,
}) => {
  const [ambientTempC, setAmbientTempC] = useState<number>(22);
  const [acclimationDays, setAcclimationDays] = useState<number>(7);
  const [hoverIdx, setHoverIdx] = useState<number | null>(5);

  const points: CurvePoint[] = useMemo(() => {
    const heatPenalty = Math.max(0, ambientTempC - 21) * 0.42;
    const acclimationRecovery = Math.min(1, acclimationDays / 14) * 0.55;
    const netThermalDrift = heatPenalty * (1 - acclimationRecovery);

    const steps = [30, 40, 50, 60, 70, 75, 80, 85, 90, 95, 100];
    return steps.map((intensityPct) => {
      const normalized = (intensityPct - 30) / 70;
      // Cardiorespiratory VO2 kinetics (mL/kg/min equivalent scaled)
      const theoreticalVo2 = Number((18 + normalized * 42).toFixed(1));
      const empiricalVo2 = Number(
        (theoreticalVo2 + Math.sin(normalized * Math.PI) * netThermalDrift * 1.15 - netThermalDrift * 0.3).toFixed(1),
      );
      // Parasympathetic RMSSD decay curve (ms)
      const vagalRmssd = Number(
        Math.max(8, 68 * Math.exp(-2.35 * normalized) - netThermalDrift * 1.35).toFixed(1),
      );
      return {intensityPct, theoreticalVo2, empiricalVo2, vagalRmssd};
    });
  }, [ambientTempC, acclimationDays]);

  const activePoint = hoverIdx !== null ? points[hoverIdx] : points[5];
  const driftDelta = Number((activePoint.empiricalVo2 - activePoint.theoreticalVo2).toFixed(1));

  // SVG chart dimensions
  const width = 680;
  const height = 280;
  const pad = {top: 22, right: 24, bottom: 38, left: 48};
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xFor = (idx: number) => pad.left + (idx / (points.length - 1)) * plotW;
  const yForVo2 = (val: number) => pad.top + plotH - ((val - 10) / 60) * plotH;

  const theoreticalPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yForVo2(p.theoreticalVo2).toFixed(1)}`)
    .join(' ');
  const empiricalPath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(i).toFixed(1)} ${yForVo2(p.empiricalVo2).toFixed(1)}`)
    .join(' ');

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      style={{
        ...cardStyle,
        borderRadius: radiusPx,
        padding: `${tweaks.cardPaddingPx}px`,
      }}
    >
      {/* Left parameter controls */}
      <div className="lg:col-span-4 flex flex-col justify-between gap-6">
        <div>
          <p
            className="vespera-mono text-xs uppercase tracking-wider mb-2"
            style={{color: 'var(--twk-text-muted)'}}
          >
            <EditableText
              value={copy.calibrationEyebrow}
              onChange={(val) => onUpdateCopy({calibrationEyebrow: val})}
              canEdit={canEditText}
            />
          </p>
          <h3
            className="vespera-display leading-tight mb-3"
            style={{fontSize: `calc(1.35rem * ${tweaks.sectionScale})`}}
          >
            <EditableText
              value={copy.calibrationTitle}
              onChange={(val) => onUpdateCopy({calibrationTitle: val})}
              canEdit={canEditText}
            />
          </h3>
          <p className="text-sm" style={{color: 'var(--twk-text-muted)'}}>
            <EditableText
              value={copy.calibrationIntro}
              onChange={(val) => onUpdateCopy({calibrationIntro: val})}
              canEdit={canEditText}
              multiline
            />
          </p>
        </div>

        <div className="space-y-5">
          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="ambient-temp-slider" className="font-medium">
                Ambient Chamber Temp
              </label>
              <span className="vespera-mono font-semibold" style={{color: 'var(--twk-accent)'}}>
                {ambientTempC} °C
              </span>
            </div>
            <input
              id="ambient-temp-slider"
              type="range"
              min={18}
              max={38}
              step={1}
              value={ambientTempC}
              onChange={(e) => setAmbientTempC(Number(e.target.value))}
              className="w-full accent-[var(--twk-accent)] cursor-pointer"
            />
            <div
              className="flex justify-between text-[11px] vespera-mono mt-1"
              style={{color: 'var(--twk-text-muted)'}}
            >
              <span>18 °C Neutral</span>
              <span>38 °C Extreme</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-2">
              <label htmlFor="acclimation-slider" className="font-medium">
                Acclimation Protocol
              </label>
              <span className="vespera-mono font-semibold" style={{color: 'var(--twk-accent)'}}>
                {acclimationDays} Days
              </span>
            </div>
            <input
              id="acclimation-slider"
              type="range"
              min={0}
              max={14}
              step={1}
              value={acclimationDays}
              onChange={(e) => setAcclimationDays(Number(e.target.value))}
              className="w-full accent-[var(--twk-accent)] cursor-pointer"
            />
            <div
              className="flex justify-between text-[11px] vespera-mono mt-1"
              style={{color: 'var(--twk-text-muted)'}}
            >
              <span>0 d Naive</span>
              <span>14 d Adapted</span>
            </div>
          </div>
        </div>

        {/* Live numeric readout */}
        <div
          className="grid grid-cols-3 gap-3 pt-4"
          style={{borderTop: `1px solid ${palette.border}`}}
        >
          <div>
            <div className="text-[11px] vespera-mono uppercase" style={{color: 'var(--twk-text-muted)'}}>
              Workload
            </div>
            <div className="text-lg vespera-mono font-semibold mt-0.5">
              {activePoint.intensityPct}%
            </div>
          </div>
          <div>
            <div className="text-[11px] vespera-mono uppercase" style={{color: 'var(--twk-text-muted)'}}>
              Thermal Bias
            </div>
            <div
              className="text-lg vespera-mono font-semibold mt-0.5"
              style={{color: driftDelta > 2.2 ? 'var(--twk-accent)' : 'var(--twk-text)'}}
            >
              {driftDelta >= 0 ? `+${driftDelta.toFixed(1)}` : driftDelta.toFixed(1)}
            </div>
          </div>
          <div>
            <div className="text-[11px] vespera-mono uppercase" style={{color: 'var(--twk-text-muted)'}}>
              HRV RMSSD
            </div>
            <div className="text-lg vespera-mono font-semibold mt-0.5">
              {activePoint.vagalRmssd} <span className="text-xs font-normal">ms</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right dual-curve SVG chart */}
      <div className="lg:col-span-8 flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-5 text-xs">
            <span className="inline-flex items-center gap-2">
              <span
                className="inline-block w-5 h-0.5"
                style={{backgroundColor: 'var(--twk-accent)'}}
                aria-hidden="true"
              />
              <span>Theoretical VO₂ Model (mL/kg/min)</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                className="inline-block w-5 h-0 border-t-2 border-dashed"
                style={{borderColor: palette.textMuted}}
                aria-hidden="true"
              />
              <span>Empirical Trial With Thermal Drift</span>
            </span>
          </div>
          <span className="vespera-mono text-xs" style={{color: 'var(--twk-text-muted)'}}>
            Hover curve to inspect calibration point
          </span>
        </div>

        <div
          className="relative w-full overflow-hidden"
          style={{
            backgroundColor: palette.isDark ? 'rgba(255,255,255,0.02)' : 'rgba(15,23,42,0.02)',
            border: `1px solid ${palette.border}`,
            borderRadius: `calc(${radiusPx} * 0.75)`,
          }}
        >
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto block cursor-crosshair select-none"
            role="img"
            aria-label="Cardiorespiratory VO2 kinetics comparison chart"
          >
            {/* Horizontal grid lines */}
            {[20, 30, 40, 50, 60].map((tick) => {
              const y = yForVo2(tick);
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={width - pad.right}
                    y2={y}
                    stroke={palette.border}
                    strokeWidth={1}
                  />
                  <text
                    x={pad.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    fill={palette.textMuted}
                    fontSize="11"
                    className="vespera-mono"
                  >
                    {tick}
                  </text>
                </g>
              );
            })}

            {/* X axis labels */}
            {points.map((p, idx) =>
              idx % 2 === 0 ? (
                <text
                  key={p.intensityPct}
                  x={xFor(idx)}
                  y={height - 12}
                  textAnchor="middle"
                  fill={palette.textMuted}
                  fontSize="11"
                  className="vespera-mono"
                >
                  {p.intensityPct}%
                </text>
              ) : null,
            )}

            {/* Theoretical solid curve */}
            <path
              d={theoreticalPath}
              fill="none"
              stroke="var(--twk-accent)"
              strokeWidth={2.5}
              strokeLinecap="round"
            />

            {/* Empirical dashed curve */}
            <path
              d={empiricalPath}
              fill="none"
              stroke={palette.textMuted}
              strokeWidth={2}
              strokeDasharray="5 4"
            />

            {/* Active crosshair & points */}
            {activePoint && (
              <g>
                <line
                  x1={xFor(hoverIdx ?? 5)}
                  y1={pad.top}
                  x2={xFor(hoverIdx ?? 5)}
                  y2={height - pad.bottom}
                  stroke={palette.borderStrong}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                />
                <circle
                  cx={xFor(hoverIdx ?? 5)}
                  cy={yForVo2(activePoint.theoreticalVo2)}
                  r={5}
                  fill="var(--twk-accent)"
                  stroke={palette.bg}
                  strokeWidth={2}
                />
                <circle
                  cx={xFor(hoverIdx ?? 5)}
                  cy={yForVo2(activePoint.empiricalVo2)}
                  r={4.5}
                  fill={palette.textMuted}
                  stroke={palette.bg}
                  strokeWidth={2}
                />
              </g>
            )}

            {/* Invisible interactive hover columns */}
            {points.map((p, idx) => {
              const colW = plotW / points.length;
              return (
                <rect
                  key={p.intensityPct}
                  x={xFor(idx) - colW / 2}
                  y={pad.top}
                  width={colW}
                  height={plotH}
                  fill="transparent"
                  onMouseEnter={() => setHoverIdx(idx)}
                  onFocus={() => setHoverIdx(idx)}
                  tabIndex={0}
                  aria-label={`Intensity ${p.intensityPct}%: theoretical ${p.theoreticalVo2}, empirical ${p.empiricalVo2}`}
                />
              );
            })}
          </svg>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-2 mt-3 text-xs vespera-mono"
          style={{color: 'var(--twk-text-muted)'}}
        >
          <span>
            Selected: {activePoint.intensityPct}% Intensity · Theoretical {activePoint.theoreticalVo2} vs Empirical{' '}
            {activePoint.empiricalVo2} mL/kg/min
          </span>
          <span>X-Axis: Ergometer Output (% Peak Power)</span>
        </div>
      </div>
    </div>
  );
};
