import React from 'react';
import { AlertTriangle, Minus, Plus, Sparkles } from 'lucide-react';
import { JOB_PRESETS, cloneJobState } from '../data/presets';
import { sanitizeJobState } from '../engine/jobGraph';
import { localizeJobState } from '../i18n/presetLocalization';
import { Translations } from '../i18n/translations';
import { JobSearchState, LanguageCode } from '../types/flowsankey';
import { formatCount } from '../utils/format';
import { NumericInput } from './NumericInput';

interface JobEditorProps {
  state: JobSearchState;
  language: LanguageCode;
  onChange: (next: JobSearchState) => void;
  t: Translations;
}

type JobNumericField =
  | 'totalApps'
  | 'directRejections'
  | 'firstInterviews'
  | 'technicalInterviews'
  | 'rejectedAfterScreen'
  | 'finalRounds'
  | 'rejectedAfterTechnical'
  | 'offersAccepted'
  | 'offersDeclined'
  | 'rejectedAfterFinal';

interface StepperRowProps {
  label: string;
  value: number;
  stepMax?: number;
  dotStyle: React.CSSProperties;
  hint?: string;
  decreaseAriaLabel: string;
  increaseAriaLabel: string;
  onChange: (nextValue: number) => void;
}

const StepperRow: React.FC<StepperRowProps> = ({
  label,
  value,
  stepMax,
  dotStyle,
  hint,
  decreaseAriaLabel,
  increaseAriaLabel,
  onChange,
}) => {
  const safeCurrent = Math.max(0, Math.floor(Number.isFinite(value) ? value : 0));

  const handleDecrement = () => {
    onChange(Math.max(0, safeCurrent - 1));
  };

  const handleIncrement = () => {
    const next = safeCurrent + 1;
    onChange(stepMax !== undefined ? Math.min(Math.max(0, Math.floor(stepMax)), next) : next);
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 shrink-0 rounded-full" style={dotStyle} />
          <span className="truncate text-xs font-medium text-[var(--ink-primary)]">{label}</span>
        </div>
        {hint ? <p className="pl-4 text-[11px] text-[var(--ink-muted)]">{hint}</p> : null}
      </div>

      <div className="flex shrink-0 items-center overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-panel)]">
        <button
          type="button"
          onClick={handleDecrement}
          disabled={safeCurrent <= 0}
          aria-label={decreaseAriaLabel}
          className="inline-flex h-11 w-11 min-h-[36px] min-w-[36px] items-center justify-center border-r border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-30 sm:h-9 sm:w-9"
        >
          <Minus className="h-3.5 w-3.5" />
        </button>
        <NumericInput
          allowDecimal={false}
          aria-label={label}
          value={safeCurrent}
          onValueChange={onChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.currentTarget.blur();
            }
          }}
          className="font-data h-11 w-14 bg-transparent text-center text-xs font-semibold text-[var(--ink-primary)] outline-none focus:bg-[var(--surface-subtle)]/60 sm:h-9"
        />
        <button
          type="button"
          onClick={handleIncrement}
          disabled={stepMax !== undefined && safeCurrent >= stepMax}
          aria-label={increaseAriaLabel}
          className="inline-flex h-11 w-11 min-h-[36px] min-w-[36px] items-center justify-center border-l border-[var(--border-subtle)] text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-30 sm:h-9 sm:w-9"
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

interface OverflowBannerProps {
  message: string;
  actionLabel: string;
  onBalance: () => void;
}

const OverflowBanner: React.FC<OverflowBannerProps> = ({ message, actionLabel, onBalance }) => (
  <div
    role="status"
    className="flex items-center justify-between gap-2 rounded-lg border border-amber-300/80 bg-amber-50 px-2.5 py-2 text-[11px] text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-200"
  >
    <div className="flex min-w-0 items-center gap-1.5">
      <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-300" />
      <span className="leading-snug font-medium">{message}</span>
    </div>
    <button
      type="button"
      onClick={onBalance}
      className="press-scale shrink-0 rounded-md border border-amber-400/80 bg-amber-100 px-2 py-1 text-[11px] font-semibold text-amber-950 hover:bg-amber-200 dark:border-amber-600/70 dark:bg-amber-900/60 dark:text-amber-100 dark:hover:bg-amber-800/70"
    >
      {actionLabel}
    </button>
  </div>
);

