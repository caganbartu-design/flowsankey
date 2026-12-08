import React from 'react';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, PiggyBank } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { BudgetMetrics, CurrencyCode } from '../types/flowsankey';
import { formatCurrency, formatPercent, safePercent } from '../utils/format';

interface BudgetKpiBarProps {
  metrics: BudgetMetrics;
  currency: CurrencyCode;
  privacyMode: boolean;
  t: Translations;
}

export const BudgetKpiBar: React.FC<BudgetKpiBarProps> = ({
  metrics,
  currency,
  privacyMode,
  t,
}) => {
  const outflowPct = safePercent(metrics.totalOutflow, metrics.totalIncome);
  const autoValueText = privacyMode
    ? formatPercent(safePercent(metrics.unallocatedRemaining, metrics.totalIncome))
    : formatCurrency(metrics.unallocatedRemaining, currency);

  const surplusNote =
    metrics.unallocatedRemaining > 0
      ? `${t.budgetKpi.includesAutoCash} ${autoValueText}`
      : t.budgetKpi.allocatedSavings;

  return (
    <div className="space-y-3">
      {/* Deficit Warning Banner */}
      {metrics.deficitAmount > 0 ? (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs text-rose-800 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-200"
        >
          <div className="flex items-center gap-2 font-medium">
            <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
            <span>
              <strong>{t.budgetKpi.deficitTitle}</strong> {t.budgetKpi.deficitBodyPrefix}{' '}
              <span className="tabular-nums font-semibold">
                {privacyMode
                  ? formatPercent(safePercent(metrics.deficitAmount, metrics.totalIncome || metrics.totalAllocated))
                  : formatCurrency(metrics.deficitAmount, currency)}
              </span>
              .
            </span>
          </div>
          <span className="rounded-md bg-rose-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-rose-700 dark:bg-rose-900/60 dark:text-rose-200">
            {t.budgetKpi.overBudgetBadge}
          </span>
        </div>
      ) : null}

      {/* 3 KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.budgetKpi.totalIncome}</span>
            <ArrowUpRight className="h-4 w-4 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-white">
            {privacyMode ? '100%' : formatCurrency(metrics.totalIncome, currency)}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {privacyMode ? t.budgetKpi.amountHiddenPrivacy : t.budgetKpi.monthlyInflow}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.budgetKpi.totalOutflow}</span>
            <ArrowDownRight className="h-4 w-4 text-orange-600 dark:text-orange-400" />
          </div>
          <div className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-white">
            {privacyMode
              ? formatPercent(outflowPct)
              : formatCurrency(metrics.totalOutflow, currency)}
          </div>
          <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {t.budgetKpi.outflowSub(formatPercent(outflowPct))}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>{t.budgetKpi.savingsRate}</span>
            <PiggyBank className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-emerald-600 dark:text-emerald-400">
            {formatPercent(metrics.savingsRatePct)}
          </div>
          <p className="mt-1 truncate text-xs tabular-nums text-slate-500 dark:text-slate-400">
            {surplusNote}
          </p>
        </div>
      </div>

      {/* Dynamic 50 / 30 / 20 Rule Status Mini-Bar */}
      <div className="rounded-xl border border-slate-200/90 bg-white px-4 py-3 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-medium text-slate-700 dark:text-slate-200">
            {t.budgetKpi.ruleTitle}
          </span>
          <div className="flex flex-wrap items-center gap-3 tabular-nums text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              {t.budgetKpi.needs} <strong>{formatPercent(metrics.needsPct, 0)}</strong>
              <span className="text-slate-400">(50%)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-500" />
              {t.budgetKpi.wants} <strong>{formatPercent(metrics.wantsPct, 0)}</strong>
              <span className="text-slate-400">(30%)</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t.budgetKpi.savings} <strong>{formatPercent(metrics.savingsPct, 0)}</strong>
              <span className="text-slate-400">(20%)</span>
            </span>
          </div>
        </div>
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full bg-orange-500 transition-all duration-200"
            style={{ width: `${Math.min(100, metrics.needsPct)}%` }}
            title={`${t.budgetKpi.needs}: ${formatPercent(metrics.needsPct)}`}
          />
          <div
            className="h-full bg-purple-500 transition-all duration-200"
            style={{ width: `${Math.min(100, metrics.wantsPct)}%` }}
            title={`${t.budgetKpi.wants}: ${formatPercent(metrics.wantsPct)}`}
          />
          <div
            className="h-full bg-emerald-500 transition-all duration-200"
            style={{ width: `${Math.min(100, metrics.savingsPct)}%` }}
            title={`${t.budgetKpi.savings}: ${formatPercent(metrics.savingsPct)}`}
          />
        </div>
      </div>
    </div>
  );
};
