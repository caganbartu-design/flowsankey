export type AppMode = 'budget' | 'jobs';

export type ThemeMode = 'light' | 'dark';

export type LanguageCode = 'en' | 'de' | 'tr' | 'es' | 'fr';

export type CurrencyCode = '$' | '€' | '£' | '₺';

export type BudgetCategory = 'needs' | 'wants' | 'savings';

export interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  labelKey?: string;
}

export interface BudgetItem {
  id: string;
  name: string;
  amount: number;
  category: BudgetCategory;
  labelKey?: string;
}

export interface BudgetState {
  title: string;
  titleKey?: string;
  currency: CurrencyCode;
  privacyMode: boolean;
  incomes: IncomeSource[];
  items: BudgetItem[];
}

export interface JobSearchState {
  title: string;
  titleKey?: string;
  timeframe: string;
  timeframeKey?: string;
  totalApps: number;
  directRejections: number;
  firstInterviews: number;
  technicalInterviews: number;
  rejectedAfterScreen: number;
  finalRounds: number;
  rejectedAfterTechnical: number;
  offersAccepted: number;
  offersDeclined: number;
  rejectedAfterFinal: number;
}

export interface SankeyNodeInput {
  id: string;
  label: string;
  value: number;
  column: number;
  color: string;
  group?: string;
  subtitle?: string;
}

export interface SankeyLinkInput {
  id: string;
  sourceId: string;
  targetId: string;
  value: number;
  sourceColor: string;
  targetColor: string;
}

export interface SankeyKpiChip {
  label: string;
  value: string;
  accent?: string;
}

export interface ComputedNode extends SankeyNodeInput {
  x: number;
  y: number;
  width: number;
  height: number;
  slotY: number;
  slotHeight: number;
}

export interface ComputedLink extends SankeyLinkInput {
  sourceX: number;
  sourceY0: number;
  sourceY1: number;
  targetX: number;
  targetY0: number;
  targetY1: number;
  path: string;
}

export interface ComputedSankeyLayout {
  width: number;
  height: number;
  headerHeight: number;
  footerHeight: number;
  plotTop: number;
  plotHeight: number;
  columnCount: number;
  nodes: ComputedNode[];
  links: ComputedLink[];
}

export interface BudgetMetrics {
  totalIncome: number;
  needsTotal: number;
  wantsTotal: number;
  manualSavingsTotal: number;
  remainingAfterExpenses: number;
  unallocatedRemaining: number;
  savingsTotal: number;
  totalAllocated: number;
  totalOutflow: number;
  surplusAmount: number;
  deficitAmount: number;
  savingsRatePct: number;
  needsPct: number;
  wantsPct: number;
  savingsPct: number;
}

export interface JobMetrics {
  totalApps: number;
  respondedCount: number;
  firstInterviews: number;
  technicalInterviews: number;
  finalRounds: number;
  offersTotal: number;
  offersAccepted: number;
  offersDeclined: number;
  responseRatePct: number;
  interviewRatePct: number;
  offerConversionPct: number;
  offerFromInterviewPct: number;
}
