import React from 'react'
import { ShieldCheck, AlertCircle } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function QualityPanel({ quality }) {
  const { t } = useLanguage()

  if (!quality) return null

  return (
    <div className="glass-panel p-5 rounded-2xl mb-6 transition-colors">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">{t('quality.title')}</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4 text-xs">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800 shadow-sm">
          <span className="text-slate-500 dark:text-gray-400">{t('quality.duplicatesRemoved')}</span>
          <p className="text-lg font-extrabold text-blue-600 dark:text-cyan-400 mt-1">
            {quality.duplicateSessionsRemoved} {t('quality.records')}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800 shadow-sm">
          <span className="text-slate-500 dark:text-gray-400">{t('quality.bodyweightShare')}</span>
          <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {quality.bodyweightSharePct}% ({quality.bodyweightOnlyCount})
          </p>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800 shadow-sm">
          <span className="text-slate-500 dark:text-gray-400">{t('quality.maxGapDays')}</span>
          <p className="text-lg font-extrabold text-amber-600 dark:text-amber-400 mt-1">
            {quality.maxGapDays} {t('quality.days')}
          </p>
        </div>
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800 shadow-sm">
          <span className="text-slate-500 dark:text-gray-400">{t('quality.outliers')}</span>
          <p className="text-lg font-extrabold text-slate-800 dark:text-gray-200 mt-1">
            {quality.outliersCount} {t('quality.findings')}
          </p>
        </div>
      </div>

      {quality.flags && quality.flags.length > 0 && (
        <div className="space-y-2">
          {quality.flags.map((flag, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
              <span>{flag}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
