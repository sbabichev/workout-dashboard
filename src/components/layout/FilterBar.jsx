import React from 'react'
import { Filter, Search, RotateCcw } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function FilterBar({
  selectedMuscle,
  onMuscleChange,
  searchQuery,
  onSearchChange,
  onReset
}) {
  const { t } = useLanguage()

  const muscleItems = [
    { id: 'all', dotColor: 'bg-blue-500' },
    { id: 'chest', dotColor: 'bg-amber-500' },
    { id: 'back', dotColor: 'bg-blue-600' },
    { id: 'shoulders', dotColor: 'bg-purple-500' },
    { id: 'biceps', dotColor: 'bg-cyan-500' },
    { id: 'triceps', dotColor: 'bg-orange-500' },
    { id: 'legs', dotColor: 'bg-emerald-500' },
    { id: 'core', dotColor: 'bg-rose-500' }
  ]

  const isFiltered = selectedMuscle !== 'all' || searchQuery.trim() !== ''

  return (
    <div className="glass-panel rounded-2xl p-4 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
      {/* Muscle Filter Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
        <div className="p-2 rounded-xl bg-blue-50 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 mr-1 shrink-0 border border-blue-100 dark:border-cyan-500/20">
          <Filter className="w-4 h-4" />
        </div>

        {muscleItems.map(({ id, dotColor }) => {
          const isActive = selectedMuscle === id
          return (
            <button
              key={id}
              onClick={() => onMuscleChange(id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25 border border-blue-600 dark:bg-cyan-500/25 dark:text-cyan-200 dark:border-cyan-500/50'
                  : 'bg-white dark:bg-gray-800/60 text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-gray-700/60 border border-slate-200/80 dark:border-gray-800 shadow-sm'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-white' : dotColor}`} />
              <span>{t(`filter.muscles.${id}`)}</span>
            </button>
          )
        })}
      </div>

      {/* Search Input & Reset */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="relative flex-1 md:w-64">
          <Search className="w-4 h-4 text-slate-400 dark:text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('filter.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-white dark:bg-gray-900/80 border border-slate-200 dark:border-gray-800 rounded-xl text-xs text-slate-800 dark:text-gray-100 placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 dark:focus:border-cyan-500/50 shadow-sm transition-colors"
          />
        </div>

        {isFiltered && (
          <button
            onClick={onReset}
            className="p-2 rounded-xl bg-slate-100 dark:bg-gray-800/80 hover:bg-slate-200 dark:hover:bg-gray-700 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-200 border border-slate-200 dark:border-transparent transition-colors"
            title={t('filter.resetFilters')}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
