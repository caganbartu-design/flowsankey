import React from 'react';
import { TrendingDown } from 'lucide-react';
import { NormalizedJobData } from '../engine/jobGraph';
import { Translations } from '../i18n/translations';
import { JobMetrics, LanguageCode } from '../types/flowsankey';
import { formatPercent, safePercent } from '../utils/format';

interface JobKpiBarProps {
  metrics: JobMetrics;
  normalized: NormalizedJobData;
  language: LanguageCode;
  t: Translations;
}

interface StageTransition {
  id: string;
  label: string;
  from: number;
  to: number;
  conversionPct: number;
  dropPct: number;
}

export const JobKpiBar: React.FC<JobKpiBarProps> = ({
  normalized,
  language,
  t,
}) => {
  const candidates: Array<{ id: string; label: string; from: number; to: number }> = [
    {
      id: 'apps-interview',
      label: t.jobKpi.stageAppsToInterview,
      from: normalized.totalApps,
      to: normalized.firstInterviews,
    },
    {
      id: 'interview-tech',
      label: t.jobKpi.stageInterviewToTech,
      from: normalized.firstInterviews,
      to: normalized.technicalInterviews,
    },
    {
      id: 'tech-final',
      label: t.jobKpi.stageTechToFinal,
      from: normalized.technicalInterviews,
      to: normalized.finalRounds,
    },
    {
      id: 'final-offer',
      label: t.jobKpi.stageFinalToOffer,
      from: normalized.finalRounds,
      to: normalized.offersTotal,
    },
  ];

  const stages: StageTransition[] = candidates
    .filter((stage) => stage.from > 0)
    .map((stage) => {
      const dropped = Math.max(0, stage.from - stage.to);
      return {
        ...stage,
        conversionPct: safePercent(stage.to, stage.from),
        dropPct: safePercent(dropped, stage.from),
      };
    });

  if (stages.length === 0) {
    return (
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-panel)] px-4 py-3 text-xs text-[var(--ink-secondary)]">
        {t.jobKpi.noDataSummary}
      </div>
    );
  }

  const bottleneck = stages.reduce((worst, current) =>
    current.dropPct > worst.dropPct ? current : worst
  );

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-panel)] px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {/* Highlighted Primary Bottleneck */}
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
            <TrendingDown className="h-3.5 w-3.5 shrink-0 text-[var(--flow-deficit)]" />
            <span>{t.jobKpi.bottleneckLabel}:</span>
          </span>
          <span className="font-medium text-[var(--ink-primary)]">{bottleneck.label}</span>
          <span
            className={`font-data rounded-md px-2 py-0.5 text-[11px] font-semibold ${
              bottleneck.dropPct > 0
                ? 'bg-rose-50 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                : 'bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
            }`}
          >
            {t.jobKpi.lostShare(formatPercent(bottleneck.dropPct, 1, language))}
          </span>
        </div>

        {/* Stage-to-Stage Conversion Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {stages.map((stage) => {
            const isBottleneck = stage.id === bottleneck.id && stage.dropPct > 0;
            return (
              <div
                key={stage.id}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] ${
                  isBottleneck
                    ? 'border-rose-300 bg-rose-50 text-rose-950 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-100'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-secondary)]'
                }`}
              >
                <span className="font-medium">{stage.label}</span>
                <span
                  className={`font-data font-semibold ${
                    isBottleneck ? 'text-rose-900 dark:text-rose-200' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {formatPercent(stage.conversionPct, 0, language)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
