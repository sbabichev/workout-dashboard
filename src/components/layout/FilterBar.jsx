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

  const muscleKeys = ['all', 'chest', 'back', 'shoulders', 'biceps', 'triceps', 'legs', 'core']

  const isFiltered = selectedMuscle !== 'all' || searchQuery.trim() !== ''

  return (
    <div className="glass-panel rounded-2xl p-4 mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
      {/* Muscle Filter Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
        <Filter className="w-4 h-4 text-cyan-400 mr-1 shrink-0" />
        {muscleKeys.map((id) => {
          const isActive = selectedMuscle === id
          return (
            <button
              key={id}
              onClick={() => onMuscleChange(id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'bg-gray-800/60 text-gray-400 hover:text-gray-200 hover:bg-gray-700/60 border border-transparent'
              }`}
            >
              {t(`filter.muscles.${id}`)}
            </button>
          )
        })}
      </div>

      {/* Search Input & Reset */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1 md:w-64">
          <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('filter.searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-gray-900/80 border border-gray-800 rounded-xl text-xs text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
          />
        </div>

        {isFiltered && (
          <button
            onClick={onReset}
            className="p-2 rounded-xl bg-gray-800/80 hover:bg-gray-700 text-gray-400 hover:text-gray-200 transition-colors"
            title={t('filter.resetFilters')}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
