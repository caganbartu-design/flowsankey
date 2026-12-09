import React from 'react';
import { Lightbulb, X } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { AppMode } from '../types/flowsankey';

interface PromoTipCardProps {
  mode: AppMode;
  dismissed: boolean;
  onDismiss: () => void;
  t: Translations;
}

export const PromoTipCard: React.FC<PromoTipCardProps> = ({ mode, dismissed, onDismiss, t }) => {
  if (dismissed) return null;

  return (
    <aside className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3.5 py-2 text-xs text-[var(--ink-secondary)]">
      <div className="flex min-w-0 items-center gap-2">
        <Lightbulb className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
        <p className="truncate font-medium text-[var(--ink-secondary)]">
          {mode === 'budget' ? t.promo.budgetTip : t.promo.jobsTip}
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={t.promo.dismissAria}
        className="press-scale inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-[var(--ink-muted)] hover:bg-[var(--border-subtle)] hover:text-[var(--ink-primary)] sm:h-8 sm:w-8"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </aside>
  );
};
