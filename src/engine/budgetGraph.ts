import { Translations } from '../i18n/translations';
import {
  BudgetCategory,
  BudgetMetrics,
  BudgetState,
  SankeyLinkInput,
  SankeyNodeInput,
  ThemeMode,
} from '../types/flowsankey';
import { clampNonNegative, safePercent } from '../utils/format';

export interface BudgetGraphResult {
  metrics: BudgetMetrics;
  nodes: SankeyNodeInput[];
  links: SankeyLinkInput[];
}

function getBudgetPalette(theme: ThemeMode) {
  const dark = theme === 'dark';
  return {
    income: dark ? '#38BDF8' : '#0284C7',
    pool: dark ? '#94A3B8' : '#334155',
    needs: dark ? '#F59E0B' : '#D97706',
    wants: dark ? '#A78BFA' : '#7C3AED',
    savings: dark ? '#34D399' : '#059669',
    surplus: dark ? '#2DD4BF' : '#0D9488',
    deficit: dark ? '#FB7185' : '#E11D48',
  };
}

export function computeBudgetMetrics(state: BudgetState): BudgetMetrics {
  const totalIncome = state.incomes.reduce((s, inc) => s + clampNonNegative(inc.amount), 0);

  let needsTotal = 0;
  let wantsTotal = 0;
  let manualSavingsTotal = 0;

  for (const item of state.items) {
    const val = clampNonNegative(item.amount);
    if (item.category === 'needs') needsTotal += val;
    else if (item.category === 'wants') wantsTotal += val;
    else manualSavingsTotal += val;
  }

  const totalOutflow = needsTotal + wantsTotal;
  const remainingAfterExpenses = Math.max(0, totalIncome - totalOutflow);
  const unallocatedRemaining = Math.max(0, remainingAfterExpenses - manualSavingsTotal);
  const savingsTotal = manualSavingsTotal + unallocatedRemaining;

  const totalAllocated = totalOutflow + manualSavingsTotal;
  const surplusAmount = unallocatedRemaining;
  const deficitAmount = Math.max(0, totalAllocated - totalIncome);

  // Never report a misleading green savings rate when spending exceeds income or budget is in deficit
  const effectiveSavings = Math.min(savingsTotal, remainingAfterExpenses);
  const savingsRatePct = totalIncome > 0 ? safePercent(effectiveSavings, totalIncome) : 0;

  // Normalize category shares against poolTotal (which equals needsTotal + wantsTotal + savingsTotal)
  // so needsPct + wantsPct + savingsPct always sums to 100% and matches the 50/30/20 bar proportions
  const poolTotal = Math.max(totalIncome, totalAllocated);

  return {
    totalIncome,
    needsTotal,
    wantsTotal,
    manualSavingsTotal,
    remainingAfterExpenses,
    unallocatedRemaining,
    savingsTotal,
    totalAllocated,
    totalOutflow,
    surplusAmount,
    deficitAmount,
    savingsRatePct,
    needsPct: safePercent(needsTotal, poolTotal),
    wantsPct: safePercent(wantsTotal, poolTotal),
    savingsPct: safePercent(savingsTotal, poolTotal),
  };
}

