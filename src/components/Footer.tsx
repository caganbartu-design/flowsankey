import React, { useEffect, useState } from 'react';
import { RotateCcw, ShieldCheck, Undo2 } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { AppMode } from '../types/flowsankey';

interface FooterProps {
  mode: AppMode;
  onResetCurrentMode: () => void;
  canUndoReset?: boolean;
  onUndoReset?: () => void;
  t: Translations;
}

export const Footer: React.FC<FooterProps> = ({
  mode,
  onResetCurrentMode,
  canUndoReset = false,
  onUndoReset,
  t,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);

  useEffect(() => {
    setConfirmingReset(false);
  }, [mode]);

  useEffect(() => {
    if (!confirmingReset) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConfirmingReset(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmingReset]);

  const handleConfirmReset = () => {
    setConfirmingReset(false);
    onResetCurrentMode();
  };

  return (
    <>
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-panel)]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-xs text-[var(--ink-secondary)] sm:px-6">
          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--flow-savings)]" />
            <span className="font-medium text-[var(--ink-primary)]">
              {t.footer.trustBadge}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {confirmingReset ? (
              <div
                role="group"
                aria-label={t.footer.confirmResetPrompt}
                className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-2.5 py-1"
              >
                <span className="font-medium text-[var(--ink-primary)]">
                  {t.footer.confirmResetPrompt}
                </span>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="press-scale rounded-md bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700 dark:bg-rose-600 dark:text-white dark:hover:bg-rose-500"
                >
                  {t.footer.confirmResetYes}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="press-scale rounded-md border border-[var(--border-strong)] bg-[var(--surface-panel)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]"
                >
                  {t.footer.confirmResetCancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="press-scale inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{mode === 'budget' ? t.footer.resetBudget : t.footer.resetJobs}</span>
              </button>
            )}
            <span className="hidden text-[var(--border-strong)] sm:inline">|</span>
            <span className="hidden font-data text-[11px] text-[var(--ink-muted)] sm:inline">
              FlowSankey.app
            </span>
          </div>
        </div>
      </footer>

      {canUndoReset && onUndoReset ? (
        <div
          role="status"
          aria-live="polite"
          className="toast-enter motion-translate fixed right-4 bottom-4 z-50 flex items-center gap-3 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-primary)] px-3.5 py-2.5 text-xs text-[var(--accent-primary-fg)] shadow-lg sm:right-6 sm:bottom-6"
        >
          <span className="font-medium">{t.footer.resetDoneToast}</span>
          <button
            type="button"
            onClick={onUndoReset}
            className="press-scale inline-flex items-center gap-1 rounded-md border border-current/25 px-2.5 py-1 text-xs font-semibold hover:bg-current/10"
          >
            <Undo2 className="h-3.5 w-3.5" />
            <span>{t.footer.undoReset}</span>
          </button>
        </div>
      ) : null}
    </>
  );
};
