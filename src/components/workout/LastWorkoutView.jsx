import React, { useState } from 'react'
import { Calendar, Dumbbell, Lightbulb, ChevronRight } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function LastWorkoutView({ dataset, onSelectExercise, onSelectSession }) {
  const { language, t } = useLanguage()
  const locale = language === 'ru' ? 'ru-RU' : 'en-US'
  const unitKg = t('workout.kg')
  const unitMin = t('workout.min')

  const { diffs, sessions } = dataset
  const [selectedSessionId, setSelectedSessionId] = useState(sessions[sessions.length - 1]?.id)

  const activeSess = sessions.find(s => s.id === selectedSessionId) || sessions[sessions.length - 1]
  const isLatest = activeSess.id === sessions[sessions.length - 1]?.id

  return (
    <div className="space-y-6">
      {/* Session Header & Picker */}
      <div className="glass-panel p-5 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-bold uppercase tracking-wider border border-cyan-500/20">
              {activeSess.sessionLabel}
            </span>
            <span className="text-xs text-gray-400 font-medium">#{activeSess.id}</span>
          </div>
          <h2 className="text-xl font-extrabold text-white mt-1">{activeSess.sessionTitle}</h2>
          <p className="text-xs text-gray-400 flex items-center gap-2 mt-1">
            <Calendar className="w-3.5 h-3.5 text-gray-500" />
            <span>{activeSess.date}</span>
            <span>•</span>
            <span>{activeSess.durationMin} {unitMin}</span>
            <span>•</span>
            <span className="text-white font-semibold">{activeSess.totalTonnage.toLocaleString(locale)} {unitKg}</span>
          </p>
        </div>

        {/* Session Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-gray-400 font-medium">{t('workout.selectSession')}</label>
          <select
            value={activeSess.id}
            onChange={(e) => setSelectedSessionId(e.target.value)}
            className="bg-gray-900 border border-gray-800 text-xs text-gray-200 rounded-xl px-3 py-2 focus:outline-none focus:border-cyan-500"
          >
            {sessions.slice(-30).reverse().map(s => (
              <option key={s.id} value={s.id}>
                {s.date} — {s.sessionTitle} ({s.totalTonnage} {unitKg})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Diff Engine Comparison Grid */}
      {diffs && isLatest && (
        <div className="glass-panel p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">{t('workout.diffEngine.title')}</h3>
              <p className="text-xs text-gray-400 mt-0.5">
                {t('workout.diffEngine.comparedTo', { date: diffs.matchedSessionDate, title: diffs.matchedSessionTitle })}
              </p>
            </div>
            <span className="text-xs px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
              {t('workout.diffEngine.matchScore', { score: Math.round(diffs.matchScore * 100) })}
            </span>
          </div>

          {/* Diffs List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
            {diffs.exerciseDiffs.map(diff => {
              let badgeColor = 'bg-gray-800 text-gray-300'
              if (diff.status === 'progress_strength') badgeColor = 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
              else if (diff.status === 'progress_volume') badgeColor = 'bg-cyan-500/10 text-cyan-400 border-cyan-500/30'
              else if (diff.status === 'deload') badgeColor = 'bg-amber-500/10 text-amber-400 border-amber-500/30'
              else if (diff.status === 'regress') badgeColor = 'bg-rose-500/10 text-rose-400 border-rose-500/30'

              const statusText = t(`workout.diffEngine.status.${diff.status}`) || diff.tagLabel

              return (
                <div
                  key={diff.exerciseId}
                  onClick={() => onSelectExercise(diff.exerciseId)}
                  className="p-3.5 rounded-xl bg-gray-900/80 border border-gray-800 hover:border-cyan-500/50 cursor-pointer transition-all flex items-start justify-between gap-3 group"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                        {diff.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">{diff.detailStr}</p>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border whitespace-nowrap ${badgeColor}`}>
                    {statusText}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Next Session Hints ("На следующую") */}
          {diffs.nextSessionHints && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-cyan-950/40 to-blue-950/40 border border-cyan-500/30">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb className="w-5 h-5 text-amber-400 shrink-0" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">{t('workout.diffEngine.nextSessionTargets')}</h4>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {diffs.nextSessionHints.map(hint => (
                  <div key={hint.exerciseId} className="p-3 rounded-lg bg-gray-900/90 border border-gray-800 text-xs">
                    <p className="font-bold text-cyan-300">{hint.name}</p>
                    <p className="text-gray-400 mt-1">
                      {t('workout.diffEngine.target')} <span className="text-white font-semibold">{hint.targetWeight} {unitKg}</span> × {hint.targetReps} {t('workout.diffEngine.reps')}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1 italic">{hint.note}</p>
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-gray-500 mt-3 italic text-center">
                {t('workout.diffEngine.disclaimer')}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Exercises Table of the Session */}
      <div className="glass-panel p-5 rounded-2xl">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
          {t('workout.exercisesInSession', { count: activeSess.exercises.length })}
        </h3>
        <div className="space-y-4">
          {activeSess.exercises.map((ex, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-gray-900/70 border border-gray-800 hover:border-gray-700 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  onClick={() => onSelectExercise(ex.exerciseId)}
                  className="cursor-pointer group flex items-center gap-2"
                >
                  <h4 className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">{ex.name}</h4>
                  <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="text-gray-400">{t('workout.tonnage')} <span className="text-white font-semibold">{ex.metrics.tonnage} {unitKg}</span></span>
                  <span className="text-gray-400">{t('workout.max')} <span className="text-cyan-400 font-semibold">{ex.metrics.maxWeight} {unitKg}</span></span>
                </div>
              </div>

              {/* Sets Grid */}
              <div className="flex flex-wrap gap-2">
                {ex.sets.map((set, sIdx) => (
                  <div
                    key={sIdx}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                      set.isWarmup
                        ? 'bg-gray-900 text-gray-500 border-gray-800/80 line-through'
                        : 'bg-gray-800/90 text-gray-200 border-gray-700/80'
                    }`}
                  >
                    <span className="text-gray-500 text-[10px]">#{set.order}</span>
                    <span>{set.weight}{unitKg}</span>
                    <span className="text-gray-500">×</span>
                    <span className="text-cyan-300">{set.reps}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
