import React from 'react';
import { Eye, EyeOff, Plus, Sparkles, Trash2 } from 'lucide-react';
import { cloneBudgetState, getRegionalBudgetPresets } from '../data/presets';
import { Translations } from '../i18n/translations';
import {
  BudgetCategory,
  BudgetMetrics,
  BudgetState,
  CurrencyCode,
  LanguageCode,
} from '../types/flowsankey';
import { clampNonNegative, createId, formatCurrency } from '../utils/format';

interface BudgetEditorProps {
  state: BudgetState;
  metrics: BudgetMetrics;
  language: LanguageCode;
  onChange: (next: BudgetState) => void;
  t: Translations;
}

const CURRENCIES: CurrencyCode[] = ['$', '€', '£', '₺'];

export const BudgetEditor: React.FC<BudgetEditorProps> = ({
  state,
  metrics,
  language,
  onChange,
  t,
}) => {
  const categoryMeta: Array<{
    key: BudgetCategory;
    title: string;
    badgeClass: string;
    dotClass: string;
    placeholder: string;
    addLabel: string;
    defaultLabel: string;
  }> = [
    {
      key: 'needs',
      title: t.budgetEditor.needs,
      badgeClass:
        'bg-orange-50 text-orange-700 border-orange-200/80 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-900/60',
      dotClass: 'bg-orange-500',
      placeholder: t.budgetEditor.needsPlaceholder,
      addLabel: t.budgetEditor.addNeedsItem,
      defaultLabel: t.budgetEditor.newNeedDefault,
    },
    {
      key: 'wants',
      title: t.budgetEditor.wants,
      badgeClass:
        'bg-purple-50 text-purple-700 border-purple-200/80 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-900/60',
      dotClass: 'bg-purple-500',
      placeholder: t.budgetEditor.wantsPlaceholder,
      addLabel: t.budgetEditor.addWantsItem,
      defaultLabel: t.budgetEditor.newWantDefault,
    },
    {
      key: 'savings',
      title: t.budgetEditor.savings,
      badgeClass:
        'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-900/60',
      dotClass: 'bg-emerald-500',
      placeholder: t.budgetEditor.savingsPlaceholder,
      addLabel: t.budgetEditor.addSavingsItem,
      defaultLabel: t.budgetEditor.newSavingsDefault,
    },
  ];

  const handleAmountChange = (raw: string): number => {
    if (raw.trim() === '') return 0;
    return clampNonNegative(Number(raw));
  };

  const updateIncome = (id: string, patch: { name?: string; amount?: number }) => {
    onChange({
      ...state,
      incomes: state.incomes.map((inc) =>
        inc.id === id
          ? {
              ...inc,
              ...patch,
              ...(patch.name !== undefined ? { labelKey: undefined } : {}),
            }
          : inc
      ),
    });
  };

  const addIncome = () => {
    onChange({
      ...state,
      incomes: [
        ...state.incomes,
        {
          id: createId('inc'),
          name: t.budgetEditor.newIncomeDefault,
          labelKey: 'inc.additional',
          amount: 500,
        },
      ],
    });
  };

  const removeIncome = (id: string) => {
    onChange({
      ...state,
      incomes: state.incomes.filter((inc) => inc.id !== id),
    });
  };

  const updateItem = (id: string, patch: { name?: string; amount?: number }) => {
    onChange({
      ...state,
      items: state.items.map((item) =>
        item.id === id
          ? {
              ...item,
              ...patch,
              ...(patch.name !== undefined ? { labelKey: undefined } : {}),
            }
          : item
      ),
    });
  };

  const addItem = (category: BudgetCategory, defaultLabel: string) => {
    const labelKey =
      category === 'needs'
        ? 'item.newNeed'
        : category === 'wants'
          ? 'item.newWant'
          : 'item.newSavings';
    onChange({
      ...state,
      items: [
        ...state.items,
        { id: createId('item'), name: defaultLabel, labelKey, amount: 150, category },
      ],
    });
  };

  const removeItem = (id: string) => {
    onChange({
      ...state,
      items: state.items.filter((item) => item.id !== id),
    });
  };

  const regionalPresets = getRegionalBudgetPresets(language);

  return (
    <div className="space-y-5">
      {/* 1-Click Regional Presets */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
          <span>{t.budgetEditor.quickPresets}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {regionalPresets.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onChange(cloneBudgetState(preset.state))}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:bg-indigo-50/70 hover:text-indigo-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:bg-indigo-950/50 dark:hover:text-indigo-300"
            >
              {preset.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500">
          {t.budgetEditor.benchmarkNote}
        </p>
      </section>

      {/* Chart Settings: Title, Currency, Privacy Mode */}
      <section className="space-y-3 rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div>
          <label
            htmlFor="budget-chart-title"
            className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300"
          >
            {t.budgetEditor.chartTitle}
          </label>
          <input
            id="budget-chart-title"
            type="text"
            value={state.title}
            onChange={(e) => onChange({ ...state, title: e.target.value, titleKey: undefined })}
            placeholder={t.budgetEditor.chartTitlePlaceholder}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-900 outline-none transition-colors focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div>
            <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
              {t.budgetEditor.currency}
            </span>
            <div className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-950">
              {CURRENCIES.map((curr) => (
                <button
                  key={curr}
                  type="button"
                  onClick={() => onChange({ ...state, currency: curr })}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                    state.currency === curr
                      ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-800 dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {curr}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-end">
            <span className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">
              {t.budgetEditor.shareSafely}
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={state.privacyMode}
              onClick={() => onChange({ ...state, privacyMode: !state.privacyMode })}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                state.privacyMode
                  ? 'border-indigo-300 bg-indigo-50 text-indigo-700 dark:border-indigo-600/70 dark:bg-indigo-950/70 dark:text-indigo-300'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
              title={t.budgetEditor.privacyTooltip}
            >
              {state.privacyMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{t.budgetEditor.privacyMode}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Income Sources */}
      <section className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
              {t.budgetEditor.incomeSources}
            </h3>
          </div>
          <span className="rounded-md border border-sky-200/80 bg-sky-50 px-2 py-0.5 text-xs font-semibold tabular-nums text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/50 dark:text-sky-300">
            {formatCurrency(metrics.totalIncome, state.currency)}
          </span>
        </div>

        <div className="space-y-2">
          {state.incomes.map((inc) => (
            <div key={inc.id} className="flex items-center gap-2">
              <input
                type="text"
                aria-label={t.budgetEditor.incomeSources}
                value={inc.name}
                onChange={(e) => updateIncome(inc.id, { name: e.target.value })}
                placeholder={t.budgetEditor.incomePlaceholder}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
              <div className="relative w-28 shrink-0">
                <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                  {state.currency}
                </span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  aria-label={`${inc.name} ${t.budgetEditor.incomeSources}`}
                  value={inc.amount}
                  onChange={(e) => updateIncome(inc.id, { amount: handleAmountChange(e.target.value) })}
                  className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-6 pr-2 text-right text-xs font-semibold tabular-nums text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <button
                type="button"
                onClick={() => removeIncome(inc.id)}
                disabled={state.incomes.length <= 1}
                aria-label={`${t.budgetEditor.deleteItem} ${inc.name}`}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addIncome}
          className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{t.budgetEditor.addIncomeSource}</span>
        </button>
      </section>

      {/* Expense & Savings Categories */}
      {categoryMeta.map((cat) => {
        const catItems = state.items.filter((item) => item.category === cat.key);
        const catTotal =
          cat.key === 'savings'
            ? metrics.savingsTotal
            : catItems.reduce((s, item) => s + clampNonNegative(item.amount), 0);

        return (
          <section
            key={cat.key}
            className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${cat.dotClass}`} />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{cat.title}</h3>
              </div>
              <span
                className={`rounded-md border px-2 py-0.5 text-xs font-semibold tabular-nums ${cat.badgeClass}`}
              >
                {formatCurrency(catTotal, state.currency)}
              </span>
            </div>

            {/* Live Smart Auto-Remaining Summary Banner inside Savings card */}
            {cat.key === 'savings' ? (
              <div className="mb-3 grid grid-cols-2 gap-2 rounded-lg border border-emerald-200/70 bg-emerald-50/60 px-3 py-2 text-[11px] dark:border-emerald-900/60 dark:bg-emerald-950/30">
                <div>
                  <span className="block text-slate-500 dark:text-slate-400">
                    {t.budgetEditor.leftAfterExpenses}
                  </span>
                  <span className="font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                    {formatCurrency(metrics.remainingAfterExpenses, state.currency)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-slate-500 dark:text-slate-400">
                    {t.budgetEditor.unallocatedCash}
                  </span>
                  <span
                    className={`font-semibold tabular-nums ${
                      metrics.unallocatedRemaining > 0
                        ? 'text-teal-700 dark:text-teal-300'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {formatCurrency(metrics.unallocatedRemaining, state.currency)}
                  </span>
                </div>
              </div>
            ) : null}

            <div className="space-y-2">
              {catItems.map((item) => (
                <div key={item.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label={`${cat.title} item`}
                    value={item.name}
                    onChange={(e) => updateItem(item.id, { name: e.target.value })}
                    placeholder={cat.placeholder}
                    className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                  />
                  <div className="relative w-28 shrink-0">
                    <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                      {state.currency}
                    </span>
                    <input
                      type="number"
                      min={0}
                      step="any"
                      aria-label={`${item.name} amount`}
                      value={item.amount}
                      onChange={(e) =>
                        updateItem(item.id, { amount: handleAmountChange(e.target.value) })
                      }
                      className="w-full rounded-lg border border-slate-200 bg-white py-1.5 pl-6 pr-2 text-right text-xs font-semibold tabular-nums text-slate-900 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`${t.budgetEditor.deleteItem} ${item.name}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}

              {/* Auto-calculated read-only Remaining Cash row when unallocatedRemaining > 0 */}
              {cat.key === 'savings' && metrics.unallocatedRemaining > 0 ? (
                <div className="flex items-center justify-between gap-2 rounded-lg border border-dashed border-teal-300/80 bg-teal-50/50 px-2.5 py-1.5 text-xs dark:border-teal-800/80 dark:bg-teal-950/30">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-teal-500" />
                    <span className="truncate font-medium text-teal-900 dark:text-teal-200">
                      {t.budgetEditor.remainingCashAuto}
                    </span>
                  </div>
                  <span className="shrink-0 font-semibold tabular-nums text-teal-700 dark:text-teal-300">
                    {formatCurrency(metrics.unallocatedRemaining, state.currency)}
                  </span>
                </div>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => addItem(cat.key, cat.defaultLabel)}
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>{cat.addLabel}</span>
            </button>
          </section>
        );
      })}
    </div>
  );
};
