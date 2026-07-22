export const ru = {
  header: {
    brandSubtitle: 'FULLLIFE · КОМАНДНЫЙ ЦЕНТР',
    title: 'GymUp Analytics',
    version: 'Дашборд v1.0',
    sessions: '{count} сессий',
    theme: {
      light: 'Светлая',
      dark: 'Тёмная'
    },
    tabs: {
      latest: 'Последняя',
      '7d': '7 дней',
      month: 'Месяц',
      year: 'Год',
      allTime: 'Всё время'
    },
    qualityWarning: 'Качество данных ({count} заметки)'
  },
  filter: {
    muscles: {
      all: 'Все мышцы',
      chest: 'Грудь',
      back: 'Спина',
      shoulders: 'Плечи',
      biceps: 'Бицепс',
      triceps: 'Трицепс',
      legs: 'Ноги',
      core: 'Пресс / Кор'
    },
    searchPlaceholder: 'Поиск упражнения...',
    resetFilters: 'Сбросить фильтры'
  },
  kpi: {
    latest: {
      sessionTonnage: 'Тоннаж сессии',
      tonnageRecord: 'Рекорд тоннажа!',
      kg: 'кг',
      strengthProgress: 'Рост силы',
      exercisesUp: 'упражнений ↑',
      strengthSub: 'Рост max weight или e1RM',
      volumeProgress: 'Рост объёма',
      volumeSub: 'Прирост подходов и повторов',
      sessionVolume: 'Объём сессии',
      sets: 'сетов',
      min: 'мин',
      typeLabel: 'Тип:'
    },
    periods: {
      workouts: 'Тренировок',
      sessions: 'сессий',
      periodTonnage: 'Тоннаж периода',
      lifetimeTonnage: 'Lifetime Тоннаж',
      total: 'суммарно',
      avgTonnage: 'Средний тоннаж',
      perSession: 'за сессию',
      recordsPR: 'Рекорды (PR)',
      totalPR: 'всего PR',

      // 7d
      sessions7d: 'Сессий (7д)',
      last7days: 'за последние 7 дней',
      tonnage7d: 'Тоннаж (7д)',
      restDays: 'Дни отдыха',
      daysWithoutLoad: 'дней без нагрузки',

      // month
      frequency: 'Частота',
      sessionsPerWeek: 'сессий / неделю',
      monthTonnage: 'Тоннаж месяца',
      currentMonth: 'текущий месяц',
      totalSessions: 'Всего сессий',
      inMonth: 'за месяц',
      monthPR: 'PR месяца',
      newRecords: 'новых рекордов',

      // year
      yearlySessions: 'Сессий за год',
      workoutsCount: 'тренировок',
      yearTonnage: 'Тоннаж года',
      forYear: 'за год',
      yearlyRecords: 'Рекордов за год',
      newPRs: 'новых PR',

      // allTime
      yearsInGym: 'Лет в зале',
      experience: 'опыта',
      history5y: 'за 5 лет истории',
      avgFrequency: 'Средняя частота',
      allTimeSessionsPerWeek: 'сессий / нед за всё время',
      allRecords: 'Всего рекордов',
      personalRecords: 'личных рекордов'
    }
  },
  charts: {
    tonnage: {
      title: 'Динамика тоннажа',
      allTimeSub: 'Объём по месяцам за всю историю',
      periodSub: 'Тренды нагрузки за выбранный период',
      badge: 'Recharts Volume Trend',
      tooltipTonnage: 'Тоннаж:',
      tooltipSessions: 'Сессий:',
      tooltipSets: 'Подходов:',
      kg: 'кг'
    },
    muscleBalance: {
      title: 'Баланс мышечных групп',
      imbalanceAlert: 'Дисбаланс Push/Pull',
      muscles: {
        chest: 'Грудь',
        back: 'Спина',
        shoulders: 'Плечи',
        biceps: 'Бицепс',
        triceps: 'Трицепс',
        legs: 'Ноги',
        core: 'Пресс / Поясница'
      }
    }
  },
  insights: {
    title: 'Инсайты и тренды',
    autoAnalysesCount: '{count} авто-анализа',
    severity: {
      success: 'успех',
      highlight: 'важное',
      warning: 'внимание',
      info: 'инфо'
    }
  },
  heatmap: {
    title: 'Календарь активности',
    daysCount: '365 дней ({year})',
    less: 'Меньше',
    more: 'Больше',
    rest: 'отдых',
    kg: 'кг'
  },
  quality: {
    title: 'Качество данных (Data Quality Audit)',
    duplicatesRemoved: 'Дубликатов при Merge',
    records: 'записей',
    bodyweightShare: 'Доля Bodyweight-only',
    maxGapDays: 'Макс. перерыв между тренировками',
    days: 'дней',
    outliers: 'Аномалии / Outliers',
    findings: 'находок'
  },
  sessions: {
    title: 'История тренировок',
    foundCount: 'Всего найдено {count} сессий',
    searchPlaceholder: 'Поиск по дате или упражнению...',
    pageOf: 'Страница {page} из {totalPages}',
    prev: 'Назад',
    next: 'Вперед',
    min: 'мин',
    kg: 'кг'
  },
  workout: {
    sessionLabel: 'Сессия #{id}',
    selectSession: 'Выбрать сессию:',
    min: 'минут',
    kg: 'кг',
    diffEngine: {
      title: 'Разбор прогресса (Diff Engine)',
      comparedTo: 'Сравнение с похожей сессией от {date} ({title})',
      matchScore: 'Match score: {score}%',
      status: {
        progress_strength: 'Сила +',
        progress_volume: 'Объём +',
        deload: 'Разгрузка',
        regress: 'Спад',
        neutral: 'Нейтрально'
      },
      nextSessionTargets: 'Ориентиры на следующую тренировку',
      target: 'Цель:',
      reps: 'повт',
      disclaimer: '* Эвристический расчет на основе вашей истории, не является врачебной или персональной тренерской рекомендацией.'
    },
    exercisesInSession: 'Упражнения сессии ({count})',
    tonnage: 'Тоннаж:',
    max: 'Макс:'
  },
  exerciseModal: {
    totalCompleted: 'Всего выполнено: {count} раз за всю историю',
    maxWeight: 'Макс. вес',
    bestE1RM: 'Лучший e1RM',
    sessionsCount: 'Сессий',
    workouts: 'тренировок',
    strengthProgressTitle: 'Прогресс силовых (Max Weight & e1RM)',
    historyTitle: 'История подходов ({count})',
    bestSet: 'Лучший сет:',
    tonnage: 'Тоннаж:',
    maxWeightLabel: 'Max Weight (кг)',
    e1rmLabel: 'e1RM (кг)',
    kg: 'кг'
  }
}
