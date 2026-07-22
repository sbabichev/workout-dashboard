import React from 'react'
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'

export default function TonnageChart({ activeTab, dataset, selectedMuscle }) {
  const { language, t } = useLanguage()
  const { theme } = useTheme()
  const locale = language === 'ru' ? 'ru-RU' : 'en-US'
  const unitKg = t('charts.tonnage.kg')

  const { aggregates, sessions } = dataset
  const { byWeek, byMonth } = aggregates

  // Prepare chart data based on active tab
  let chartData = []
  let xKey = 'period'

  if (activeTab === '7d' || activeTab === 'latest') {
    const recent = sessions.slice(-14)
    chartData = recent.map(s => ({
      period: s.date.slice(5),
      tonnage: s.totalTonnage,
      sets: s.totalSets,
      title: s.sessionTitle
    }))
  } else if (activeTab === 'month') {
    chartData = byWeek.slice(-12).map(w => ({
      period: w.period,
      tonnage: w.totalTonnage,
      sessions: w.sessionCount,
      prs: w.prCount
    }))
  } else if (activeTab === 'year') {
    chartData = byMonth.slice(-12).map(m => ({
      period: m.period,
      tonnage: m.totalTonnage,
      sessions: m.sessionCount,
      prs: m.prCount
    }))
  } else if (activeTab === 'allTime') {
    chartData = byMonth.map(m => ({
      period: m.period,
      tonnage: m.totalTonnage,
      sessions: m.sessionCount
    }))
  }

  const gridColor = theme === 'dark' ? '#1F2937' : '#E2E8F0'
  const axisColor = theme === 'dark' ? '#6B7280' : '#64748B'

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-gray-700/80 shadow-2xl text-xs bg-white/95 dark:bg-gray-900/95">
          <p className="font-bold text-slate-800 dark:text-gray-200 mb-1">{label}</p>
          <div className="space-y-1">
            <p className="text-blue-600 dark:text-cyan-400 font-semibold">
              {t('charts.tonnage.tooltipTonnage')}{' '}
              <span className="text-slate-900 dark:text-white font-extrabold">{data.tonnage.toLocaleString(locale)} {unitKg}</span>
            </p>
            {data.sessions !== undefined && (
              <p className="text-slate-500 dark:text-gray-400">
                {t('charts.tonnage.tooltipSessions')}{' '}
                <span className="text-slate-800 dark:text-gray-200 font-medium">{data.sessions}</span>
              </p>
            )}
            {data.sets !== undefined && (
              <p className="text-slate-500 dark:text-gray-400">
                {t('charts.tonnage.tooltipSets')}{' '}
                <span className="text-slate-800 dark:text-gray-200 font-medium">{data.sets}</span>
              </p>
            )}
          </div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="glass-panel p-5 rounded-2xl mb-6 transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">{t('charts.tonnage.title')}</h3>
          <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
            {activeTab === 'allTime' ? t('charts.tonnage.allTimeSub') : t('charts.tonnage.periodSub')}
          </p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 border border-blue-200 dark:bg-cyan-500/10 dark:text-cyan-400 dark:border-cyan-500/20">
          {t('charts.tonnage.badge')}
        </span>
      </div>

      <div className="h-64 sm:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="tonnageGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={theme === 'dark' ? '#06B6D4' : '#2563EB'} stopOpacity={0.4} />
                <stop offset="95%" stopColor={theme === 'dark' ? '#3B82F6' : '#3B82F6'} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
            <XAxis
              dataKey={xKey}
              stroke={axisColor}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={axisColor}
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => (v >= 1000 ? `${Math.round(v / 1000)}k` : v)}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="tonnage"
              stroke={theme === 'dark' ? '#06B6D4' : '#2563EB'}
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#tonnageGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
