import { useEffect, useMemo, useRef, useState } from 'react';
import { BudgetEditor } from './components/BudgetEditor';
import { BudgetKpiBar } from './components/BudgetKpiBar';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { JobEditor } from './components/JobEditor';
import { JobKpiBar } from './components/JobKpiBar';
import { PromoTipCard } from './components/PromoTipCard';
import { getSvgCanvasBackground, SankeyChart } from './components/SankeyChart';
import {
  DEFAULT_JOB_STATE,
  cloneBudgetState,
  cloneJobState,
  getRegionalBudgetPresets,
} from './data/presets';
import { buildBudgetGraph } from './engine/budgetGraph';
import { buildJobGraph } from './engine/jobGraph';
import { computeSankeyLayout } from './engine/sankeyLayout';
import { localizeBudgetState, localizeJobState } from './i18n/presetLocalization';
import { getTranslations } from './i18n/translations';
import {
  AppMode,
  BudgetState,
  JobSearchState,
  LanguageCode,
  SankeyKpiChip,
  ThemeMode,
} from './types/flowsankey';
import { exportSvgToPng } from './utils/exportPng';
import { formatCount, formatCurrency, formatPercent, safePercent } from './utils/format';
import {
  loadBudgetState,
  loadJobState,
  loadPreferences,
  saveBudgetState,
  saveJobState,
  savePreferences,
} from './utils/storage';

type UndoSnapshot =
  | { mode: 'budget'; state: BudgetState }
  | { mode: 'jobs'; state: JobSearchState };

