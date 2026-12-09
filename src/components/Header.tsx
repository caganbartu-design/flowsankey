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
  const [focusedLangIndex, setFocusedLangIndex] = useState(0);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const langTriggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeLanguage =
    LANGUAGE_OPTIONS.find((opt) => opt.code === language) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!isLangOpen) return;

    const activeIdx = Math.max(
      0,
      LANGUAGE_OPTIONS.findIndex((opt) => opt.code === language)
    );
    setFocusedLangIndex(activeIdx);

    const frame = window.requestAnimationFrame(() => {
      optionRefs.current[activeIdx]?.focus();
    });

    const handlePointerDown = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [isLangOpen, language]);

  const handleLangMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const count = LANGUAGE_OPTIONS.length;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      const next = (focusedLangIndex + 1) % count;
      setFocusedLangIndex(next);
      optionRefs.current[next]?.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const next = (focusedLangIndex - 1 + count) % count;
      setFocusedLangIndex(next);
      optionRefs.current[next]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      setFocusedLangIndex(0);
      optionRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      const last = count - 1;
      setFocusedLangIndex(last);
      optionRefs.current[last]?.focus();
    } else if (event.key === 'Escape') {
      event.preventDefault();
      setIsLangOpen(false);
      langTriggerRef.current?.focus();
    } else if (event.key === 'Tab') {
      setIsLangOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--surface-panel)]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        {/* Brand Mark */}
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-fg)]">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 6C9 6 11 12 21 12M3 18C9 18 11 12 21 12M3 12H21"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
            FlowSankey
          </span>
        </div>

        {/* Sliding Mode Switcher */}
        <nav
          aria-label={t.header.diagramModeAria}
          className="relative order-3 grid w-full grid-cols-2 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-1 sm:order-2 sm:w-auto sm:min-w-[310px]"
        >
          <span
            aria-hidden="true"
            className="mode-pill-indicator pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-panel)] shadow-2xs"
            style={{
              transform: mode === 'budget' ? 'translateX(0%)' : 'translateX(100%)',
            }}
          />
          <button
            type="button"
            aria-pressed={mode === 'budget'}
            onClick={() => onModeChange('budget')}
            className={`relative z-10 flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-[13px] ${
              mode === 'budget'
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Wallet className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{t.header.budgetFlow}</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'jobs'}
            onClick={() => onModeChange('jobs')}
            className={`relative z-10 flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 sm:text-[13px] ${
              mode === 'jobs'
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            <Briefcase className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{t.header.jobSearchFunnel}</span>
          </button>
        </nav>

        {/* Actions: Language Menu + Theme Toggle + Download PNG (2x) */}
        <div className="order-2 flex items-center gap-2 sm:order-3">
          <div ref={langMenuRef} className="relative">
            <button
              ref={langTriggerRef}
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  setIsLangOpen(true);
                }
              }}
              aria-haspopup="menu"
              aria-expanded={isLangOpen}
              aria-label={t.header.languageLabel}
              className="press-scale inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-panel)] px-2.5 text-xs font-medium text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
            >
              <span className="max-w-[96px] truncate">{activeLanguage.nativeName}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[var(--ink-muted)] transition-transform duration-150 ${
                  isLangOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isLangOpen ? (
              <div
                role="menu"
                aria-label={t.header.languageLabel}
                onKeyDown={handleLangMenuKeyDown}
                className="popover-enter motion-translate absolute right-0 z-40 mt-1.5 w-44 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-panel)] p-1 shadow-lg"
              >
                {LANGUAGE_OPTIONS.map((opt, idx) => {
                  const isActive = opt.code === language;
                  return (
                    <button
                      key={opt.code}
                      ref={(el) => {
                        optionRefs.current[idx] = el;
                      }}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      tabIndex={focusedLangIndex === idx ? 0 : -1}
                      onClick={() => {
                        onLanguageChange(opt.code);
                        setIsLangOpen(false);
                        langTriggerRef.current?.focus();
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors duration-150 ${
                        isActive
                          ? 'bg-[var(--surface-subtle)] font-semibold text-[var(--ink-primary)]'
                          : 'font-medium text-[var(--ink-secondary)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span>{opt.nativeName}</span>
                      {isActive ? <Check className="h-3.5 w-3.5 shrink-0 text-[var(--ink-primary)]" /> : null}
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
            className="press-scale inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-panel)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink-primary)]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onDownloadPng}
            disabled={isExporting}
            className="press-scale inline-flex h-9 min-w-[152px] items-center justify-center rounded-lg bg-[var(--accent-primary)] px-3.5 text-xs font-medium text-[var(--accent-primary-fg)] hover:opacity-90 disabled:cursor-wait disabled:opacity-60 sm:min-w-[168px] sm:text-[13px]"
          >
            <span className="grid place-items-center">
              <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>{t.header.downloadPng}</span>
              </span>
              {exportSuccess ? (
                <span
                  key="saved"
                  className="icon-swap-enter col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 dark:text-emerald-600" />
                  <span>{t.header.savedPng}</span>
                </span>
              ) : (
                <span
                  key="download"
                  className="col-start-1 row-start-1 inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span>{isExporting ? t.header.exporting : t.header.downloadPng}</span>
                </span>
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
