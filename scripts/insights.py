from datetime import datetime, timedelta

def generate_insights(sessions, aggregates):
    by_week = aggregates['byWeek']
    by_month = aggregates['byMonth']
    by_year = aggregates['byYear']
    all_time = aggregates['allTime']
    prs = aggregates['prs']
    
    if not sessions:
        return {'last7d': [], 'month': [], 'year': [], 'allTime': []}
    
    last_sess_date = datetime.strptime(sessions[-1]['date'], '%Y-%m-%d')
    
    # -------------------------------------------------------------
    # 1. Last 7 Days Insights
    # -------------------------------------------------------------
    cutoff_7d = (last_sess_date - timedelta(days=7)).strftime('%Y-%m-%d')
    cutoff_prev_7d = (last_sess_date - timedelta(days=14)).strftime('%Y-%m-%d')
    
    sess_7d = [s for s in sessions if s['date'] > cutoff_7d]
    sess_prev_7d = [s for s in sessions if cutoff_prev_7d < s['date'] <= cutoff_7d]
    
    ton_7d = sum(s['totalTonnage'] for s in sess_7d)
    ton_prev_7d = sum(s['totalTonnage'] for s in sess_prev_7d)
    
    ins_7d = []
    
    if sess_7d:
        diff_pct = round(((ton_7d - ton_prev_7d) / ton_prev_7d) * 100, 1) if ton_prev_7d > 0 else 0
        sev = 'success' if diff_pct >= 0 else 'info'
        ins_7d.append({
            'severity': sev,
            'title': 'Динамика объёма (7 дней)',
            'body': f"Выполнили {len(sess_7d)} тренировки с суммарным тоннажем {ton_7d:,.0f} кг ({'+' if diff_pct>=0 else ''}{diff_pct}% к предыдущей неделе)."
        })
        
        prs_7d = [pr for pr in prs if pr['date'] > cutoff_7d]
        if prs_7d:
            pr_names = ", ".join(set(pr['exerciseName'] for pr in prs_7d[:3]))
            ins_7d.append({
                'severity': 'highlight',
                'title': f"🔥 Серия рекордов ({len(prs_7d)} PR)",
                'body': f"За последние 7 дней установлены новые личные рекорды в: {pr_names}."
            })
    else:
        ins_7d.append({
            'severity': 'warning',
            'title': 'Пауза в тренировках',
            'body': 'За последние 7 дней не зафиксировано ни одной сессии. Рекомендуется плавная вкатывающая тренировка.'
        })

    # -------------------------------------------------------------
    # 2. Month Insights
    # -------------------------------------------------------------
    ins_month = []
    if by_month:
        cur_m = by_month[-1]
        sess_per_wk = cur_m['sessionsPerWeek']
        ins_month.append({
            'severity': 'info',
            'title': 'Регулярность тренировок',
            'body': f"За текущий месяц выполнено {cur_m['sessionCount']} сессий (в среднем {sess_per_wk} тренировки в неделю)."
        })
        
        if 'vsPrevPeriod' in cur_m:
            diff_m = cur_m['vsPrevPeriod']['tonnageDiffPct']
            sev_m = 'success' if diff_m >= 0 else 'info'
            ins_month.append({
                'severity': sev_m,
                'title': 'Объём месяца к прошлому месяцу',
                'body': f"Тоннаж за месяц составил {cur_m['totalTonnage']:,.0f} кг ({'+' if diff_m>=0 else ''}{diff_m}% по сравнению с прошлым месяцем)."
            })
            
        # Muscle imbalance check for month
        m_split = cur_m['muscleSplit']
        chest_pct = m_split.get('chest', 0) * 100
        back_pct = m_split.get('back', 0) * 100
        if chest_pct > 35 and back_pct < 20:
            ins_month.append({
                'severity': 'warning',
                'title': 'Баланс мышц: Перекос в сторону Push',
                'body': f"В этом месяце акцент на грудь составил {chest_pct:.0f}%, а на спину всего {back_pct:.0f}%. Добавьте тяговых движений."
            })
        elif back_pct > 40 and chest_pct < 15:
            ins_month.append({
                'severity': 'info',
                'title': 'Акцент на спину',
                'body': f"Доминирующий фокус на спину ({back_pct:.0f}% тоннажа). Грудь занимает {chest_pct:.0f}%."
            })

    # -------------------------------------------------------------
    # 3. Year Insights
    # -------------------------------------------------------------
    ins_year = []
    if by_year:
        cur_y = by_year[-1]
        ins_year.append({
            'severity': 'success',
            'title': f"Итоги {cur_y['period']} года",
            'body': f"Проведено {cur_y['sessionCount']} тренировок. Суммарно поднято {cur_y['totalTonnage']:,.0f} кг ({cur_y['totalSets']} подходов)."
        })
        
        if 'vsPrevPeriod' in cur_y:
            yoy = cur_y['vsPrevPeriod']['tonnageDiffPct']
            ins_year.append({
                'severity': 'highlight',
                'title': 'YoY Динамика (Год к году)',
                'body': f"Годовой тоннаж изменился на {'+' if yoy>=0 else ''}{yoy}% относительно предыдущего года."
            })
            
        prs_y = cur_y['prCount']
        if prs_y > 0:
            ins_year.append({
                'severity': 'highlight',
                'title': f"Рекорды года ({prs_y} PR)",
                'body': f"За текущий год зафиксировано {prs_y} новых личных рекордов!"
            })

    # -------------------------------------------------------------
    # 4. All-Time Insights
    # -------------------------------------------------------------
    ins_all = []
    ins_all.append({
        'severity': 'highlight',
        'title': f"🏆 Опыт в зале: {all_time['yearsInGym']} года",
        'body': f"За всю историю проведено {all_time['totalSessions']} тренировок и поднято {all_time['lifetimeTonnage']:,.0f} кг тоннажа ({all_time['totalPRs']} рекордов)."
    })
    
    if all_time.get('bestMonth'):
        bm = all_time['bestMonth']
        ins_all.append({
            'severity': 'success',
            'title': 'Лучший месяц за всю историю',
            'body': f"Самый продуктивный месяц: {bm['period']} с тоннажем {bm['tonnage']:,.0f} кг."
        })
        
    avg_wk = all_time['avgSessionsPerWeek']
    ins_all.append({
        'severity': 'info',
        'title': 'Средняя частота тренировок',
        'body': f"Средняя частота за весь период составляет {avg_wk} сессий в неделю."
    })

    return {
        'last7d': ins_7d,
        'month': ins_month,
        'year': ins_year,
        'allTime': ins_all
    }