export function App() {
  const initialPrefs = useMemo(() => loadPreferences(), []);

  const [mode, setMode] = useState<AppMode>(initialPrefs.mode);
  const [theme, setTheme] = useState<ThemeMode>(initialPrefs.theme);
  const [language, setLanguage] = useState<LanguageCode>(initialPrefs.language);
  const [promoDismissed, setPromoDismissed] = useState<boolean>(initialPrefs.promoDismissed);

  const [budgetState, setBudgetState] = useState<BudgetState>(() =>
    localizeBudgetState(loadBudgetState(), initialPrefs.language)
  );
  const [jobState, setJobState] = useState<JobSearchState>(() =>
    localizeJobState(loadJobState(), initialPrefs.language)
  );

  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [undoSnapshot, setUndoSnapshot] = useState<UndoSnapshot | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const undoTimerRef = useRef<number | null>(null);
  const t = useMemo(() => getTranslations(language), [language]);

  // Clean up any active undo toast timer on unmount
  useEffect(() => {
    return () => {
      if (undoTimerRef.current !== null) {
        window.clearTimeout(undoTimerRef.current);
      }
    };
  }, []);

  // Sync Tailwind dark class and document language on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.lang = language;
  }, [theme, language]);

  // Auto-save preferences, budget state, and job state to versioned localStorage
  useEffect(() => {
    savePreferences({ mode, theme, promoDismissed, language });
  }, [mode, theme, promoDismissed, language]);

  useEffect(() => {
    saveBudgetState(budgetState);
  }, [budgetState]);

  useEffect(() => {
    saveJobState(jobState);
  }, [jobState]);

  // Build active graph & deterministic Sankey layout
  const budgetGraph = useMemo(
    () => buildBudgetGraph(budgetState, theme, t),
    [budgetState, theme, t]
  );

  const jobGraph = useMemo(
    () => buildJobGraph(jobState, theme, t),
    [jobState, theme, t]
  );

  const budgetLayout = useMemo(
    () => computeSankeyLayout(budgetGraph.nodes, budgetGraph.links),
    [budgetGraph.nodes, budgetGraph.links]
  );

  const jobLayout = useMemo(
    () => computeSankeyLayout(jobGraph.nodes, jobGraph.links),
    [jobGraph.nodes, jobGraph.links]
  );

  const budgetKpiChips: SankeyKpiChip[] = useMemo(() => {
    const m = budgetGraph.metrics;
    const isDark = theme === 'dark';
    const hasDeficit = m.deficitAmount > 0;
    const baseForOutflow = m.totalIncome > 0 ? m.totalIncome : m.totalAllocated;
    return [
      {
        label: t.budgetKpi.totalIncome,
        value: budgetState.privacyMode
          ? formatPercent(100, 0, language)
          : formatCurrency(m.totalIncome, budgetState.currency, language),
      },
      {
        label: t.budgetKpi.spendingLabel,
        value: budgetState.privacyMode
          ? formatPercent(safePercent(m.totalOutflow, baseForOutflow), 1, language)
          : formatCurrency(m.totalOutflow, budgetState.currency, language),
      },
      {
        label: t.budgetKpi.savingsRate,
        value: formatPercent(m.savingsRatePct, 1, language),
        accent: hasDeficit
          ? isDark
            ? '#F59E0B'
            : '#B45309'
          : isDark
            ? '#34D399'
            : '#059669',
      },
    ];
  }, [budgetGraph.metrics, budgetState.currency, budgetState.privacyMode, language, t, theme]);

  const jobKpiChips: SankeyKpiChip[] = useMemo(() => {
    const m = jobGraph.metrics;
    const isDark = theme === 'dark';
    return [
      {
        label: t.jobKpi.responseRate,
        value: formatPercent(m.responseRatePct, 1, language),
      },
      {
        label: t.jobKpi.interviewRate,
        value: formatPercent(m.interviewRatePct, 1, language),
        accent: isDark ? '#38BDF8' : '#0284C7',
      },
      {
        label: t.jobKpi.offerConversion,
        value: formatPercent(m.offerConversionPct, 1, language),
        accent: isDark ? '#34D399' : '#059669',
      },
    ];
  }, [jobGraph.metrics, language, t, theme]);

  const handleDownloadPng = async () => {
    if (!svgRef.current || isExporting) return;
    setIsExporting(true);
    setExportSuccess(false);

    try {
      const dateStamp = new Date().toISOString().slice(0, 10);
      const filename =
        mode === 'budget'
          ? `flowsankey-budget-${dateStamp}.png`
          : `flowsankey-job-search-${dateStamp}.png`;
      await exportSvgToPng(svgRef.current, filename, getSvgCanvasBackground(theme), 2);
      setExportSuccess(true);
      window.setTimeout(() => setExportSuccess(false), 2200);
    } finally {
      setIsExporting(false);
    }
  };

  const handleLanguageChange = (nextLang: LanguageCode) => {
    setLanguage(nextLang);
    setBudgetState((prev) => localizeBudgetState(prev, nextLang));
    setJobState((prev) => localizeJobState(prev, nextLang));
  };

  const handleResetMode = () => {
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
    }

    if (mode === 'budget') {
      setUndoSnapshot({ mode: 'budget', state: cloneBudgetState(budgetState) });
      const regionalPresets = getRegionalBudgetPresets(language);
      const fallbackPreset = regionalPresets[1] ?? regionalPresets[0];
      setBudgetState(cloneBudgetState(fallbackPreset.state));
    } else {
      setUndoSnapshot({ mode: 'jobs', state: cloneJobState(jobState) });
      setJobState(localizeJobState(cloneJobState(DEFAULT_JOB_STATE), language));
    }

    undoTimerRef.current = window.setTimeout(() => {
      setUndoSnapshot(null);
      undoTimerRef.current = null;
    }, 5000);
  };

  const handleUndoReset = () => {
    if (!undoSnapshot) return;
    if (undoTimerRef.current !== null) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }

    if (undoSnapshot.mode === 'budget') {
      setBudgetState(undoSnapshot.state);
      setMode('budget');
    } else {
      setJobState(undoSnapshot.state);
      setMode('jobs');
    }
    setUndoSnapshot(null);
  };

  const activeLayout = mode === 'budget' ? budgetLayout : jobLayout;
  const budgetPoolBase = Math.max(
    budgetGraph.metrics.totalIncome,
    budgetGraph.metrics.totalAllocated
  );

  return (
    <div className="flex min-h-screen flex-col bg-[var(--surface-app)] text-[var(--ink-primary)]">
      <Header
        mode={mode}
        onModeChange={setMode}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        language={language}
        onLanguageChange={handleLanguageChange}
        onDownloadPng={handleDownloadPng}
        isExporting={isExporting}
        exportSuccess={exportSuccess}
        t={t}
      />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6 lg:py-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[400px_minmax(0,1fr)] lg:items-start">
          {/* Left Scrollable Docked Inspector Panel */}
          <aside className="thin-scrollbar lg:sticky lg:top-[72px] lg:max-h-[calc(100vh-96px)] lg:overflow-y-auto lg:pr-1">
            {mode === 'budget' ? (
              <BudgetEditor
                state={budgetState}
                metrics={budgetGraph.metrics}
                language={language}
                onChange={setBudgetState}
                t={t}
              />
            ) : (
              <JobEditor
                state={jobState}
                language={language}
                onChange={setJobState}
                t={t}
              />
            )}
          </aside>

          {/* Right Spacious Visual Drafting Stage */}
          <section className="min-w-0 space-y-3.5">
            {mode === 'budget' ? (
              <BudgetKpiBar
                metrics={budgetGraph.metrics}
                currency={budgetState.currency}
                privacyMode={budgetState.privacyMode}
                language={language}
                t={t}
              />
            ) : (
              <JobKpiBar
                metrics={jobGraph.metrics}
                normalized={jobGraph.normalized}
                language={language}
                t={t}
              />
            )}

            <SankeyChart
              layout={activeLayout}
              title={mode === 'budget' ? budgetState.title : jobState.title}
              subtitle={
                mode === 'budget'
                  ? `${t.chart.budgetSubtitle}${budgetState.privacyMode ? ` · ${t.chart.privacySubtitleSuffix}` : ''}`
                  : jobState.timeframe
                    ? `${t.chart.jobsSubtitle} · ${jobState.timeframe}`
                    : t.chart.jobsSubtitle
              }
              kpiChips={mode === 'budget' ? budgetKpiChips : jobKpiChips}
              theme={theme}
              language={language}
              svgRef={svgRef}
              privacyMode={mode === 'budget' ? budgetState.privacyMode : false}
              totalBaseValue={mode === 'budget' ? budgetPoolBase : jobGraph.metrics.totalApps}
              formatValue={(value, total) => {
                if (mode === 'budget') {
                  return budgetState.privacyMode
                    ? formatPercent(safePercent(value, total), 1, language)
                    : formatCurrency(value, budgetState.currency, language);
                }
                return formatCount(
                  value,
                  value === 1 ? t.chart.appSingular : t.chart.appPlural,
                  language
                );
              }}
              emptyMessage={mode === 'budget' ? t.chart.emptyBudget : t.chart.emptyJobs}
              t={t}
            />

            <PromoTipCard
              mode={mode}
              dismissed={promoDismissed}
              onDismiss={() => setPromoDismissed(true)}
              t={t}
            />
          </section>
        </div>
      </main>

      <Footer
        mode={mode}
        onResetCurrentMode={handleResetMode}
        canUndoReset={undoSnapshot !== null}
        onUndoReset={handleUndoReset}
        t={t}
      />
    </div>
  );
}

export default App;
