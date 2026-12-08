import React from 'react';
import { RotateCcw, ShieldCheck } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { AppMode } from '../types/flowsankey';

interface FooterProps {
  mode: AppMode;
  onResetCurrentMode: () => void;
  t: Translations;
}

export const Footer: React.FC<FooterProps> = ({ mode, onResetCurrentMode, t }) => {
  return (
    <footer className="border-t border-slate-200/80 bg-white/70 dark:border-slate-800/90 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:px-6 dark:text-slate-400">
        <div className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span className="font-medium text-slate-700 dark:text-slate-300">
            {t.footer.trustBadge}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onResetCurrentMode}
            className="inline-flex items-center gap-1.5 font-medium text-slate-500 transition-colors hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{mode === 'budget' ? t.footer.resetBudget : t.footer.resetJobs}</span>
          </button>
          <span className="hidden text-slate-300 sm:inline dark:text-slate-700">|</span>
          <span className="hidden sm:inline">FlowSankey.app</span>
        </div>
      </div>
    </footer>
  );
};