export function buildBudgetGraph(
  state: BudgetState,
  theme: ThemeMode,
  t: Translations
): BudgetGraphResult {
  const metrics = computeBudgetMetrics(state);
  const palette = getBudgetPalette(theme);

  const nodes: SankeyNodeInput[] = [];
  const links: SankeyLinkInput[] = [];

  const validIncomes = state.incomes
    .map((inc, originalIndex) => ({
      ...inc,
      amount: clampNonNegative(inc.amount),
      originalIndex,
    }))
    .filter((inc) => inc.amount > 0)
    .sort((a, b) => (b.amount !== a.amount ? b.amount - a.amount : a.originalIndex - b.originalIndex));

  const poolTotal = Math.max(metrics.totalIncome, metrics.totalAllocated);
  if (poolTotal <= 0) {
    return { metrics, nodes, links };
  }

  const poolId = 'budget-pool';

  // Column 0: Income sources (+ Deficit gap bar if over-allocated)
  for (const inc of validIncomes) {
    const nodeId = `inc-${inc.id}`;
    nodes.push({
      id: nodeId,
      label: inc.name.trim() || t.nodes.fallbackIncome,
      value: inc.amount,
      column: 0,
      color: palette.income,
      group: 'income',
    });
    links.push({
      id: `link-${nodeId}-${poolId}`,
      sourceId: nodeId,
      targetId: poolId,
      value: inc.amount,
      sourceColor: palette.income,
      targetColor: palette.pool,
    });
  }

  if (metrics.deficitAmount > 0) {
    const deficitId = 'budget-deficit-gap';
    nodes.push({
      id: deficitId,
      label: t.nodes.budgetDeficit,
      value: metrics.deficitAmount,
      column: 0,
      color: palette.deficit,
      group: 'deficit',
    });
    links.push({
      id: `link-${deficitId}-${poolId}`,
      sourceId: deficitId,
      targetId: poolId,
      value: metrics.deficitAmount,
      sourceColor: palette.deficit,
      targetColor: palette.pool,
    });
  }

  // Column 1: Central Pool
  nodes.push({
    id: poolId,
    label: metrics.deficitAmount > 0 ? t.nodes.totalOutflowPool : t.nodes.totalIncome,
    value: poolTotal,
    column: 1,
    color: palette.pool,
    group: 'pool',
  });

  const categoryLabels: Record<BudgetCategory, string> = {
    needs: t.nodes.needs,
    wants: t.nodes.wants,
    savings: t.nodes.savings,
  };

  // Column 2: Categories + Column 3: Line Items
  const categories: BudgetCategory[] = ['needs', 'wants', 'savings'];
  for (const cat of categories) {
    const catItems = state.items
      .map((item, originalIndex) => ({
        ...item,
        amount: clampNonNegative(item.amount),
        originalIndex,
      }))
      .filter((item) => item.category === cat && item.amount > 0)
      .sort((a, b) => (b.amount !== a.amount ? b.amount - a.amount : a.originalIndex - b.originalIndex));

    const manualCatTotal = catItems.reduce((s, item) => s + item.amount, 0);
    const autoRemainder = cat === 'savings' ? metrics.unallocatedRemaining : 0;
    const catTotal = manualCatTotal + autoRemainder;
    if (catTotal <= 0) continue;

    const catId = `cat-${cat}`;
    const catColor = palette[cat];

    nodes.push({
      id: catId,
      label: categoryLabels[cat],
      value: catTotal,
      column: 2,
      color: catColor,
      group: cat,
    });

    links.push({
      id: `link-${poolId}-${catId}`,
      sourceId: poolId,
      targetId: catId,
      value: catTotal,
      sourceColor: palette.pool,
      targetColor: catColor,
    });

    for (const item of catItems) {
      const itemId = `item-${item.id}`;
      nodes.push({
        id: itemId,
        label: item.name.trim() || t.nodes.fallbackItem,
        value: item.amount,
        column: 3,
        color: catColor,
        group: cat,
      });

      links.push({
        id: `link-${catId}-${itemId}`,
        sourceId: catId,
        targetId: itemId,
        value: item.amount,
        sourceColor: catColor,
        targetColor: catColor,
      });
    }

    // Route unallocated cash after expenses directly into the Savings branch
    if (autoRemainder > 0) {
      const autoItemId = 'item-remaining-cash-auto';
      nodes.push({
        id: autoItemId,
        label: t.nodes.remainingCashAuto,
        value: autoRemainder,
        column: 3,
        color: palette.surplus,
        group: 'savings',
      });

      links.push({
        id: `link-${catId}-${autoItemId}`,
        sourceId: catId,
        targetId: autoItemId,
        value: autoRemainder,
        sourceColor: catColor,
        targetColor: palette.surplus,
      });
    }
  }

  return { metrics, nodes, links };
}
