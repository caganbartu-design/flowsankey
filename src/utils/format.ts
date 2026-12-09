import { CurrencyCode, LanguageCode } from '../types/flowsankey';

const LOCALE_BY_LANGUAGE: Record<LanguageCode, string> = {
  en: 'en-US',
  de: 'de-DE',
  tr: 'tr-TR',
  es: 'es-ES',
  fr: 'fr-FR',
};

export function getLocaleForLanguage(language?: LanguageCode): string {
  if (!language) return 'en-US';
  return LOCALE_BY_LANGUAGE[language] ?? 'en-US';
}

export function clampNonNegative(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}

export function clampInt(value: number, max?: number): number {
  const safe = Math.floor(clampNonNegative(value));
  if (max === undefined) return safe;
  return Math.min(safe, Math.max(0, Math.floor(max)));
}

export function safePercent(part: number, total: number): number {
  if (!Number.isFinite(part) || !Number.isFinite(total) || total <= 0 || part <= 0) {
    return 0;
  }
  return (part / total) * 100;
}

export function formatPercent(
  pct: number,
  decimals = 1,
  language?: LanguageCode
): string {
  const safe = Number.isFinite(pct) ? Math.max(0, pct) : 0;
  const d = Math.max(0, Math.floor(decimals));
  const factor = Math.pow(10, d);
  const rounded = Math.round(safe * factor) / factor;
  const locale = getLocaleForLanguage(language);
  const formatted = rounded.toLocaleString(locale, {
    minimumFractionDigits: 0,
    maximumFractionDigits: d,
  });
  return `${formatted}%`;
}

export function formatCurrency(
  amount: number,
  currency: CurrencyCode,
  language?: LanguageCode
): string {
  const safe = clampNonNegative(amount);
  const hasCents = Math.abs(safe - Math.round(safe)) >= 0.01;
  const locale = getLocaleForLanguage(language);
  const formatted = safe.toLocaleString(locale, {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  });
  const useEuroSuffix =
    currency === '€' && (language === 'de' || language === 'es' || language === 'fr');
  return useEuroSuffix ? `${formatted} ${currency}` : `${currency}${formatted}`;
}

export function formatCount(
  count: number,
  noun?: string,
  language?: LanguageCode
): string {
  const safe = clampInt(count);
  const numStr = safe.toLocaleString(getLocaleForLanguage(language));
  if (!noun) return numStr;
  return `${numStr} ${noun}`;
}

export function truncateLabel(text: string, maxLen = 22, fallback = ''): string {
  const trimmed = text.trim();
  if (!trimmed) return fallback;
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, Math.max(1, maxLen - 1)).trimEnd()}…`;
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
