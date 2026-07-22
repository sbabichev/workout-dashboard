import React from 'react'
import { Sparkles, CheckCircle2, Flame, AlertTriangle, Info } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function InsightsFeed({ insights }) {
  const { t } = useLanguage()

  if (!insights || insights.length === 0) return null

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'success':
        return {
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />,
          badgeBg: 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20'
        }
      case 'highlight':
        return {
          icon: <Flame className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0" />,
          badgeBg: 'bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20'
        }
      case 'warning':
        return {
          icon: <AlertTriangle className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0" />,
          badgeBg: 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20'
        }
      default:
        return {
          icon: <Info className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0" />,
          badgeBg: 'bg-blue-50 text-blue-600 border-blue-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20'
        }
    }
  }

  return (
    <div className="glass-panel p-5 rounded-2xl mb-6 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">{t('insights.title')}</h3>
        </div>
        <span className="text-xs text-slate-500 dark:text-gray-400 font-semibold">
          {t('insights.autoAnalysesCount', { count: insights.length })}
        </span>
      </div>

      <div className="space-y-3">
        {insights.map((item, idx) => {
          const style = getSeverityStyle(item.severity)
          const severityLabel = t(`insights.severity.${item.severity}`) || item.severity
          return (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800/90 flex items-start gap-3.5 hover:border-slate-300 dark:hover:border-gray-700 transition-colors shadow-sm"
            >
              {style.icon}
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white tracking-wide">{item.title}</h4>
                  <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full border ${style.badgeBg}`}>
                    {severityLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-gray-300 mt-1 leading-relaxed">{item.body}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
