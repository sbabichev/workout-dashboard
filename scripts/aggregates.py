from datetime import datetime, timedelta

def compute_aggregates(sessions, exercise_catalog, dup_count=0):
    prs = []
    
    # Tracking running records
    running_ex_max_weight = {}  # ex_id -> {value, date, sessionId}
    running_ex_max_tonnage = {} # ex_id -> {value, date, sessionId}
    running_ex_max_e1rm = {}    # ex_id -> {value, date, sessionId}
    running_session_max_tonnage = 0.0
    
    # Map exercise catalog for fast name lookups
    ex_name_map = {ex['id']: ex['name'] for ex in exercise_catalog}
    
    # Mark PRs chronologically
    for sess in sessions:
        sess_id = sess['id']
        s_date = sess['date']
        sess_tonnage = sess['totalTonnage']
        
        # Session tonnage PR
        if sess_tonnage > running_session_max_tonnage and sess_tonnage > 1000.0:
            if running_session_max_tonnage > 0:
                prs.append({
                    'type': 'session_tonnage',
                    'exerciseId': None,
                    'exerciseName': 'Рекорд сессии (Тоннаж)',
                    'value': sess_tonnage,
                    'unit': 'кг',
                    'date': s_date,
                    'sessionId': sess_id,
                    'previousValue': running_session_max_tonnage,
                    'deltaPct': round(((sess_tonnage - running_session_max_tonnage) / running_session_max_tonnage) * 100, 1)
                })
            running_session_max_tonnage = sess_tonnage
            sess['isTonnagePR'] = True
        
        # Exercise level PRs
        for ex in sess['exercises']:
            ex_id = ex['exerciseId']
            ex_name = ex['name']
            m = ex['metrics']
            w_max = m['maxWeight']
            e_ton = m['tonnage']
            e1rm = m['e1rm']
            
            # Max Weight PR
            if w_max > 0:
                prev_w = running_ex_max_weight.get(ex_id)
                if prev_w is None:
                    running_ex_max_weight[ex_id] = {'value': w_max, 'date': s_date, 'sessionId': sess_id}
                elif w_max > prev_w['value']:
                    prs.append({
                        'type': 'exercise_max_weight',
                        'exerciseId': ex_id,
                        'exerciseName': ex_name,
                        'value': w_max,
                        'unit': 'кг',
                        'date': s_date,
                        'sessionId': sess_id,
                        'previousValue': prev_w['value'],
                        'deltaPct': round(((w_max - prev_w['value']) / prev_w['value']) * 100, 1)
                    })
                    running_ex_max_weight[ex_id] = {'value': w_max, 'date': s_date, 'sessionId': sess_id}
            
            # e1RM PR
            if e1rm > 0:
                prev_e1 = running_ex_max_e1rm.get(ex_id)
                if prev_e1 is None:
                    running_ex_max_e1rm[ex_id] = {'value': e1rm, 'date': s_date, 'sessionId': sess_id}
                elif e1rm > prev_e1['value']:
                    prs.append({
                        'type': 'e1rm',
                        'exerciseId': ex_id,
                        'exerciseName': ex_name,
                        'value': e1rm,
                        'unit': 'кг (e1RM)',
                        'date': s_date,
                        'sessionId': sess_id,
                        'previousValue': prev_e1['value'],
                        'deltaPct': round(((e1rm - prev_e1['value']) / prev_e1['value']) * 100, 1)
                    })
                    running_ex_max_e1rm[ex_id] = {'value': e1rm, 'date': s_date, 'sessionId': sess_id}

    # Group by Week, Month, Year
    by_week_dict = {}
    by_month_dict = {}
    by_year_dict = {}
    
    # Calculate Gaps & Quality
    gaps_over_30d = 0
    max_gap_days = 0
    bodyweight_only_count = 0
    outliers_count = 0
    
    for i in range(len(sessions)):
        sess = sessions[i]
        dt = datetime.strptime(sess['date'], '%Y-%m-%d')
        
        # Check gaps between sessions
        if i > 0:
            prev_dt = datetime.strptime(sessions[i-1]['date'], '%Y-%m-%d')
            gap = (dt - prev_dt).days
            if gap > max_gap_days:
                max_gap_days = gap
            if gap >= 30:
                gaps_over_30d += 1
        
        if sess['totalTonnage'] == 0:
            bodyweight_only_count += 1
        
        # Outlier check: tonnage > 50,000 kg or set weight > 400 kg
        for ex in sess['exercises']:
            for s in ex['sets']:
                if s['weight'] > 400:
                    outliers_count += 1
        
        # Week key YYYY-Www
        iso_year, iso_week, _ = dt.isocalendar()
        week_key = f"{iso_year}-W{iso_week:02d}"
        
        # Month key YYYY-MM
        month_key = dt.strftime('%Y-%m')
        
        # Year key YYYY
        year_key = str(dt.year)
        
        # Helper to aggregate into dict
        def add_to_bucket(b_dict, key):
            if key not in b_dict:
                b_dict[key] = {
                    'key': key,
                    'sessionCount': 0,
                    'totalTonnage': 0.0,
                    'totalSets': 0,
                    'totalReps': 0,
                    'muscleTonnage': {},
                    'exTonnage': {},
                    'dates': []
                }
            b = b_dict[key]
            b['sessionCount'] += 1
            b['totalTonnage'] += sess['totalTonnage']
            b['totalSets'] += sess['totalSets']
            b['totalReps'] += sess['totalReps']
            b['dates'].append(sess['date'])
            
            for mg, frac in sess['muscleSplit'].items():
                b['muscleTonnage'][mg] = b['muscleTonnage'].get(mg, 0.0) + (sess['totalTonnage'] * frac)
            for ex in sess['exercises']:
                ex_id = ex['exerciseId']
                b['exTonnage'][ex_id] = b['exTonnage'].get(ex_id, 0.0) + ex['metrics']['tonnage']

        add_to_bucket(by_week_dict, week_key)
        add_to_bucket(by_month_dict, month_key)
        add_to_bucket(by_year_dict, year_key)

    # Process buckets into sorted arrays
    def finalize_buckets(b_dict, is_month=False, is_year=False):
        res = []
        keys = sorted(b_dict.keys())
        
        for idx, k in enumerate(keys):
            item = b_dict[k]
            tot_ton = round(item['totalTonnage'], 1)
            sess_cnt = item['sessionCount']
            avg_ton = round(tot_ton / sess_cnt, 1) if sess_cnt > 0 else 0
            
            # muscle split
            m_split = {}
            if tot_ton > 0:
                for mg, ton in item['muscleTonnage'].items():
                    m_split[mg] = round(ton / tot_ton, 3)
            
            # top exercises
            sorted_ex = sorted(item['exTonnage'].items(), key=lambda x: x[1], reverse=True)
            top_ex = [{'exerciseId': e[0], 'name': ex_name_map.get(e[0], e[0]), 'tonnage': round(e[1], 1)} for e in sorted_ex[:5]]
            
            # PR count in period
            pr_cnt = sum(1 for pr in prs if (pr['date'] in item['dates']))
            
            out = {
                'period': k,
                'sessionCount': sess_cnt,
                'totalTonnage': tot_ton,
                'avgTonnage': avg_ton,
                'totalSets': item['totalSets'],
                'totalReps': item['totalReps'],
                'muscleSplit': m_split,
                'topExercises': top_ex,
                'prCount': pr_cnt
            }
            
            if is_month:
                # sessions per week estimate
                out['sessionsPerWeek'] = round(sess_cnt / 4.33, 1)
            
            # vs Prev Period
            if idx > 0 and (is_month or is_year):
                prev_item = b_dict[keys[idx-1]]
                prev_ton = prev_item['totalTonnage']
                prev_sess = prev_item['sessionCount']
                
                ton_diff_pct = round(((tot_ton - prev_ton) / prev_ton) * 100, 1) if prev_ton > 0 else 0
                sess_diff_pct = round(((sess_cnt - prev_sess) / prev_sess) * 100, 1) if prev_sess > 0 else 0
                
                out['vsPrevPeriod'] = {
                    'tonnageDiffPct': ton_diff_pct,
                    'sessionDiffPct': sess_diff_pct
                }
            
            res.append(out)
        return res

    by_week_list = finalize_buckets(by_week_dict)
    by_month_list = finalize_buckets(by_month_dict, is_month=True)
    by_year_list = finalize_buckets(by_year_dict, is_year=True)
    
    # Lifetime / AllTime
    total_lifetime_tonnage = round(sum(s['totalTonnage'] for s in sessions), 1)
    total_lifetime_sets = sum(s['totalSets'] for s in sessions)
    total_lifetime_reps = sum(s['totalReps'] for s in sessions)
    
    first_date = sessions[0]['date'] if sessions else "N/A"
    last_date = sessions[-1]['date'] if sessions else "N/A"
    
    days_span = (datetime.strptime(last_date, '%Y-%m-%d') - datetime.strptime(first_date, '%Y-%m-%d')).days if len(sessions) > 1 else 1
    years_in_gym = round(days_span / 365.25, 1)
    avg_sess_per_week = round((len(sessions) / (days_span / 7.0)), 1) if days_span > 0 else 0.0
    
    best_month_item = max(by_month_list, key=lambda x: x['totalTonnage']) if by_month_list else None
    best_year_item = max(by_year_list, key=lambda x: x['totalTonnage']) if by_year_list else None
    
    # Overall muscle split
    overall_muscle_tonnage = {}
    for s in sessions:
        for mg, frac in s['muscleSplit'].items():
            overall_muscle_tonnage[mg] = overall_muscle_tonnage.get(mg, 0.0) + (s['totalTonnage'] * frac)
    
    overall_muscle_split = {}
    if total_lifetime_tonnage > 0:
        for mg, ton in overall_muscle_tonnage.items():
            overall_muscle_split[mg] = round(ton / total_lifetime_tonnage, 3)
            
    all_time = {
        'yearsInGym': years_in_gym,
        'lifetimeTonnage': total_lifetime_tonnage,
        'totalSessions': len(sessions),
        'totalSets': total_lifetime_sets,
        'totalReps': total_lifetime_reps,
        'totalPRs': len(prs),
        'avgSessionsPerWeek': avg_sess_per_week,
        'bestMonth': { 'period': best_month_item['period'], 'tonnage': best_month_item['totalTonnage'] } if best_month_item else None,
        'bestYear': { 'period': best_year_item['period'], 'tonnage': best_year_item['totalTonnage'] } if best_year_item else None,
        'muscleSplit': overall_muscle_split
    }
    
    quality = {
        'totalSessions': len(sessions),
        'duplicateSessionsRemoved': dup_count,
        'bodyweightOnlyCount': bodyweight_only_count,
        'bodyweightSharePct': round((bodyweight_only_count / len(sessions)) * 100, 1) if sessions else 0,
        'maxGapDays': max_gap_days,
        'gapsOver30dCount': gaps_over_30d,
        'outliersCount': outliers_count,
        'flags': []
    }
    
    if gaps_over_30d > 0:
        quality['flags'].append(f"Обнаружено {gaps_over_30d} перерывов в тренировках > 30 дней (макс. {max_gap_days} дней).")
    if bodyweight_only_count > 0:
        quality['flags'].append(f"{bodyweight_only_count} сессий состоят только из упражнений без веса.")

    return {
        'prs': prs,
        'byWeek': by_week_list,
        'byMonth': by_month_list,
        'byYear': by_year_list,
        'allTime': all_time,
        'quality': quality
    }
