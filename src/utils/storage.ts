import { DEFAULT_BUDGET_STATE, DEFAULT_JOB_STATE, cloneBudgetState, cloneJobState } from '../data/presets';
import { AppMode, BudgetCategory, BudgetState, CurrencyCode, JobSearchState, LanguageCode, ThemeMode } from '../types/flowsankey';
import { clampInt, clampNonNegative } from './format';

const BUDGET_STORAGE_KEY = 'flowsankey_v1_budget';
const JOBS_STORAGE_KEY = 'flowsankey_v1_jobs';
const PREFS_STORAGE_KEY = 'flowsankey_v1_prefs';

export interface AppPreferences {
  mode: AppMode;
  theme: ThemeMode;
  promoDismissed: boolean;
  language: LanguageCode;
}

const VALID_CURRENCIES: CurrencyCode[] = ['$', '€', '£', '₺'];
const VALID_CATEGORIES: BudgetCategory[] = ['needs', 'wants', 'savings'];
const VALID_LANGUAGES: LanguageCode[] = ['en', 'de', 'tr', 'es', 'fr'];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function loadBudgetState(): BudgetState {
  try {
    const raw = window.localStorage.getItem(BUDGET_STORAGE_KEY);
    if (!raw) return cloneBudgetState(DEFAULT_BUDGET_STATE);
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return cloneBudgetState(DEFAULT_BUDGET_STATE);

    const currency = VALID_CURRENCIES.includes(parsed.currency as CurrencyCode)
      ? (parsed.currency as CurrencyCode)
      : '$';

    const incomes = Array.isArray(parsed.incomes)
      ? parsed.incomes
          .filter(isRecord)
          .map((inc, idx) => ({
            id: typeof inc.id === 'string' && inc.id ? inc.id : `inc-${idx}`,
            name: typeof inc.name === 'string' ? inc.name : 'Income',
            amount: clampNonNegative(Number(inc.amount)),
            labelKey: typeof inc.labelKey === 'string' && inc.labelKey ? inc.labelKey : undefined,
          }))
      : cloneBudgetState(DEFAULT_BUDGET_STATE).incomes;

    const items = Array.isArray(parsed.items)
      ? parsed.items
          .filter(isRecord)
          .map((item, idx) => ({
            id: typeof item.id === 'string' && item.id ? item.id : `item-${idx}`,
            name: typeof item.name === 'string' ? item.name : 'Item',
            amount: clampNonNegative(Number(item.amount)),
            category: VALID_CATEGORIES.includes(item.category as BudgetCategory)
              ? (item.category as BudgetCategory)
              : 'needs',
            labelKey: typeof item.labelKey === 'string' && item.labelKey ? item.labelKey : undefined,
          }))
      : cloneBudgetState(DEFAULT_BUDGET_STATE).items;

    return {
      title: typeof parsed.title === 'string' ? parsed.title : DEFAULT_BUDGET_STATE.title,
      titleKey: typeof parsed.titleKey === 'string' && parsed.titleKey ? parsed.titleKey : undefined,
      currency,
      privacyMode: typeof parsed.privacyMode === 'boolean' ? parsed.privacyMode : false,
      incomes,
      items,
    };
  } catch {
    return cloneBudgetState(DEFAULT_BUDGET_STATE);
  }
}

export function saveBudgetState(state: BudgetState): void {
  try {
    window.localStorage.setItem(BUDGET_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function loadJobState(): JobSearchState {
  try {
    const raw = window.localStorage.getItem(JOBS_STORAGE_KEY);
    if (!raw) return cloneJobState(DEFAULT_JOB_STATE);
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return cloneJobState(DEFAULT_JOB_STATE);

    return {
      title: typeof parsed.title === 'string' ? parsed.title : DEFAULT_JOB_STATE.title,
      titleKey: typeof parsed.titleKey === 'string' && parsed.titleKey ? parsed.titleKey : undefined,
      timeframe: typeof parsed.timeframe === 'string' ? parsed.timeframe : DEFAULT_JOB_STATE.timeframe,
      timeframeKey:
        typeof parsed.timeframeKey === 'string' && parsed.timeframeKey
          ? parsed.timeframeKey
          : undefined,
      totalApps: clampInt(Number(parsed.totalApps ?? DEFAULT_JOB_STATE.totalApps)),
      directRejections: clampInt(Number(parsed.directRejections ?? DEFAULT_JOB_STATE.directRejections)),
      firstInterviews: clampInt(Number(parsed.firstInterviews ?? DEFAULT_JOB_STATE.firstInterviews)),
      technicalInterviews: clampInt(Number(parsed.technicalInterviews ?? DEFAULT_JOB_STATE.technicalInterviews)),
      rejectedAfterScreen: clampInt(Number(parsed.rejectedAfterScreen ?? DEFAULT_JOB_STATE.rejectedAfterScreen)),
      finalRounds: clampInt(Number(parsed.finalRounds ?? DEFAULT_JOB_STATE.finalRounds)),
      rejectedAfterTechnical: clampInt(
        Number(parsed.rejectedAfterTechnical ?? DEFAULT_JOB_STATE.rejectedAfterTechnical)
      ),
      offersAccepted: clampInt(Number(parsed.offersAccepted ?? DEFAULT_JOB_STATE.offersAccepted)),
      offersDeclined: clampInt(Number(parsed.offersDeclined ?? DEFAULT_JOB_STATE.offersDeclined)),
      rejectedAfterFinal: clampInt(Number(parsed.rejectedAfterFinal ?? DEFAULT_JOB_STATE.rejectedAfterFinal)),
    };
  } catch {
    return cloneJobState(DEFAULT_JOB_STATE);
  }
}

export function saveJobState(state: JobSearchState): void {
  try {
    window.localStorage.setItem(JOBS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}

export function loadPreferences(): AppPreferences {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { mode: 'budget', theme: 'light', promoDismissed: false, language: 'en' };
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return { mode: 'budget', theme: 'light', promoDismissed: false, language: 'en' };

    const language = VALID_LANGUAGES.includes(parsed.language as LanguageCode)
      ? (parsed.language as LanguageCode)
      : 'en';

    return {
      mode: parsed.mode === 'jobs' ? 'jobs' : 'budget',
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      promoDismissed: parsed.promoDismissed === true,
      language,
    };
  } catch {
    return { mode: 'budget', theme: 'light', promoDismissed: false, language: 'en' };
  }
}

export function savePreferences(prefs: AppPreferences): void {
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or private-mode errors gracefully
  }
}
