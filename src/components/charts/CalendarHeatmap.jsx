import React, { useState } from 'react'
import { Flame } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function CalendarHeatmap({ sessions }) {
  const { language, t } = useLanguage()
  const locale = language === 'ru' ? 'ru-RU' : 'en-US'
  const unitKg = t('heatmap.kg')
  const restText = t('heatmap.rest')

  // Map sessions date -> tonnage & count
  const dateMap = {}
  sessions.forEach(s => {
    dateMap[s.date] = (dateMap[s.date] || 0) + s.totalTonnage
  })

  // Available years in dataset
  const years = [2026, 2025, 2024, 2023, 2022, 2021, 2020]
  const [selectedYear, setSelectedYear] = useState(2026)

  // Generate grid for selected year (52 weeks x 7 days)
  const startDate = new Date(`${selectedYear}-01-01`)
  const endDate = new Date(`${selectedYear}-12-31`)
  
  const days = []
  let curr = new Date(startDate)
  
  while (curr <= endDate) {
    const dStr = curr.toISOString().split('T')[0]
    const ton = dateMap[dStr] || 0
    
    let level = 0
    if (ton > 0 && ton < 5000) level = 1
    else if (ton >= 5000 && ton < 12000) level = 2
    else if (ton >= 12000 && ton < 20000) level = 3
    else if (ton >= 20000) level = 4

    days.push({
      date: dStr,
      tonnage: ton,
      level: level
    })
    curr.setDate(curr.getDate() + 1)
  }

  return (
    <div className="glass-panel p-5 rounded-2xl mb-6 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-500 dark:text-amber-400" />
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">{t('heatmap.title')}</h3>
        </div>

        {/* Year Selectors */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
          {years.map(y => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                selectedYear === y
                  ? 'bg-blue-600 dark:bg-cyan-500 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-gray-800/80 text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-200 hover:bg-slate-200'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto pb-2 scrollbar-none">
        <div className="inline-grid grid-rows-7 grid-flow-col gap-1.5 min-w-[700px]">
          {days.map((d) => (
            <div
              key={d.date}
              className={`w-3.5 h-3.5 rounded-sm transition-transform hover:scale-125 cursor-pointer heat-${d.level}`}
              title={`${d.date}: ${d.tonnage > 0 ? `${d.tonnage.toLocaleString(locale)} ${unitKg}` : restText}`}
            />
          ))}
        </div>
      </div>

      {/* Heatmap Legend */}
      <div className="flex items-center justify-between mt-3 text-xs text-slate-500 dark:text-gray-400 font-medium">
        <span>{t('heatmap.daysCount', { year: selectedYear })}</span>
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 dark:text-gray-500">{t('heatmap.less')}</span>
          <div className="w-3 h-3 rounded-sm heat-0" />
          <div className="w-3 h-3 rounded-sm heat-1" />
          <div className="w-3 h-3 rounded-sm heat-2" />
          <div className="w-3 h-3 rounded-sm heat-3" />
          <div className="w-3 h-3 rounded-sm heat-4" />
          <span className="text-slate-400 dark:text-gray-500">{t('heatmap.more')}</span>
        </div>
      </div>
    </div>
  )
}
