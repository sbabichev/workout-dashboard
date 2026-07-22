import React from 'react'
import { PieChart, ShieldAlert } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function MuscleBalanceChart({ muscleSplit }) {
  const { t } = useLanguage()

  if (!muscleSplit) return null

  const muscleMeta = {
    chest: { color: 'bg-cyan-500', barColor: '#06B6D4' },
    back: { color: 'bg-blue-500', barColor: '#3B82F6' },
    shoulders: { color: 'bg-purple-500', barColor: '#8B5CF6' },
    biceps: { color: 'bg-emerald-500', barColor: '#10B981' },
    triceps: { color: 'bg-amber-500', barColor: '#F59E0B' },
    legs: { color: 'bg-rose-500', barColor: '#F43F5E' },
    core: { color: 'bg-gray-400', barColor: '#9CA3AF' }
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
    <div className="glass-panel p-5 rounded-2xl mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <PieChart className="w-5 h-5 text-cyan-400" />
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t('charts.muscleBalance.title')}</h3>
        </div>
        {isImbalanced && (
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <ShieldAlert className="w-3.5 h-3.5" /> {t('charts.muscleBalance.imbalanceAlert')}
          </span>
        )}
      </div>

      {/* Multi-segmented Progress Bar */}
      <div className="w-full h-4 rounded-xl bg-gray-900 overflow-hidden flex mb-4 border border-gray-800">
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
          <div key={item.key} className="flex items-center justify-between p-2 rounded-xl bg-gray-900/60 border border-gray-800/80">
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
              <span className="font-medium text-gray-300">{item.label}</span>
            </div>
            <span className="font-bold text-white">{item.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}
