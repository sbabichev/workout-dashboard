import React from 'react'
import { X, Dumbbell } from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'

export default function ExerciseDetailModal({ exerciseId, dataset, onClose }) {
  const { t } = useLanguage()
  const { theme } = useTheme()

  if (!exerciseId || !dataset) return null

  const { sessions, exercises } = dataset
  const exMeta = exercises.find(e => e.id === exerciseId) || { name: exerciseId, muscleGroup: 'core' }

  // Gather history of this exercise across all sessions
  const history = []
  sessions.forEach(s => {
    const foundEx = s.exercises.find(e => e.exerciseId === exerciseId)
    if (foundEx) {
      history.push({
        date: s.date,
        sessionId: s.id,
        maxWeight: foundEx.metrics.maxWeight,
        e1rm: foundEx.metrics.e1rm,
        tonnage: foundEx.metrics.tonnage,
        bestSet: foundEx.metrics.bestSet,
        workingSets: foundEx.metrics.workingSets,
        sets: foundEx.sets
      })
    }
  })

  const maxEverWeight = history.length > 0 ? Math.max(...history.map(h => h.maxWeight)) : 0
  const maxEverE1RM = history.length > 0 ? Math.max(...history.map(h => h.e1rm)) : 0

  const muscleLabel = t(`filter.muscles.${exMeta.muscleGroup}`) || exMeta.muscleGroup
  const unitKg = t('exerciseModal.kg')

  const gridColor = theme === 'dark' ? '#1F2937' : '#E2E8F0'
  const axisColor = theme === 'dark' ? '#6B7280' : '#64748B'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="glass-panel bg-white/95 dark:bg-[#111827] w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-gray-700/80 shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-gray-800/80 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-500 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
            <Dumbbell className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{exMeta.name}</h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-600 dark:bg-cyan-500/10 dark:text-cyan-400 font-semibold border border-blue-200 dark:border-cyan-500/20 uppercase">
                {muscleLabel}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">
              {t('exerciseModal.totalCompleted', { count: history.length })}
            </p>
          </div>
        </div>

        {/* Lifetime PR Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase">{t('exerciseModal.maxWeight')}</span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-blue-600 dark:text-cyan-400">{maxEverWeight}</span>
              <span className="text-xs text-slate-500 dark:text-gray-400">{unitKg}</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase">{t('exerciseModal.bestE1RM')}</span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">{maxEverE1RM}</span>
              <span className="text-xs text-slate-500 dark:text-gray-400">{unitKg}</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-gray-900/80 border border-slate-200/80 dark:border-gray-800 shadow-sm">
            <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase">{t('exerciseModal.sessionsCount')}</span>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">{history.length}</span>
              <span className="text-xs text-slate-500 dark:text-gray-400">{t('exerciseModal.workouts')}</span>
            </div>
          </div>
        </div>

        {/* History Chart */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-gray-900/70 border border-slate-200/80 dark:border-gray-800 mb-6 shadow-sm">
          <h3 className="text-xs font-extrabold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-4">
            {t('exerciseModal.strengthProgressTitle')}
          </h3>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="date" stroke={axisColor} fontSize={10} tickLine={false} />
                <YAxis stroke={axisColor} fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#111827' : '#FFFFFF',
                    borderColor: theme === 'dark' ? '#374151' : '#E2E8F0',
                    color: theme === 'dark' ? '#F3F4F6' : '#1E293B',
                    borderRadius: '12px',
                    fontSize: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line type="monotone" dataKey="maxWeight" stroke={theme === 'dark' ? '#06B6D4' : '#2563EB'} strokeWidth={2.5} name={t('exerciseModal.maxWeightLabel')} dot={false} />
                <Line type="monotone" dataKey="e1rm" stroke="#10B981" strokeWidth={2} strokeDasharray="4 4" name={t('exerciseModal.e1rmLabel')} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* History Table */}
        <div>
          <h3 className="text-xs font-extrabold text-slate-700 dark:text-gray-300 uppercase tracking-wider mb-3">
            {t('exerciseModal.historyTitle', { count: history.length })}
          </h3>
          <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {history.slice().reverse().map((item, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-slate-50 dark:bg-gray-900/90 border border-slate-200/80 dark:border-gray-800 text-xs flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="text-slate-500 dark:text-gray-400 font-mono font-medium">{item.date}</span>
                  <span className="text-slate-800 dark:text-white font-semibold">{t('exerciseModal.bestSet')} {item.bestSet}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-slate-500 dark:text-gray-400">{t('exerciseModal.tonnage')} <span className="text-slate-800 dark:text-gray-200 font-semibold">{item.tonnage} {unitKg}</span></span>
                  <span className="text-blue-600 dark:text-cyan-400 font-extrabold">{item.maxWeight} {unitKg}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
