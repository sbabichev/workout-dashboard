import React, { useState } from 'react'
import { Calendar, Dumbbell, Clock, Search } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function SessionTable({ sessions, onSelectExercise, onSelectSession }) {
  const { language, t } = useLanguage()
  const locale = language === 'ru' ? 'ru-RU' : 'en-US'
  const unitKg = t('sessions.kg')
  const unitMin = t('sessions.min')

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 15

  const filtered = sessions.filter(s => {
    if (!search.trim()) return true
    const q = search.toLowerCase()
    return (
      s.date.includes(q) ||
      s.sessionTitle.toLowerCase().includes(q) ||
      s.sessionLabel.toLowerCase().includes(q) ||
      s.exercises.some(e => e.name.toLowerCase().includes(q))
    )
  }).slice().reverse()

  const totalPages = Math.ceil(filtered.length / pageSize) || 1
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="glass-panel p-5 rounded-2xl mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t('sessions.title')}</h3>
          <p className="text-xs text-gray-400 mt-0.5">{t('sessions.foundCount', { count: filtered.length })}</p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('sessions.searchPlaceholder')}
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="w-full pl-8 pr-3 py-1.5 bg-gray-900 border border-gray-800 rounded-xl text-xs text-gray-200 focus:outline-none focus:border-cyan-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="space-y-3">
        {paginated.map(sess => (
          <div
            key={sess.id}
            className="p-4 rounded-xl bg-gray-900/80 border border-gray-800/80 hover:border-gray-700 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono font-bold text-cyan-400">{sess.date}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 font-semibold border border-cyan-500/20">
                  {sess.sessionLabel}
                </span>
                <h4 className="text-sm font-bold text-white">{sess.sessionTitle}</h4>
              </div>
              
              <div className="flex items-center gap-4 text-xs">
                <span className="text-gray-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gray-500" />
                  {sess.durationMin} {unitMin}
                </span>
                <span className="text-gray-400 flex items-center gap-1">
                  <Dumbbell className="w-3.5 h-3.5 text-gray-500" />
                  <span className="text-white font-bold">{sess.totalTonnage.toLocaleString(locale)} {unitKg}</span>
                </span>
              </div>
            </div>

            {/* Exercise chips */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {sess.exercises.map((ex, idx) => (
                <button
                  key={idx}
                  onClick={() => onSelectExercise(ex.exerciseId)}
                  className="px-2.5 py-1 rounded-lg bg-gray-800/80 hover:bg-gray-700 text-[11px] text-gray-300 hover:text-white transition-colors border border-gray-700/50 flex items-center gap-1"
                >
                  <span>{ex.name}</span>
                  <span className="text-cyan-400 font-mono">({ex.metrics.maxWeight}kg)</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 text-xs text-gray-400">
          <span>{t('sessions.pageOf', { page, totalPages })}</span>
          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 disabled:opacity-40 hover:bg-gray-800 text-gray-200"
            >
              {t('sessions.prev')}
            </button>
            <button
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
              className="px-3 py-1.5 rounded-lg bg-gray-900 border border-gray-800 disabled:opacity-40 hover:bg-gray-800 text-gray-200"
            >
              {t('sessions.next')}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
