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
    <aside className="flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-white/80 px-4 py-3 text-xs text-slate-600 shadow-2xs dark:border-slate-800 dark:bg-slate-900/50 dark:text-slate-300">
      <div className="flex items-start gap-2.5">
        <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
          <Lightbulb className="h-3.5 w-3.5" />
        </div>
        <div>
          <p className="font-medium text-slate-800 dark:text-slate-100">
            {mode === 'budget' ? t.promo.budgetTip : t.promo.jobsTip}
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            {t.promo.slotSubtext}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label={t.promo.dismissAria}
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </aside>
  );
};
