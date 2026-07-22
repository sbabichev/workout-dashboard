import React, { useState } from 'react'
import Header from './components/layout/Header.jsx'
import FilterBar from './components/layout/FilterBar.jsx'
import KpiRow from './components/kpi/KpiRow.jsx'
import TonnageChart from './components/charts/TonnageChart.jsx'
import CalendarHeatmap from './components/charts/CalendarHeatmap.jsx'
import MuscleBalanceChart from './components/charts/MuscleBalanceChart.jsx'
import InsightsFeed from './components/insights/InsightsFeed.jsx'
import LastWorkoutView from './components/workout/LastWorkoutView.jsx'
import SessionTable from './components/sessions/SessionTable.jsx'
import QualityPanel from './components/quality/QualityPanel.jsx'
import ExerciseDetailModal from './components/exercise/ExerciseDetailModal.jsx'
import { LanguageProvider } from './context/LanguageContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

// Import precalculated dataset
import dataset from './data/workouts.json'

export default function App() {
  const [activeTab, setActiveTab] = useState('latest')
  const [selectedMuscle, setSelectedMuscle] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedExerciseId, setSelectedExerciseId] = useState(null)

  const { meta, quality, aggregates, insights, sessions } = dataset

  // Muscle split for active tab
  let currentMuscleSplit = aggregates.allTime.muscleSplit
  if (activeTab === 'month' && aggregates.byMonth.length > 0) {
    currentMuscleSplit = aggregates.byMonth[aggregates.byMonth.length - 1].muscleSplit
  } else if (activeTab === 'year' && aggregates.byYear.length > 0) {
    currentMuscleSplit = aggregates.byYear[aggregates.byYear.length - 1].muscleSplit
  }

  // Active insights for tab
  const currentInsights = insights[activeTab] || insights.allTime

  // Filter sessions if muscle filter or search active
  const filteredSessions = sessions.filter(s => {
    if (selectedMuscle !== 'all') {
      const frac = s.muscleSplit[selectedMuscle] || 0
      if (frac < 0.1) return false
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      const matchSess = s.sessionTitle.toLowerCase().includes(q) || s.date.includes(q)
      const matchEx = s.exercises.some(e => e.name.toLowerCase().includes(q))
      if (!matchSess && !matchEx) return false
    }
    return true
  })

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-[#F4F6FB] dark:bg-[#0B0F19] text-slate-800 dark:text-gray-100 transition-colors duration-300 pb-16">
        {/* Top Navigation & App Header */}
        <Header
          meta={meta}
          quality={quality}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Main Content Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          
          {/* Global Filter Bar */}
          <FilterBar
            selectedMuscle={selectedMuscle}
            onMuscleChange={setSelectedMuscle}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onReset={() => { setSelectedMuscle('all'); setSearchQuery(''); }}
          />

          {/* Dynamic Metric Cards */}
          <KpiRow activeTab={activeTab} dataset={dataset} />

          {/* Tab Specific Views */}
          {activeTab === 'latest' ? (
            <LastWorkoutView
              dataset={dataset}
              onSelectExercise={setSelectedExerciseId}
            />
          ) : (
            <div className="space-y-6">
              {/* Tonnage Trend Chart */}
              <TonnageChart
                activeTab={activeTab}
                dataset={dataset}
                selectedMuscle={selectedMuscle}
              />

              {/* Grid for Muscle Balance & Insights */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <MuscleBalanceChart muscleSplit={currentMuscleSplit} />
                <InsightsFeed insights={currentInsights} />
              </div>

              {/* Activity Heatmap for period / all-time */}
              <CalendarHeatmap sessions={sessions} />

              {/* Data Quality Panel on All-Time */}
              {activeTab === 'allTime' && (
                <QualityPanel quality={quality} />
              )}

              {/* Session History Table */}
              <SessionTable
                sessions={filteredSessions}
                onSelectExercise={setSelectedExerciseId}
              />
            </div>
          )}
        </main>

        {/* Exercise Deep-Dive Modal */}
        {selectedExerciseId && (
          <ExerciseDetailModal
            exerciseId={selectedExerciseId}
            dataset={dataset}
            onClose={() => setSelectedExerciseId(null)}
          />
        )}
      </div>
    </LanguageProvider>
  </ThemeProvider>
  )
}