export const JobEditor: React.FC<JobEditorProps> = ({ state, language, onChange, t }) => {
  const norm = sanitizeJobState(state);

  const updateField = (field: JobNumericField, nextValue: number) => {
    onChange({
      ...state,
      [field]: nextValue,
    });
  };

  const handleBalanceCounts = () => {
    const clean = sanitizeJobState(state);
    onChange({
      ...state,
      totalApps: clean.totalApps,
      directRejections: clean.directRejections,
      firstInterviews: clean.firstInterviews,
      technicalInterviews: clean.technicalInterviews,
      rejectedAfterScreen: clean.rejectedAfterScreen,
      finalRounds: clean.finalRounds,
      rejectedAfterTechnical: clean.rejectedAfterTechnical,
      offersAccepted: clean.offersAccepted,
      offersDeclined: clean.offersDeclined,
      rejectedAfterFinal: clean.rejectedAfterFinal,
    });
  };

  const stage1Overflow =
    state.directRejections + state.firstInterviews > norm.totalApps ||
    norm.directRejections !== state.directRejections ||
    norm.firstInterviews !== state.firstInterviews;

  const stage2Overflow =
    state.technicalInterviews + state.rejectedAfterScreen > norm.firstInterviews ||
    norm.technicalInterviews !== state.technicalInterviews ||
    norm.rejectedAfterScreen !== state.rejectedAfterScreen;

  const stage3Overflow =
    state.finalRounds + state.rejectedAfterTechnical > norm.technicalInterviews ||
    norm.finalRounds !== state.finalRounds ||
    norm.rejectedAfterTechnical !== state.rejectedAfterTechnical;

  const stage4Overflow =
    state.offersAccepted + state.offersDeclined + state.rejectedAfterFinal > norm.finalRounds ||
    norm.offersAccepted !== state.offersAccepted ||
    norm.offersDeclined !== state.offersDeclined ||
    norm.rejectedAfterFinal !== state.rejectedAfterFinal;

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-panel)] divide-y divide-[var(--border-subtle)]">
      {/* Top Inspector Header: Presets, Chart Title & Timeframe */}
      <section className="space-y-4 p-4">
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
            <span>{t.jobEditor.quickPresets}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {JOB_PRESETS.map((preset) => {
              const presetKey = preset.id as keyof Translations['jobEditor']['presets'];
              const presetLabel = t.jobEditor.presets[presetKey] ?? preset.label;
              const isActive =
                Boolean(state.titleKey) &&
                Boolean(preset.state.titleKey) &&
                state.titleKey === preset.state.titleKey;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChange(localizeJobState(cloneJobState(preset.state), language))}
                  className={`press-scale rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                    isActive
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {presetLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-3.5">
          <div>
            <label
              htmlFor="job-chart-title"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-secondary)]"
            >
              {t.jobEditor.chartTitle}
            </label>
            <input
              id="job-chart-title"
              type="text"
              value={state.title}
              onChange={(e) => onChange({ ...state, title: e.target.value, titleKey: undefined })}
              placeholder={t.jobEditor.chartTitlePlaceholder}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/60 px-2.5 py-1.5 text-sm font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none transition-colors focus:border-[var(--border-focus)] focus:bg-[var(--surface-panel)]"
            />
          </div>
          <div>
            <label
              htmlFor="job-timeframe"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-secondary)]"
            >
              {t.jobEditor.timeframe}
            </label>
            <input
              id="job-timeframe"
              type="text"
              value={state.timeframe}
              onChange={(e) =>
                onChange({ ...state, timeframe: e.target.value, timeframeKey: undefined })
              }
              placeholder={t.jobEditor.timeframePlaceholder}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/60 px-2.5 py-1.5 text-sm font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none transition-colors focus:border-[var(--border-focus)] focus:bg-[var(--surface-panel)]"
            />
          </div>
        </div>
      </section>

      {/* Stage 1: Applications -> Initial Outcomes */}
      <section className="space-y-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)]">
            {t.jobEditor.stage1Title}
          </h3>
          <span className="text-[11px] font-medium text-[var(--ink-muted)]">
            {t.jobEditor.topOfFunnel}
          </span>
        </div>

        <StepperRow
          label={t.jobEditor.totalAppsSent}
          value={state.totalApps}
          dotStyle={{ backgroundColor: 'var(--flow-pool)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.totalAppsSent)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.totalAppsSent)}
          onChange={(v) => updateField('totalApps', v)}
        />

        <div className="space-y-2 border-t border-[var(--border-subtle)] pt-2.5">
          <StepperRow
            label={t.jobEditor.directRejections}
            value={state.directRejections}
            stepMax={Math.max(0, norm.totalApps - state.firstInterviews)}
            dotStyle={{ backgroundColor: 'var(--flow-deficit)' }}
            decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.directRejections)}
            increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.directRejections)}
            onChange={(v) => updateField('directRejections', v)}
          />
          <StepperRow
            label={t.jobEditor.firstInterviews}
            value={state.firstInterviews}
            stepMax={Math.max(0, norm.totalApps - state.directRejections)}
            dotStyle={{ backgroundColor: 'var(--accent-interactive)' }}
            decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.firstInterviews)}
            increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.firstInterviews)}
            onChange={(v) => updateField('firstInterviews', v)}
          />
          {stage1Overflow ? (
            <OverflowBanner
              message={t.jobEditor.overflowWarning(norm.totalApps)}
              actionLabel={t.jobEditor.balanceCounts}
              onBalance={handleBalanceCounts}
            />
          ) : null}
          <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs">
            <span className="flex items-center gap-2 text-[var(--ink-secondary)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--flow-ghosted)' }}
              />
              {t.jobEditor.noResponseGhosted}
            </span>
            <span className="font-data font-semibold text-[var(--ink-primary)]">
              {formatCount(norm.noResponseGhosted, undefined, language)} {t.jobEditor.autoSuffix}
            </span>
          </div>
        </div>
      </section>

      {/* Stage 2: From First Interviews */}
      <section className="space-y-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)]">
            {t.jobEditor.stage2Title}
          </h3>
          <span className="font-data rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-primary)]">
            {t.jobEditor.poolLabel}: {formatCount(norm.firstInterviews, undefined, language)}
          </span>
        </div>

        <StepperRow
          label={t.jobEditor.technicalRounds}
          value={state.technicalInterviews}
          stepMax={Math.max(0, norm.firstInterviews - state.rejectedAfterScreen)}
          dotStyle={{ backgroundColor: 'var(--flow-income)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.technicalRounds)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.technicalRounds)}
          onChange={(v) => updateField('technicalInterviews', v)}
        />
        <StepperRow
          label={t.jobEditor.rejectedAfterScreen}
          value={state.rejectedAfterScreen}
          stepMax={Math.max(0, norm.firstInterviews - state.technicalInterviews)}
          dotStyle={{ backgroundColor: 'var(--flow-deficit)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.rejectedAfterScreen)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.rejectedAfterScreen)}
          onChange={(v) => updateField('rejectedAfterScreen', v)}
        />
        {stage2Overflow ? (
          <OverflowBanner
            message={t.jobEditor.overflowWarning(norm.firstInterviews)}
            actionLabel={t.jobEditor.balanceCounts}
            onBalance={handleBalanceCounts}
          />
        ) : null}
        <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs">
          <span className="flex items-center gap-2 text-[var(--ink-secondary)]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--flow-ghosted)' }}
            />
            {t.jobEditor.ghostedAfterScreen}
          </span>
          <span className="font-data font-semibold text-[var(--ink-primary)]">
            {formatCount(norm.ghostedAfterScreen, undefined, language)} {t.jobEditor.autoSuffix}
          </span>
        </div>
      </section>

      {/* Stage 3: From Technical Interviews */}
      <section className="space-y-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)]">
            {t.jobEditor.stage3Title}
          </h3>
          <span className="font-data rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-primary)]">
            {t.jobEditor.poolLabel}: {formatCount(norm.technicalInterviews, undefined, language)}
          </span>
        </div>

        <StepperRow
          label={t.jobEditor.finalRounds}
          value={state.finalRounds}
          stepMax={Math.max(0, norm.technicalInterviews - state.rejectedAfterTechnical)}
          dotStyle={{ backgroundColor: 'var(--flow-surplus)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.finalRounds)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.finalRounds)}
          onChange={(v) => updateField('finalRounds', v)}
        />
        <StepperRow
          label={t.jobEditor.rejectedAfterTechnical}
          value={state.rejectedAfterTechnical}
          stepMax={Math.max(0, norm.technicalInterviews - state.finalRounds)}
          dotStyle={{ backgroundColor: 'var(--flow-deficit)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.rejectedAfterTechnical)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.rejectedAfterTechnical)}
          onChange={(v) => updateField('rejectedAfterTechnical', v)}
        />
        {stage3Overflow ? (
          <OverflowBanner
            message={t.jobEditor.overflowWarning(norm.technicalInterviews)}
            actionLabel={t.jobEditor.balanceCounts}
            onBalance={handleBalanceCounts}
          />
        ) : null}
        <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs">
          <span className="flex items-center gap-2 text-[var(--ink-secondary)]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--flow-ghosted)' }}
            />
            {t.jobEditor.ghostedAfterTechnical}
          </span>
          <span className="font-data font-semibold text-[var(--ink-primary)]">
            {formatCount(norm.ghostedAfterTechnical, undefined, language)} {t.jobEditor.autoSuffix}
          </span>
        </div>
      </section>

      {/* Stage 4: From Final Rounds -> Offers */}
      <section className="space-y-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)]">
            {t.jobEditor.stage4Title}
          </h3>
          <span className="font-data rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--ink-primary)]">
            {t.jobEditor.poolLabel}: {formatCount(norm.finalRounds, undefined, language)}
          </span>
        </div>

        <StepperRow
          label={t.jobEditor.offersAccepted}
          value={state.offersAccepted}
          stepMax={Math.max(0, norm.finalRounds - state.offersDeclined - state.rejectedAfterFinal)}
          dotStyle={{ backgroundColor: 'var(--flow-savings)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.offersAccepted)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.offersAccepted)}
          onChange={(v) => updateField('offersAccepted', v)}
        />
        <StepperRow
          label={t.jobEditor.offersDeclined}
          value={state.offersDeclined}
          stepMax={Math.max(0, norm.finalRounds - state.offersAccepted - state.rejectedAfterFinal)}
          dotStyle={{ backgroundColor: 'var(--flow-needs)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.offersDeclined)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.offersDeclined)}
          onChange={(v) => updateField('offersDeclined', v)}
        />
        <StepperRow
          label={t.jobEditor.rejectedAfterFinal}
          value={state.rejectedAfterFinal}
          stepMax={Math.max(0, norm.finalRounds - state.offersAccepted - state.offersDeclined)}
          dotStyle={{ backgroundColor: 'var(--flow-deficit)' }}
          decreaseAriaLabel={t.jobEditor.decreaseLabel(t.jobEditor.rejectedAfterFinal)}
          increaseAriaLabel={t.jobEditor.increaseLabel(t.jobEditor.rejectedAfterFinal)}
          onChange={(v) => updateField('rejectedAfterFinal', v)}
        />
        {stage4Overflow ? (
          <OverflowBanner
            message={t.jobEditor.overflowWarning(norm.finalRounds)}
            actionLabel={t.jobEditor.balanceCounts}
            onBalance={handleBalanceCounts}
          />
        ) : null}
        {norm.pendingAfterFinal > 0 ? (
          <div className="flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2.5 py-1.5 text-xs">
            <span className="flex items-center gap-2 text-[var(--ink-secondary)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--flow-ghosted)' }}
              />
              {t.jobEditor.pendingAfterFinal}
            </span>
            <span className="font-data font-semibold text-[var(--ink-primary)]">
              {formatCount(norm.pendingAfterFinal, undefined, language)} {t.jobEditor.autoSuffix}
            </span>
          </div>
        ) : null}
      </section>
    </div>
  );
};
