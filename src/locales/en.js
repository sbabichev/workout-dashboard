export const en = {
  header: {
    brandSubtitle: 'FULLLIFE · COMMAND CENTER',
    title: 'GymUp Analytics',
    version: 'Dashboard v1.0',
    sessions: '{count} sessions',
    theme: {
      light: 'Light',
      dark: 'Dark'
    },
    tabs: {
      latest: 'Latest',
      '7d': '7 Days',
      month: 'Month',
      year: 'Year',
      allTime: 'All Time'
    },
    qualityWarning: 'Data Quality ({count} notes)'
  },
  filter: {
    muscles: {
      all: 'All Muscles',
      chest: 'Chest',
      back: 'Back',
      shoulders: 'Shoulders',
      biceps: 'Biceps',
      triceps: 'Triceps',
      legs: 'Legs',
      core: 'Core / Abs'
    },
    searchPlaceholder: 'Search exercise...',
    resetFilters: 'Reset filters'
  },
  kpi: {
    latest: {
      sessionTonnage: 'Session Tonnage',
      tonnageRecord: 'Tonnage Record!',
      kg: 'kg',
      strengthProgress: 'Strength Growth',
      exercisesUp: 'exercises ↑',
      strengthSub: 'Max weight or e1RM increase',
      volumeProgress: 'Volume Growth',
      volumeSub: 'Sets & reps increase',
      sessionVolume: 'Session Volume',
      sets: 'sets',
      min: 'min',
      typeLabel: 'Type:'
    },
    periods: {
      workouts: 'Workouts',
      sessions: 'sessions',
      periodTonnage: 'Period Tonnage',
      lifetimeTonnage: 'Lifetime Tonnage',
      total: 'total',
      avgTonnage: 'Avg Tonnage',
      perSession: 'per session',
      recordsPR: 'Records (PR)',
      totalPR: 'total PRs',
      
      // 7d
      sessions7d: 'Sessions (7d)',
      last7days: 'last 7 days',
      tonnage7d: 'Tonnage (7d)',
      restDays: 'Rest Days',
      daysWithoutLoad: 'days off',

      // month
      frequency: 'Frequency',
      sessionsPerWeek: 'sessions / week',
      monthTonnage: 'Month Tonnage',
      currentMonth: 'current month',
      totalSessions: 'Total Sessions',
      inMonth: 'this month',
      monthPR: 'Month PRs',
      newRecords: 'new records',

      // year
      yearlySessions: 'Yearly Sessions',
      workoutsCount: 'workouts',
      yearTonnage: 'Year Tonnage',
      forYear: 'in a year',
      yearlyRecords: 'Yearly Records',
      newPRs: 'new PRs',

      // allTime
      yearsInGym: 'Years in Gym',
      experience: 'years exp',
      history5y: '5-year history',
      avgFrequency: 'Avg Frequency',
      allTimeSessionsPerWeek: 'sessions / wk overall',
      allRecords: 'Total Records',
      personalRecords: 'personal records'
    }
  },
  charts: {
    tonnage: {
      title: 'Tonnage Dynamics',
      allTimeSub: 'Monthly volume over full history',
      periodSub: 'Volume trends for selected period',
      badge: 'Recharts Volume Trend',
      tooltipTonnage: 'Tonnage:',
      tooltipSessions: 'Sessions:',
      tooltipSets: 'Sets:',
      kg: 'kg'
    },
    muscleBalance: {
      title: 'Muscle Group Balance',
      imbalanceAlert: 'Push/Pull Imbalance',
      muscles: {
        chest: 'Chest',
        back: 'Back',
        shoulders: 'Shoulders',
        biceps: 'Biceps',
        triceps: 'Triceps',
        legs: 'Legs',
        core: 'Core / Lower Back'
      }
    }
  },
  insights: {
    title: 'Insights & Trends',
    autoAnalysesCount: '{count} auto-analyses',
    severity: {
      success: 'success',
      highlight: 'highlight',
      warning: 'warning',
      info: 'info'
    }
  },
  heatmap: {
    title: 'Activity Calendar',
    daysCount: '365 days ({year})',
    less: 'Less',
    more: 'More',
    rest: 'rest',
    kg: 'kg'
  },
  quality: {
    title: 'Data Quality Audit',
    duplicatesRemoved: 'Duplicates on Merge',
    records: 'records',
    bodyweightShare: 'Bodyweight-only share',
    maxGapDays: 'Max gap between workouts',
    days: 'days',
    outliers: 'Anomalies / Outliers',
    findings: 'findings'
  },
  sessions: {
    title: 'Workout History',
    foundCount: '{count} sessions found',
    searchPlaceholder: 'Search by date or exercise...',
    pageOf: 'Page {page} of {totalPages}',
    prev: 'Previous',
    next: 'Next',
    min: 'min',
    kg: 'kg'
  },
  workout: {
    sessionLabel: 'Session #{id}',
    selectSession: 'Select session:',
    min: 'minutes',
    kg: 'kg',
    diffEngine: {
      title: 'Progress Analysis (Diff Engine)',
      comparedTo: 'Compared to similar session on {date} ({title})',
      matchScore: 'Match score: {score}%',
      status: {
        progress_strength: 'Strength +',
        progress_volume: 'Volume +',
        deload: 'Deload',
        regress: 'Regress',
        neutral: 'Neutral'
      },
      nextSessionTargets: 'Targets for Next Workout',
      target: 'Target:',
      reps: 'reps',
      disclaimer: '* Heuristic calculation based on your history, not medical or professional coaching advice.'
    },
    exercisesInSession: 'Session Exercises ({count})',
    tonnage: 'Tonnage:',
    max: 'Max:'
  },
  exerciseModal: {
    totalCompleted: 'Completed total: {count} times in history',
    maxWeight: 'Max Weight',
    bestE1RM: 'Best e1RM',
    sessionsCount: 'Sessions',
    workouts: 'workouts',
    strengthProgressTitle: 'Strength Progress (Max Weight & e1RM)',
    historyTitle: 'Set History ({count})',
    bestSet: 'Best set:',
    tonnage: 'Tonnage:',
    maxWeightLabel: 'Max Weight (kg)',
    e1rmLabel: 'e1RM (kg)',
    kg: 'kg'
  }
}
