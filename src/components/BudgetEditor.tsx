import React, { useEffect, useRef } from 'react';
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
import { NumericInput } from './NumericInput';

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
  const nameInputRefs = useRef<Map<string, HTMLInputElement>>(new Map());
  const pendingFocusIdRef = useRef<string | null>(null);

  useEffect(() => {
    const targetId = pendingFocusIdRef.current;
    if (!targetId) return;
    const inputEl = nameInputRefs.current.get(targetId);
    if (inputEl) {
      inputEl.focus();
      inputEl.select();
      pendingFocusIdRef.current = null;
    }
  }, [state.incomes.length, state.items.length]);

  const registerNameRef = (id: string) => (el: HTMLInputElement | null) => {
    if (el) {
      nameInputRefs.current.set(id, el);
    } else {
      nameInputRefs.current.delete(id);
    }
  };

  const categoryMeta: Array<{
    key: BudgetCategory;
    title: string;
    dotColor: string;
    placeholder: string;
    addLabel: string;
    defaultLabel: string;
  }> = [
    {
      key: 'needs',
      title: t.budgetEditor.needs,
      dotColor: 'var(--flow-needs)',
      placeholder: t.budgetEditor.needsPlaceholder,
      addLabel: t.budgetEditor.addNeedsItem,
      defaultLabel: t.budgetEditor.newNeedDefault,
    },
    {
      key: 'wants',
      title: t.budgetEditor.wants,
      dotColor: 'var(--flow-wants)',
      placeholder: t.budgetEditor.wantsPlaceholder,
      addLabel: t.budgetEditor.addWantsItem,
      defaultLabel: t.budgetEditor.newWantDefault,
    },
    {
      key: 'savings',
      title: t.budgetEditor.savings,
      dotColor: 'var(--flow-savings)',
      placeholder: t.budgetEditor.savingsPlaceholder,
      addLabel: t.budgetEditor.addSavingsItem,
      defaultLabel: t.budgetEditor.newSavingsDefault,
    },
  ];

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

  const addIncome = (focusNew = false) => {
    const newId = createId('inc');
    if (focusNew) {
      pendingFocusIdRef.current = newId;
    }
    onChange({
      ...state,
      incomes: [
        ...state.incomes,
        {
          id: newId,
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

  const addItem = (category: BudgetCategory, defaultLabel: string, focusNew = false) => {
    const labelKey =
      category === 'needs'
        ? 'item.newNeed'
        : category === 'wants'
          ? 'item.newWant'
          : 'item.newSavings';
    const newId = createId('item');
    if (focusNew) {
      pendingFocusIdRef.current = newId;
    }
    onChange({
      ...state,
      items: [
        ...state.items,
        { id: newId, name: defaultLabel, labelKey, amount: 150, category },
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
    <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-panel)] divide-y divide-[var(--border-subtle)]">
      {/* Top Inspector Header: Presets, Chart Title, Currency & Privacy */}
      <section className="space-y-4 p-4">
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--ink-muted)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
            <span>{t.budgetEditor.quickPresets}</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {regionalPresets.map((preset) => {
              const isActive =
                Boolean(state.titleKey) &&
                Boolean(preset.state.titleKey) &&
                state.titleKey === preset.state.titleKey &&
                state.currency === preset.state.currency;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onChange(cloneBudgetState(preset.state))}
                  className={`press-scale rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                    isActive
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                      : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
          <p className="mt-1.5 text-[11px] text-[var(--ink-muted)]">
            {t.budgetEditor.benchmarkNote}
          </p>
        </div>

        <div className="space-y-3 border-t border-[var(--border-subtle)] pt-3.5">
          <div>
            <label
              htmlFor="budget-chart-title"
              className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-secondary)]"
            >
              {t.budgetEditor.chartTitle}
            </label>
            <input
              id="budget-chart-title"
              type="text"
              value={state.title}
              onChange={(e) => onChange({ ...state, title: e.target.value, titleKey: undefined })}
              placeholder={t.budgetEditor.chartTitlePlaceholder}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)]/60 px-2.5 py-1.5 text-sm font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none transition-colors focus:border-[var(--border-focus)] focus:bg-[var(--surface-panel)]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-secondary)]">
                {t.budgetEditor.currency}
              </span>
              <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-0.5">
                {CURRENCIES.map((curr) => (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => onChange({ ...state, currency: curr })}
                    className={`press-scale font-data rounded-md px-2.5 py-1 text-xs font-semibold ${
                      state.currency === curr
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                        : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {curr}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-end">
              <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--ink-secondary)]">
                {t.budgetEditor.shareSafely}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={state.privacyMode}
                onClick={() => onChange({ ...state, privacyMode: !state.privacyMode })}
                className={`press-scale inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                  state.privacyMode
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                }`}
                title={t.budgetEditor.privacyTooltip}
              >
                {state.privacyMode ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                <span>{t.budgetEditor.privacyMode}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Income Sources Ledger */}
      <section className="p-4">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: 'var(--flow-income)' }}
            />
            <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)]">
              {t.budgetEditor.incomeSources}
            </h3>
          </div>
          <span className="font-data rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-primary)]">
            {formatCurrency(metrics.totalIncome, state.currency, language)}
          </span>
        </div>

        <div className="space-y-1">
          {state.incomes.map((inc, index) => {
            const isLast = index === state.incomes.length - 1;
            return (
              <div key={inc.id} className="flex items-center gap-1">
                <input
                  ref={registerNameRef(inc.id)}
                  type="text"
                  aria-label={t.budgetEditor.incomeSources}
                  value={inc.name}
                  onChange={(e) => updateIncome(inc.id, { name: e.target.value })}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && isLast) {
                      e.preventDefault();
                      addIncome(true);
                    }
                  }}
                  placeholder={t.budgetEditor.incomePlaceholder}
                  className="min-w-0 flex-1 rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-xs font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none hover:bg-black/[0.025] focus:border-[var(--border-focus)] focus:bg-[var(--surface-panel)] dark:hover:bg-white/[0.03]"
                />
                <div className="relative w-28 shrink-0">
                  <span className="font-data pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[11px] text-[var(--ink-muted)]">
                    {state.currency}
                  </span>
                  <NumericInput
                    allowDecimal
                    aria-label={`${inc.name} ${t.budgetEditor.incomeSources}`}
                    value={inc.amount}
                    onValueChange={(nextAmount) => updateIncome(inc.id, { amount: nextAmount })}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addIncome(true);
                      }
                    }}
                    className="font-data w-full rounded-lg border border-transparent bg-transparent py-1.5 pl-6 pr-2 text-right text-xs font-semibold text-[var(--ink-primary)] outline-none hover:bg-black/[0.025] focus:border-[var(--border-focus)] focus:bg-[var(--surface-panel)] dark:hover:bg-white/[0.03]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeIncome(inc.id)}
                  disabled={state.incomes.length <= 1}
                  aria-label={`${t.budgetEditor.deleteItem} ${inc.name}`}
                  className="inline-flex h-11 w-11 min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg text-[var(--ink-muted)] transition-colors hover:bg-black/[0.04] hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30 sm:h-9 sm:w-9 dark:hover:bg-white/[0.06] dark:hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => addIncome(true)}
            className="press-scale inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-semibold text-[var(--accent-interactive)] hover:bg-[var(--surface-subtle)]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t.budgetEditor.addIncomeSource}</span>
          </button>
          <span className="hidden text-[11px] text-[var(--ink-muted)] sm:inline">
            {t.budgetEditor.pressEnterToAdd}
          </span>
        </div>
      </section>

      {/* Needs, Wants, Savings Ledger Sections */}
      {categoryMeta.map((cat) => {
        const catItems = state.items.filter((item) => item.category === cat.key);
        const catTotal =
          cat.key === 'savings'
            ? metrics.savingsTotal
            : catItems.reduce((sum, item) => sum + clampNonNegative(item.amount), 0);

        return (
          <section key={cat.key} className="p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: cat.dotColor }}
                />
                <h3 className="text-xs font-semibold uppercase tracking-[0.04em] text-[var(--ink-primary)]">
                  {cat.title}
                </h3>
              </div>
              <span className="font-data rounded-md border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-2 py-0.5 text-xs font-semibold text-[var(--ink-primary)]">
                {formatCurrency(catTotal, state.currency, language)}
              </span>
            </div>

            {cat.key === 'savings' ? (
              <div className="mb-2.5 grid grid-cols-2 gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-[11px]">
                <div>
                  <span className="block text-[var(--ink-secondary)]">
                    {t.budgetEditor.leftAfterExpenses}
                  </span>
                  <span className="font-data font-semibold text-[var(--ink-primary)]">
                    {formatCurrency(metrics.remainingAfterExpenses, state.currency, language)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block text-[var(--ink-secondary)]">
                    {t.budgetEditor.unallocatedCash}
                  </span>
                  <span
                    className="font-data font-semibold"
                    style={{
                      color:
                        metrics.unallocatedRemaining > 0
                          ? 'var(--flow-surplus)'
                          : 'var(--ink-primary)',
                    }}
                  >
                    {formatCurrency(metrics.unallocatedRemaining, state.currency, language)}
                  </span>
                </div>
              </div>
            ) : null}

            <div className="space-y-1">
              {catItems.map((item, index) => {
                const isLast = index === catItems.length - 1;
                return (
                  <div key={item.id} className="flex items-center gap-1">
                    <input
                      ref={registerNameRef(item.id)}
                      type="text"
                      aria-label={cat.title}
                      value={item.name}
                      onChange={(e) => updateItem(item.id, { name: e.target.value })}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && isLast) {
                          e.preventDefault();
                          addItem(cat.key, cat.defaultLabel, true);
                        }
                      }}
                      placeholder={cat.placeholder}
                      className="min-w-0 flex-1 rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-xs font-medium text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] outline-none hover:bg-black/[0.025] focus:border-[var(--border-focus)] focus:bg-[var(--surface-panel)] dark:hover:bg-white/[0.03]"
                    />
                    <div className="relative w-28 shrink-0">
                      <span className="font-data pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-[11px] text-[var(--ink-muted)]">
                        {state.currency}
                      </span>
                      <NumericInput
                        allowDecimal
                        aria-label={`${item.name || cat.title} (${state.currency})`}
                        value={item.amount}
                        onValueChange={(nextAmount) => updateItem(item.id, { amount: nextAmount })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addItem(cat.key, cat.defaultLabel, true);
                          }
                        }}
                        className="font-data w-full rounded-lg border border-transparent bg-transparent py-1.5 pl-6 pr-2 text-right text-xs font-semibold text-[var(--ink-primary)] outline-none hover:bg-black/[0.025] focus:border-[var(--border-focus)] focus:bg-[var(--surface-panel)] dark:hover:bg-white/[0.03]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`${t.budgetEditor.deleteItem} ${item.name}`}
                      className="inline-flex h-11 w-11 min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg text-[var(--ink-muted)] transition-colors hover:bg-black/[0.04] hover:text-rose-600 sm:h-9 sm:w-9 dark:hover:bg-white/[0.06] dark:hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}

              {cat.key === 'savings' && metrics.unallocatedRemaining > 0 ? (
                <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)]/70 px-2.5 py-2 text-xs">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--flow-surplus)' }}
                    />
                    <span className="truncate font-medium text-[var(--ink-primary)]">
                      {t.budgetEditor.remainingCashAuto}
                    </span>
                  </div>
                  <span
                    className="font-data shrink-0 font-semibold"
                    style={{ color: 'var(--flow-surplus)' }}
                  >
                    {formatCurrency(metrics.unallocatedRemaining, state.currency, language)}
                  </span>
                </div>
              ) : null}
            </div>

            <div className="mt-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => addItem(cat.key, cat.defaultLabel, true)}
                className="press-scale inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-semibold text-[var(--accent-interactive)] hover:bg-[var(--surface-subtle)]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{cat.addLabel}</span>
              </button>
              <span className="hidden text-[11px] text-[var(--ink-muted)] sm:inline">
                {t.budgetEditor.pressEnterToAdd}
              </span>
            </div>
          </section>
        );
      })}
    </div>
  );
};
