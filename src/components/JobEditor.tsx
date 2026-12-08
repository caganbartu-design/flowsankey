import React from 'react';
import { Minus, Plus, Sparkles } from 'lucide-react';
import { JOB_PRESETS, cloneJobState } from '../data/presets';
import { sanitizeJobState } from '../engine/jobGraph';
import { localizeJobState } from '../i18n/presetLocalization';
import { Translations } from '../i18n/translations';
import { JobSearchState, LanguageCode } from '../types/flowsankey';
import { clampInt } from '../utils/format';

interface JobEditorProps {
  state: JobSearchState;
  language: LanguageCode;
  onChange: (next: JobSearchState) => void;
  t: Translations;
}

interface StepperRowProps {
  label: string;
  value: number;
  max?: number;
  dotColor: string;
  hint?: string;
  onChange: (nextValue: number) => void;
}

const StepperRow: React.FC<StepperRowProps> = ({
  label,
  value,
  max,
  dotColor,
  hint,
  onChange,
}) => {
  const handleInput = (raw: string) => {
    if (raw.trim() === '') {
      onChange(0);
      return;
    }
    onChange(clampInt(Number(raw), max));
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className={`h-2 w-2 shrink-0 rounded-full ${dotColor}`} />
          <span className="truncate text-xs font-medium text-slate-700 dark:text-slate-200">
            {label}
          </span>
        </div>
        {hint ? <p className="pl-4 text-[11px] text-slate-400">{hint}</p> : null}
      </div>

      <div className="flex shrink-0 items-center rounded-lg border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-950">
        <button
          type="button"
          onClick={() => onChange(clampInt(value - 1, max))}
          disabled={value <= 0}
          aria-label={`Decrease ${label}`}
          className="inline-flex h-7 w-7 items-center justify-center text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <Minus className="h-3 w-3" />
        </button>
        <input
          type="number"
          min={0}
          max={max}
          aria-label={label}
          value={value}
          onChange={(e) => handleInput(e.target.value)}
          className="w-14 bg-transparent py-1 text-center text-xs font-semibold tabular-nums text-slate-900 outline-none dark:text-white"
        />
        <button
          type="button"
          onClick={() => onChange(clampInt(value + 1, max))}
          disabled={max !== undefined && value >= max}
          aria-label={`Increase ${label}`}
          className="inline-flex h-7 w-7 items-center justify-center text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
};

export const JobEditor: React.FC<JobEditorProps> = ({ state, language, onChange, t }) => {
  const norm = sanitizeJobState(state);

  const patchAndSanitize = (patch: Partial<JobSearchState>) => {
    const merged: JobSearchState = { ...state, ...patch };
    const clean = sanitizeJobState(merged);
    onChange({
      ...merged,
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

  return (
    <div className="space-y-5">
      {/* 1-Click Presets */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
          <span>{t.jobEditor.quickPresets}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {JOB_PRESETS.map((preset) => {
            const presetKey = preset.id as keyof Translations['jobEditor']['presets'];
            const presetLabel = t.jobEditor.presets[presetKey] ?? preset.label;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChange(localizeJobState(cloneJobState(preset.state), language))}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-300"
              >
                {presetLabel}
              </button>
            );
          })}
        </div>
      </section>

      {/* Chart Title & Timeframe */}
      <section className="space-y-3 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div>
          <label
            htmlFor="job-chart-title"
            className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            {t.jobEditor.chartTitle}
          </label>
          <input
            id="job-chart-title"
            type="text"
            value={state.title}
            onChange={(e) => onChange({ ...state, title: e.target.value, titleKey: undefined })}
            placeholder={t.jobEditor.chartTitlePlaceholder}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
        <div>
          <label
            htmlFor="job-timeframe"
            className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            {t.jobEditor.timeframe}
          </label>
          <input
            id="job-timeframe"
            type="text"
            value={state.timeframe}
            onChange={(e) => onChange({ ...state, timeframe: e.target.value, timeframeKey: undefined })}
            placeholder={t.jobEditor.timeframePlaceholder}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>
      </section>

      {/* Stage 1: Applications -> Initial Outcomes */}
      <section className="space-y-3 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            {t.jobEditor.stage1Title}
          </h3>
          <span className="text-[11px] font-medium text-slate-400">{t.jobEditor.topOfFunnel}</span>
        </div>

        <StepperRow
          label={t.jobEditor.totalAppsSent}
          value={norm.totalApps}
          dotColor="bg-indigo-500"
          onChange={(v) => patchAndSanitize({ totalApps: v })}
        />

        <div className="space-y-2.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <StepperRow
            label={t.jobEditor.directRejections}
            value={norm.directRejections}
            max={Math.max(0, norm.totalApps - norm.firstInterviews)}
            dotColor="bg-rose-500"
            onChange={(v) => patchAndSanitize({ directRejections: v })}
          />
          <StepperRow
            label={t.jobEditor.firstInterviews}
            value={norm.firstInterviews}
            max={Math.max(0, norm.totalApps - norm.directRejections)}
            dotColor="bg-blue-500"
            onChange={(v) => patchAndSanitize({ firstInterviews: v })}
          />
          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5 text-xs dark:bg-slate-800/60">
            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              {t.jobEditor.noResponseGhosted}
            </span>
            <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">
              {norm.noResponseGhosted} {t.jobEditor.autoSuffix}
            </span>
          </div>
        </div>
      </section>

      {/* Stage 2: From First Interviews */}
      <section className="space-y-3 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            {t.jobEditor.stage2Title}
          </h3>
          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            {t.jobEditor.poolLabel}: {norm.firstInterviews}
          </span>
        </div>

        <StepperRow
          label={t.jobEditor.technicalRounds}
          value={norm.technicalInterviews}
          max={Math.max(0, norm.firstInterviews - norm.rejectedAfterScreen)}
          dotColor="bg-sky-500"
          onChange={(v) => patchAndSanitize({ technicalInterviews: v })}
        />
        <StepperRow
          label={t.jobEditor.rejectedAfterScreen}
          value={norm.rejectedAfterScreen}
          max={Math.max(0, norm.firstInterviews - norm.technicalInterviews)}
          dotColor="bg-rose-500"
          onChange={(v) => patchAndSanitize({ rejectedAfterScreen: v })}
        />
        <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5 text-xs dark:bg-slate-800/60">
          <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            {t.jobEditor.ghostedAfterScreen}
          </span>
          <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {norm.ghostedAfterScreen} {t.jobEditor.autoSuffix}
          </span>
        </div>
      </section>

      {/* Stage 3: From Technical Interviews */}
      <section className="space-y-3 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            {t.jobEditor.stage3Title}
          </h3>
          <span className="rounded-md bg-sky-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
            {t.jobEditor.poolLabel}: {norm.technicalInterviews}
          </span>
        </div>

        <StepperRow
          label={t.jobEditor.finalRounds}
          value={norm.finalRounds}
          max={Math.max(0, norm.technicalInterviews - norm.rejectedAfterTechnical)}
          dotColor="bg-teal-500"
          onChange={(v) => patchAndSanitize({ finalRounds: v })}
        />
        <StepperRow
          label={t.jobEditor.rejectedAfterTechnical}
          value={norm.rejectedAfterTechnical}
          max={Math.max(0, norm.technicalInterviews - norm.finalRounds)}
          dotColor="bg-rose-500"
          onChange={(v) => patchAndSanitize({ rejectedAfterTechnical: v })}
        />
        <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5 text-xs dark:bg-slate-800/60">
          <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-slate-400" />
            {t.jobEditor.ghostedAfterTechnical}
          </span>
          <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">
            {norm.ghostedAfterTechnical} {t.jobEditor.autoSuffix}
          </span>
        </div>
      </section>

      {/* Stage 4: From Final Rounds -> Offers */}
      <section className="space-y-3 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
            {t.jobEditor.stage4Title}
          </h3>
          <span className="rounded-md bg-teal-50 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
            {t.jobEditor.poolLabel}: {norm.finalRounds}
          </span>
        </div>

        <StepperRow
          label={t.jobEditor.offersAccepted}
          value={norm.offersAccepted}
          max={Math.max(0, norm.finalRounds - norm.offersDeclined - norm.rejectedAfterFinal)}
          dotColor="bg-emerald-500"
          onChange={(v) => patchAndSanitize({ offersAccepted: v })}
        />
        <StepperRow
          label={t.jobEditor.offersDeclined}
          value={norm.offersDeclined}
          max={Math.max(0, norm.finalRounds - norm.offersAccepted - norm.rejectedAfterFinal)}
          dotColor="bg-amber-500"
          onChange={(v) => patchAndSanitize({ offersDeclined: v })}
        />
        <StepperRow
          label={t.jobEditor.rejectedAfterFinal}
          value={norm.rejectedAfterFinal}
          max={Math.max(0, norm.finalRounds - norm.offersAccepted - norm.offersDeclined)}
          dotColor="bg-rose-500"
          onChange={(v) => patchAndSanitize({ rejectedAfterFinal: v })}
        />
        {norm.pendingAfterFinal > 0 ? (
          <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5 text-xs dark:bg-slate-800/60">
            <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <span className="h-2 w-2 rounded-full bg-slate-400" />
              {t.jobEditor.pendingAfterFinal}
            </span>
            <span className="font-semibold tabular-nums text-slate-700 dark:text-slate-200">
              {norm.pendingAfterFinal} {t.jobEditor.autoSuffix}
            </span>
          </div>
        ) : null}
      </section>
    </div>
  );
};
