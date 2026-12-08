import { CurrencyCode } from '../types/flowsankey';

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

export function formatPercent(pct: number, decimals = 1): string {
  const safe = Number.isFinite(pct) ? Math.max(0, pct) : 0;
  const fixed = safe.toFixed(decimals);
  return `${fixed.endsWith('.0') ? fixed.slice(0, -2) : fixed}%`;
}

export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const safe = clampNonNegative(amount);
  const hasCents = Math.abs(safe - Math.round(safe)) >= 0.01;
  const formatted = safe.toLocaleString('en-US', {
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  });
  return `${currency}${formatted}`;
}

export function formatCount(count: number, noun?: string): string {
  const safe = clampInt(count);
  const numStr = safe.toLocaleString('en-US');
  if (!noun) return numStr;
  return `${numStr} ${noun}`;
}

export function truncateLabel(text: string, maxLen = 22): string {
  const trimmed = text.trim();
  if (!trimmed) return 'Untitled';
  if (trimmed.length <= maxLen) return trimmed;
  return `${trimmed.slice(0, maxLen - 1).trimEnd()}…`;
}

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}
