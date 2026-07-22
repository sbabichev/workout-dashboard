import React from 'react'
import { PieChart, ShieldAlert } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function MuscleBalanceChart({ muscleSplit }) {
  const { t } = useLanguage()

  if (!muscleSplit) return null

  const muscleMeta = {
    chest: { color: 'bg-amber-500' },
    back: { color: 'bg-blue-600' },
    shoulders: { color: 'bg-purple-500' },
    biceps: { color: 'bg-cyan-500' },
    triceps: { color: 'bg-orange-500' },
    legs: { color: 'bg-emerald-500' },
    core: { color: 'bg-rose-500' }
  }

  // Convert split into sorted list
  const items = Object.keys(muscleSplit).map(m => ({
    key: m,
    label: t(`charts.muscleBalance.muscles.${m}`) || m,
    pct: Math.round(muscleSplit[m] * 100),
    color: muscleMeta[m]?.color || 'bg-gray-500'
  })).sort((a, b) => b.pct - a.pct)

  const chestPct = (muscleSplit.chest || 0) * 100
  const backPct = (muscleSplit.back || 0) * 100
  const isImbalanced = chestPct > 35 && backPct < 20

  return (
    <div className="glass-panel p-5 rounded-2xl mb-6 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">{t('charts.muscleBalance.title')}</h3>
        </div>
        {isImbalanced && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20 font-medium">
            <ShieldAlert className="w-3.5 h-3.5" /> {t('charts.muscleBalance.imbalanceAlert')}
          </span>
        )}
      </div>

      {/* Multi-segmented Progress Bar */}
      <div className="w-full h-4 rounded-xl bg-slate-100 dark:bg-gray-900 overflow-hidden flex mb-4 border border-slate-200 dark:border-gray-800">
        {items.map(item => item.pct > 0 && (
          <div
            key={item.key}
            style={{ width: `${item.pct}%` }}
            className={`h-full ${item.color} transition-all duration-500`}
            title={`${item.label}: ${item.pct}%`}
          />
        ))}
      </div>

      {/* Legend list */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 text-xs">
        {items.map(item => (
          <div key={item.key} className="flex items-center justify-between p-2 rounded-xl bg-slate-50 dark:bg-gray-900/60 border border-slate-200/80 dark:border-gray-800/80">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="font-semibold text-slate-700 dark:text-gray-300">{item.label}</span>
            </div>
            <span className="font-extrabold text-slate-900 dark:text-white">{item.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
