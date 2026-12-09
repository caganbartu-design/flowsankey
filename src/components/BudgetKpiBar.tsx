import React from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { BudgetMetrics, CurrencyCode, LanguageCode } from '../types/flowsankey';
import { formatCurrency, formatPercent, safePercent } from '../utils/format';

interface BudgetKpiBarProps {
  metrics: BudgetMetrics;
  currency: CurrencyCode;
  privacyMode: boolean;
  language: LanguageCode;
  t: Translations;
}

export const BudgetKpiBar: React.FC<BudgetKpiBarProps> = ({
  metrics,
  currency,
  privacyMode,
  language,
  t,
}) => {
  const rawTotal = metrics.needsTotal + metrics.wantsTotal + metrics.savingsTotal;
  const needsRatio = rawTotal > 0 ? metrics.needsTotal / rawTotal : 0;
  const wantsRatio = rawTotal > 0 ? metrics.wantsTotal / rawTotal : 0;
  const savingsRatio = rawTotal > 0 ? metrics.savingsTotal / rawTotal : 0;

  const deficitDisplay = privacyMode
    ? formatPercent(
        safePercent(metrics.deficitAmount, metrics.totalIncome || metrics.totalAllocated),
        1,
        language
      )
    : formatCurrency(metrics.deficitAmount, currency, language);

  const surplusDisplay = privacyMode
    ? formatPercent(safePercent(metrics.unallocatedRemaining, metrics.totalIncome), 1, language)
    : formatCurrency(metrics.unallocatedRemaining, currency, language);

  return (
    <div className="space-y-2.5">
      {/* Inline Deficit Alert Strip */}
      {metrics.deficitAmount > 0 ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-950 dark:border-rose-900/80 dark:bg-rose-950/60 dark:text-rose-100"
        >
          <div className="flex min-w-0 items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400" />
            <span className="leading-snug">
              <strong className="font-semibold">{t.budgetKpi.deficitTitle}</strong>{' '}
              <span>{t.budgetKpi.deficitBodyDetail}</span>{' '}
              <span className="font-data font-semibold">{deficitDisplay}</span>
            </span>
          </div>
          <span className="rounded-md bg-rose-200/80 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-rose-950 dark:bg-rose-900/80 dark:text-rose-100">
            {t.budgetKpi.overBudgetBadge}
          </span>
        </div>
      ) : null}

      {/* Compact 50 / 30 / 20 Benchmark Strip */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-panel)] px-4 py-3">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold tracking-[-0.01em] text-[var(--ink-primary)]">
              {t.budgetKpi.ruleTitle}
            </span>
            {metrics.deficitAmount <= 0 && metrics.unallocatedRemaining > 0 ? (
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200">
                <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-700 dark:text-emerald-400" />
                <span>{t.budgetKpi.surplusReady}:</span>
                <span className="font-data font-semibold">{surplusDisplay}</span>
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[var(--ink-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--flow-needs)' }}
              />
              <span>{t.budgetKpi.needs}</span>
              <strong className="font-data font-semibold text-[var(--ink-primary)]">
                {formatPercent(metrics.needsPct, 0, language)}
              </strong>
              <span className="font-data text-[11px] text-[var(--ink-muted)]">(50%)</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--flow-wants)' }}
              />
              <span>{t.budgetKpi.wants}</span>
              <strong className="font-data font-semibold text-[var(--ink-primary)]">
                {formatPercent(metrics.wantsPct, 0, language)}
              </strong>
              <span className="font-data text-[11px] text-[var(--ink-muted)]">(30%)</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: 'var(--flow-savings)' }}
              />
              <span>{t.budgetKpi.savings}</span>
              <strong className="font-data font-semibold text-[var(--ink-primary)]">
                {formatPercent(metrics.savingsPct, 0, language)}
              </strong>
              <span className="font-data text-[11px] text-[var(--ink-muted)]">(20%)</span>
            </span>
          </div>
        </div>

        {/* GPU-only scaleX/translateX Progress Track with 50% & 80% Target Ticks */}
        <div className="relative pt-0.5 pb-4">
          <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-[var(--surface-subtle)]">
            <div
              className="benchmark-segment absolute inset-0 w-full"
              style={{
                backgroundColor: 'var(--flow-needs)',
                transform: `translateX(0%) scaleX(${needsRatio})`,
              }}
              title={`${t.budgetKpi.needs}: ${formatPercent(metrics.needsPct, 1, language)}`}
            />
            <div
              className="benchmark-segment absolute inset-0 w-full"
              style={{
                backgroundColor: 'var(--flow-wants)',
                transform: `translateX(${needsRatio * 100}%) scaleX(${wantsRatio})`,
              }}
              title={`${t.budgetKpi.wants}: ${formatPercent(metrics.wantsPct, 1, language)}`}
            />
            <div
              className="benchmark-segment absolute inset-0 w-full"
              style={{
                backgroundColor: 'var(--flow-savings)',
                transform: `translateX(${(needsRatio + wantsRatio) * 100}%) scaleX(${savingsRatio})`,
              }}
              title={`${t.budgetKpi.savings}: ${formatPercent(metrics.savingsPct, 1, language)}`}
            />

            {/* Target Benchmark Hairline Ticks at 50% and 80% */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-[var(--surface-panel)]/90"
              style={{ left: '50%' }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 w-px bg-[var(--surface-panel)]/90"
              style={{ left: '80%' }}
            />
          </div>

          {/* Target Tick Labels */}
          <span
            className="font-data pointer-events-none absolute bottom-0 -translate-x-1/2 text-[10px] font-medium text-[var(--ink-muted)]"
            style={{ left: '50%' }}
          >
            {t.budgetKpi.targetMarker50}
          </span>
          <span
            className="font-data pointer-events-none absolute bottom-0 -translate-x-1/2 text-[10px] font-medium text-[var(--ink-muted)]"
            style={{ left: '80%' }}
          >
            {t.budgetKpi.targetMarker80}
          </span>
        </div>
      </div>
    </div>
  );
};
