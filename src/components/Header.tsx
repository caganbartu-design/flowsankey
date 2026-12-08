import React, { useEffect, useRef, useState } from 'react';
import { Briefcase, Check, ChevronDown, Download, Moon, Sun, Wallet } from 'lucide-react';
import { LANGUAGE_OPTIONS, Translations } from '../i18n/translations';
import { AppMode, LanguageCode, ThemeMode } from '../types/flowsankey';

interface HeaderProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  onDownloadPng: () => void;
  isExporting: boolean;
  exportSuccess: boolean;
  t: Translations;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  onModeChange,
  theme,
  onToggleTheme,
  language,
  onLanguageChange,
  onDownloadPng,
  isExporting,
  exportSuccess,
  t,
}) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  const activeLanguage =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!isLangOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLangOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800/90 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand Mark */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs dark:bg-indigo-500">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 6C9 6 11 12 21 12M3 18C9 18 11 12 21 12M3 12H21"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <span className="text-base font-semibold tracking-tight text-slate-900 dark:text-white">
              FlowSankey
            </span>
            <span className="ml-2 hidden rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-slate-600 sm:inline-block dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
              {t.header.clientSide}
            </span>
          </div>
        </div>

        {/* Mode Switcher Pill */}
        <nav
          aria-label={t.header.diagramModeAria}
          className="order-3 flex w-full items-center rounded-xl border border-slate-200 bg-slate-100/80 p-1 sm:order-2 sm:w-auto dark:border-slate-800 dark:bg-slate-900"
        >
          <button
            type="button"
            onClick={() => onModeChange('budget')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:flex-initial sm:text-sm ${
              mode === 'budget'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Wallet className="h-3.5 w-3.5" />
            <span>{t.header.budgetFlow}</span>
          </button>
          <button
            type="button"
            onClick={() => onModeChange('jobs')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all sm:flex-initial sm:text-sm ${
              mode === 'jobs'
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            <span>{t.header.jobSearchFunnel}</span>
          </button>
        </nav>

        {/* Actions: Compact Language Dropdown + Theme Toggle + Download PNG (2x) */}
        <div className="order-2 flex items-center gap-2 sm:order-3">
          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isLangOpen}
              aria-label={t.header.languageLabel}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <span className="max-w-[96px] truncate">{activeLanguage.nativeName}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 ${
                  isLangOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isLangOpen ? (
              <div
                role="listbox"
                aria-label={t.header.languageLabel}
                className="absolute right-0 z-40 mt-1.5 w-44 rounded-xl border border-slate-200/90 bg-white p-1 shadow-lg dark:border-slate-800 dark:bg-slate-900"
              >
                {LANGUAGE_OPTIONS.map((opt) => {
                  const isActive = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => {
                        onLanguageChange(opt.code);
                        setIsLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                        isActive
                          ? 'bg-indigo-50 font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300'
                          : 'font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                      }`}
                    >
                      <span>{opt.nativeName}</span>
                      {isActive ? <Check className="h-3.5 w-3.5 shrink-0" /> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? t.header.switchToLight : t.header.switchToDark}
            title={theme === 'dark' ? t.header.switchToLight : t.header.switchToDark}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onDownloadPng}
            disabled={isExporting}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-slate-800 disabled:opacity-60 sm:text-sm dark:bg-indigo-600 dark:hover:bg-indigo-500"
          >
            {exportSuccess ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-white" />
                <span>{t.header.savedPng}</span>
              </>
            ) : (
              <>
                <Download className="h-3.5 w-3.5" />
                <span>{isExporting ? t.header.exporting : t.header.downloadPng}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
