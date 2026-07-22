import React from 'react'
import { Dumbbell, Calendar, AlertTriangle, Globe, Languages, Sun, Moon } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { useTheme } from '../../context/ThemeContext.jsx'

export default function Header({ meta, quality, activeTab, onTabChange }) {
  const { language, setLanguage, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  const tabs = [
    { id: 'latest', label: t('header.tabs.latest') },
    { id: '7d', label: t('header.tabs.7d') },
    { id: 'month', label: t('header.tabs.month') },
    { id: 'year', label: t('header.tabs.year') },
    { id: 'allTime', label: t('header.tabs.allTime') },
  ]

  const hasQualityWarning = quality && quality.flags && quality.flags.length > 0

  return (
    <header className="glass-panel sticky top-0 z-30 border-b border-slate-200/80 dark:border-gray-800/80 bg-white/80 dark:bg-[#0B0F19]/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo & Meta */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Dumbbell className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest leading-none mb-1">
                {t('header.brandSubtitle')}
              </p>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-none">
                  {t('header.title')}
                </h1>
                <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600 dark:bg-cyan-500/10 dark:text-cyan-400 font-semibold border border-blue-200 dark:border-cyan-500/20">
                  {t('header.version')}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-gray-400 flex items-center gap-2 mt-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-gray-500" />
                <span>{meta.firstSession} — {meta.lastSession}</span>
                <span className="text-slate-300 dark:text-gray-600">•</span>
                <span className="text-blue-600 dark:text-cyan-400 font-semibold">
                  {t('header.sessions', { count: meta.sessionCount })}
                </span>
              </p>
            </div>
          </div>

          {/* Controls: Nav Tabs, Theme Switcher & Language Switcher */}
          <div className="flex items-center gap-3 overflow-x-auto max-w-full">
            {/* Primary Nav Tabs */}
            <nav className="flex items-center bg-slate-100/90 dark:bg-gray-900/80 p-1.5 rounded-xl border border-slate-200/80 dark:border-gray-800/80 self-start md:self-auto overflow-x-auto">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-blue-600 dark:bg-gradient-to-r dark:from-cyan-500 dark:to-blue-600 text-white shadow-md shadow-blue-500/25'
                        : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-200 hover:bg-slate-200/60 dark:hover:bg-gray-800/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </nav>

            {/* Theme Switcher Toggle */}
            <div className="flex items-center bg-slate-100/90 dark:bg-gray-900/80 p-1 rounded-xl border border-slate-200/80 dark:border-gray-800/80 shrink-0">
              <button
                onClick={toggleTheme}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-white dark:bg-gray-800 text-slate-800 dark:text-amber-400 border border-slate-200 dark:border-gray-700 shadow-sm hover:scale-[1.02]"
                title={theme === 'dark' ? t('header.theme.light') : t('header.theme.dark')}
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
                    <span className="text-gray-200">{t('header.theme.light')}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-4 h-4 text-blue-600" />
                    <span className="text-slate-700">{t('header.theme.dark')}</span>
                  </>
                )}
              </button>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center bg-slate-100/90 dark:bg-gray-900/80 p-1 rounded-xl border border-slate-200/80 dark:border-gray-800/80 shrink-0">
              <button
                onClick={() => setLanguage('en')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  language === 'en'
                    ? 'bg-blue-500/15 text-blue-600 border border-blue-500/30 dark:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/40 shadow-sm'
                    : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-200 hover:bg-slate-200/60 dark:hover:bg-gray-800/50'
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
                    ? 'bg-blue-500/15 text-blue-600 border border-blue-500/30 dark:bg-cyan-500/20 dark:text-cyan-300 dark:border-cyan-500/40 shadow-sm'
                    : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-200 hover:bg-slate-200/60 dark:hover:bg-gray-800/50'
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
            <div className="hidden xl:flex items-center gap-2 text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 px-3 py-1.5 rounded-lg border border-amber-500/20">
              <AlertTriangle className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />
              <span>{t('header.qualityWarning', { count: quality.flags.length })}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
