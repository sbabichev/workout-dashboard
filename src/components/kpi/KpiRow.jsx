import React from 'react'
import { Dumbbell, Trophy, TrendingUp, Zap, Clock, Activity, Award } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function KpiRow({ activeTab, dataset }) {
  const { language, t } = useLanguage()
  const locale = language === 'ru' ? 'ru-RU' : 'en-US'
  const unitKg = t('kpi.latest.kg')

  const { aggregates, diffs, sessions } = dataset
  const { allTime, byMonth, byYear } = aggregates
  
  const latestSess = sessions[sessions.length - 1]

  if (activeTab === 'latest' && diffs) {
    const { summary } = diffs
    const sessTonnage = latestSess.totalTonnage
    const isPR = latestSess.isTonnagePR

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Card 1: Session Tonnage */}
        <div className="glass-panel p-5 rounded-2xl relative overflow-hidden transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">
              {t('kpi.latest.sessionTonnage')}
            </span>
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400">
              <Dumbbell className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {sessTonnage.toLocaleString(locale)}
            </span>
            <span className="text-sm font-semibold text-slate-500 dark:text-gray-400">{unitKg}</span>
          </div>
          {isPR && (
            <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-200 dark:border-amber-500/20">
              <Trophy className="w-3 h-3" /> {t('kpi.latest.tonnageRecord')}
            </span>
          )}
        </div>

        {/* Card 2: Strength Progress */}
        <div className="glass-panel p-5 rounded-2xl transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">
              {t('kpi.latest.strengthProgress')}
            </span>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400">{summary.strengthProgressCount}</span>
            <span className="text-xs text-slate-500 dark:text-gray-400">{t('kpi.latest.exercisesUp')}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-gray-500 mt-2">{t('kpi.latest.strengthSub')}</p>
        </div>

        {/* Card 3: Volume Progress */}
        <div className="glass-panel p-5 rounded-2xl transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">
              {t('kpi.latest.volumeProgress')}
            </span>
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-blue-600 dark:text-blue-400">{summary.volumeProgressCount}</span>
            <span className="text-xs text-slate-500 dark:text-gray-400">{t('kpi.latest.exercisesUp')}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-gray-500 mt-2">{t('kpi.latest.volumeSub')}</p>
        </div>

        {/* Card 4: Duration & Sets */}
        <div className="glass-panel p-5 rounded-2xl transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">
              {t('kpi.latest.sessionVolume')}
            </span>
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-3">
            <div>
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{latestSess.totalSets}</span>
              <span className="text-xs text-slate-500 dark:text-gray-400 ml-1">{t('kpi.latest.sets')}</span>
            </div>
            <div className="text-slate-300 dark:text-gray-600">•</div>
            <div>
              <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{latestSess.durationMin}</span>
              <span className="text-xs text-slate-500 dark:text-gray-400 ml-1">{t('kpi.latest.min')}</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-gray-500 mt-2">
            {t('kpi.latest.typeLabel')} <span className="text-purple-600 dark:text-purple-300 font-semibold">{latestSess.sessionLabel}</span>
          </p>
        </div>
      </div>
    )
  }

  // Cards for Period tabs (7d, month, year, allTime)
  let card1 = { label: t('kpi.periods.workouts'), val: sessions.length, sub: t('kpi.periods.sessions') }
  let card2 = { label: t('kpi.periods.periodTonnage'), val: allTime.lifetimeTonnage.toLocaleString(locale) + ' ' + unitKg, sub: t('kpi.periods.total') }
  let card3 = { label: t('kpi.periods.avgTonnage'), val: '0 ' + unitKg, sub: t('kpi.periods.perSession') }
  let card4 = { label: t('kpi.periods.recordsPR'), val: allTime.totalPRs, sub: t('kpi.periods.totalPR') }

  if (activeTab === '7d') {
    const cutoff = new Date(Date.now() - 7 * 24 * 3600 * 1000).toISOString().split('T')[0]
    const s7 = sessions.filter(s => s.date >= cutoff)
    const ton7 = s7.reduce((a, b) => a + b.totalTonnage, 0)
    card1 = { label: t('kpi.periods.sessions7d'), val: s7.length, sub: t('kpi.periods.last7days') }
    card2 = { label: t('kpi.periods.tonnage7d'), val: ton7.toLocaleString(locale) + ' ' + unitKg, sub: t('kpi.periods.total') }
    card3 = { label: t('kpi.periods.avgTonnage'), val: (s7.length > 0 ? Math.round(ton7 / s7.length).toLocaleString(locale) : '0') + ' ' + unitKg, sub: t('kpi.periods.perSession') }
    card4 = { label: t('kpi.periods.restDays'), val: (7 - s7.length), sub: t('kpi.periods.daysWithoutLoad') }
  } else if (activeTab === 'month') {
    const lastMonth = byMonth[byMonth.length - 1] || {}
    card1 = { label: t('kpi.periods.frequency'), val: lastMonth.sessionsPerWeek || 0, sub: t('kpi.periods.sessionsPerWeek') }
    card2 = { label: t('kpi.periods.monthTonnage'), val: (lastMonth.totalTonnage || 0).toLocaleString(locale) + ' ' + unitKg, sub: lastMonth.vsPrevPeriod ? `${lastMonth.vsPrevPeriod.tonnageDiffPct >= 0 ? '+' : ''}${lastMonth.vsPrevPeriod.tonnageDiffPct}% MoM` : t('kpi.periods.currentMonth') }
    card3 = { label: t('kpi.periods.totalSessions'), val: lastMonth.sessionCount || 0, sub: t('kpi.periods.inMonth') }
    card4 = { label: t('kpi.periods.monthPR'), val: lastMonth.prCount || 0, sub: t('kpi.periods.newRecords') }
  } else if (activeTab === 'year') {
    const lastYear = byYear[byYear.length - 1] || {}
    card1 = { label: t('kpi.periods.yearlySessions'), val: lastYear.sessionCount || 0, sub: t('kpi.periods.workoutsCount') }
    card2 = { label: t('kpi.periods.yearTonnage'), val: (lastYear.totalTonnage || 0).toLocaleString(locale) + ' ' + unitKg, sub: lastYear.vsPrevPeriod ? `${lastYear.vsPrevPeriod.tonnageDiffPct >= 0 ? '+' : ''}${lastYear.vsPrevPeriod.tonnageDiffPct}% YoY` : t('kpi.periods.forYear') }
    card3 = { label: t('kpi.periods.avgTonnage'), val: (lastYear.avgTonnage || 0).toLocaleString(locale) + ' ' + unitKg, sub: t('kpi.periods.perSession') }
    card4 = { label: t('kpi.periods.yearlyRecords'), val: lastYear.prCount || 0, sub: t('kpi.periods.newPRs') }
  } else if (activeTab === 'allTime') {
    card1 = { label: t('kpi.periods.yearsInGym'), val: allTime.yearsInGym, sub: t('kpi.periods.experience') }
    card2 = { label: t('kpi.periods.lifetimeTonnage'), val: allTime.lifetimeTonnage.toLocaleString(locale) + ' ' + unitKg, sub: t('kpi.periods.history5y') }
    card3 = { label: t('kpi.periods.avgFrequency'), val: allTime.avgSessionsPerWeek, sub: t('kpi.periods.allTimeSessionsPerWeek') }
    card4 = { label: t('kpi.periods.allRecords'), val: allTime.totalPRs, sub: t('kpi.periods.personalRecords') }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="glass-panel p-5 rounded-2xl transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">{card1.label}</span>
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400">
            <Zap className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{card1.val}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-gray-500 mt-2">{card1.sub}</p>
      </div>

      <div className="glass-panel p-5 rounded-2xl transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">{card2.label}</span>
          <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Dumbbell className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{card2.val}</span>
        </div>
        <p className="text-xs text-blue-600 dark:text-cyan-400 font-semibold mt-2">{card2.sub}</p>
      </div>

      <div className="glass-panel p-5 rounded-2xl transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">{card3.label}</span>
          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Activity className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">{card3.val}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-gray-500 mt-2">{card3.sub}</p>
      </div>

      <div className="glass-panel p-5 rounded-2xl transition-colors">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500 dark:text-gray-400 uppercase tracking-wider">{card4.label}</span>
          <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Award className="w-5 h-5" />
          </div>
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-amber-600 dark:text-amber-400 tracking-tight">{card4.val}</span>
        </div>
        <p className="text-xs text-slate-500 dark:text-gray-500 mt-2">{card4.sub}</p>
      </div>
    </div>
  )
}
