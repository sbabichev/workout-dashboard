import React from 'react'
import { Dumbbell, Calendar, AlertTriangle, Globe, Languages } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'

export default function Header({ meta, quality, activeTab, onTabChange }) {
  const { language, setLanguage, t } = useLanguage()

  const tabs = [
    { id: 'latest', label: t('header.tabs.latest') },
    { id: '7d', label: t('header.tabs.7d') },
    { id: 'month', label: t('header.tabs.month') },
    { id: 'year', label: t('header.tabs.year') },
    { id: 'allTime', label: t('header.tabs.allTime') },
  ]

  const hasQualityWarning = quality && quality.flags && quality.flags.length > 0

  return (
    <header className="glass-panel sticky top-0 z-30 border-b border-gray-800/80 bg-[#0B0F19]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo & Meta */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white tracking-tight">{t('header.title')}</h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 font-medium border border-cyan-500/20">
                  {t('header.version')}
                </span>
              </div>
              <p className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-gray-500" />
                <span>{meta.firstSession} — {meta.lastSession}</span>
                <span className="text-gray-600">•</span>
                <span className="text-cyan-400 font-medium">
                  {t('header.sessions', { count: meta.sessionCount })}
                </span>
              </p>
            </div>
          </div>

          {/* Controls: Nav Tabs & Language Switcher */}
          <div className="flex items-center gap-3 overflow-x-auto max-w-full">
            {/* Primary Nav Tabs */}
            <nav className="flex items-center bg-gray-900/80 p-1.5 rounded-xl border border-gray-800/80 self-start md:self-auto overflow-x-auto">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20'
                        : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </nav>

            {/* Language Switcher */}
            <div className="flex items-center bg-gray-900/80 p-1 rounded-xl border border-gray-800/80 shrink-0">
              <button
                onClick={() => setLanguage('en')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                }`}
                title="Switch to English"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>EN</span>
              </button>
              <button
                onClick={() => setLanguage('ru')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  language === 'ru'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/50'
                }`}
                title="Переключить на русский"
              >
                <Languages className="w-3.5 h-3.5" />
                <span>RU</span>
              </button>
            </div>
          </div>

          {/* Quality Indicator Badge */}
          {hasQualityWarning && (
            <div className="hidden xl:flex items-center gap-2 text-xs bg-amber-500/10 text-amber-400 px-3 py-1.5 rounded-lg border border-amber-500/20">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{t('header.qualityWarning', { count: quality.flags.length })}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
