import React from 'react';
import { Award, MessageSquare, PhoneCall } from 'lucide-react';
import { Translations } from '../i18n/translations';
import { JobMetrics } from '../types/flowsankey';
import { formatPercent } from '../utils/format';

interface JobKpiBarProps {
  metrics: JobMetrics;
  t: Translations;
}

export const JobKpiBar: React.FC<JobKpiBarProps> = ({ metrics, t }) => {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>{t.jobKpi.responseRate}</span>
          <MessageSquare className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
        </div>
        <div className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-slate-900 dark:text-white">
          {formatPercent(metrics.responseRatePct)}
        </div>
        <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
          {t.jobKpi.heardBack(metrics.respondedCount, metrics.totalApps)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>{t.jobKpi.interviewRate}</span>
          <PhoneCall className="h-4 w-4 text-blue-600 dark:text-blue-400" />
        </div>
        <div className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-blue-600 dark:text-blue-400">
          {formatPercent(metrics.interviewRatePct)}
        </div>
        <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
          {t.jobKpi.interviewSub(metrics.firstInterviews, metrics.finalRounds)}
        </p>
      </div>

      <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>{t.jobKpi.offerConversion}</span>
          <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-emerald-600 dark:text-emerald-400">
          {formatPercent(metrics.offerConversionPct)}
        </div>
        <p className="mt-1 text-xs tabular-nums text-slate-500 dark:text-slate-400">
          {t.jobKpi.offerSub(metrics.offersTotal, formatPercent(metrics.offerFromInterviewPct))}
        </p>
      </div>
    </div>
  );
};
