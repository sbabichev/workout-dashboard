import math

def calculate_muscle_similarity(split1, split2):
    all_muscles = set(split1.keys()).union(set(split2.keys()))
    if not all_muscles:
        return 1.0
    dot = sum(split1.get(m, 0.0) * split2.get(m, 0.0) for m in all_muscles)
    norm1 = math.sqrt(sum(v*v for v in split1.values()))
    norm2 = math.sqrt(sum(v*v for v in split2.values()))
    if norm1 == 0 or norm2 == 0:
        return 0.0
    return dot / (norm1 * norm2)


def find_best_similar_session(target_sess, candidate_sessions):
    if not candidate_sessions:
        return None, 0.0
    
    target_ex_ids = set(ex['exerciseId'] for ex in target_sess['exercises'])
    target_split = target_sess['muscleSplit']
    
    best_match = None
    best_score = 0.0
    
    for cand in candidate_sessions:
        if cand['id'] == target_sess['id']:
            continue
        
        cand_ex_ids = set(ex['exerciseId'] for ex in cand['exercises'])
        cand_split = cand['muscleSplit']
        
        # Jaccard index
        union_ids = target_ex_ids.union(cand_ex_ids)
        inter_ids = target_ex_ids.intersection(cand_ex_ids)
        jaccard = len(inter_ids) / len(union_ids) if union_ids else 0.0
        
        # Muscle split similarity
        m_sim = calculate_muscle_similarity(target_split, cand_split)
        
        score = 0.65 * jaccard + 0.35 * m_sim
        
        if score > best_score:
            best_score = score
            best_match = cand
    
    if best_score >= 0.35:
        return best_match, round(best_score, 2)
    return None, 0.0


def compare_sessions(target_sess, previous_sessions):
    # Filter only sessions prior to target session
    candidates = [s for s in previous_sessions if s['date'] < target_sess['date'] or (s['date'] == target_sess['date'] and s['id'] != target_sess['id'])]
    matched_sess, score = find_best_similar_session(target_sess, candidates)
    
    if not matched_sess:
        return {
            'targetSessionId': target_sess['id'],
            'matchedSessionId': None,
            'matchScore': 0.0,
            'comparisonMode': 'vs previous similar',
            'summary': {
                'strengthProgressCount': 0,
                'volumeProgressCount': 0,
                'deloadCount': 0,
                'regressCount': 0,
                'noBaseCount': len(target_sess['exercises'])
            },
            'exerciseDiffs': [
                {
                    'exerciseId': ex['exerciseId'],
                    'name': ex['name'],
                    'muscleGroup': ex['muscleGroup'],
                    'currentMax': ex['metrics']['maxWeight'],
                    'prevMax': 0,
                    'currentTonnage': ex['metrics']['tonnage'],
                    'prevTonnage': 0,
                    'status': 'no_base',
                    'tagLabel': '⚪ Без базы',
                    'detailStr': 'Первая сессия или новое упражнение'
                }
                for ex in target_sess['exercises']
            ],
            'nextSessionHints': generate_next_session_hints(target_sess, None)
        }
    
    # Map matched session exercises
    prev_ex_map = {ex['exerciseId']: ex for ex in matched_sess['exercises']}
    
    exercise_diffs = []
    str_prog_cnt = 0
    vol_prog_cnt = 0
    deload_cnt = 0
    regress_cnt = 0
    no_base_cnt = 0
    
    for ex in target_sess['exercises']:
        ex_id = ex['exerciseId']
        cur_max = ex['metrics']['maxWeight']
        cur_ton = ex['metrics']['tonnage']
        cur_e1rm = ex['metrics']['e1rm']
        
        if ex_id in prev_ex_map:
            prev_ex = prev_ex_map[ex_id]
            prev_max = prev_ex['metrics']['maxWeight']
            prev_ton = prev_ex['metrics']['tonnage']
            prev_e1rm = prev_ex['metrics']['e1rm']
            
            # Compare metrics
            max_diff_pct = round(((cur_max - prev_max) / prev_max) * 100, 1) if prev_max > 0 else 0
            ton_diff_pct = round(((cur_ton - prev_ton) / prev_ton) * 100, 1) if prev_ton > 0 else 0
            e1rm_diff_pct = round(((cur_e1rm - prev_e1rm) / prev_e1rm) * 100, 1) if prev_e1rm > 0 else 0
            
            if cur_max > prev_max or e1rm_diff_pct >= 2.0:
                status = 'progress_strength'
                tag_label = '🟢 Сила ↑'
                detail_str = f"Макс. вес {cur_max:g}кг ({'+' if max_diff_pct>=0 else ''}{max_diff_pct}%), e1RM {cur_e1rm:g}кг"
                str_prog_cnt += 1
            elif cur_ton > prev_ton and max_diff_pct >= -2.0:
                status = 'progress_volume'
                tag_label = '🟢 Объём ↑'
                detail_str = f"Тоннаж {cur_ton:g}кг ({'+' if ton_diff_pct>=0 else ''}{ton_diff_pct}%)"
                vol_prog_cnt += 1
            elif max_diff_pct < -5.0 and ton_diff_pct < -10.0:
                # Check if entire session tonnage dropped > 20% (conscious deload)
                if target_sess['totalTonnage'] < 0.80 * matched_sess['totalTonnage']:
                    status = 'deload'
                    tag_label = '🟡 Разгрузка'
                    detail_str = f"Запланированное снижение интенсивности ({max_diff_pct}%)"
                    deload_cnt += 1
                else:
                    status = 'regress'
                    tag_label = '🔴 Регресс'
                    detail_str = f"Снижение силовых/объёма ({max_diff_pct}%)"
                    regress_cnt += 1
            else:
                status = 'progress_volume'
                tag_label = '🟢 Стабильно'
                detail_str = f"Вес {cur_max:g}кг, тоннаж {cur_ton:g}кг (без изменений)"
                vol_prog_cnt += 1
        else:
            status = 'no_base'
            tag_label = '⚪ Без базы'
            detail_str = 'Отсутствует в сравниваемой сессии'
            prev_max = 0
            prev_ton = 0
            no_base_cnt += 1
            
        exercise_diffs.append({
            'exerciseId': ex_id,
            'name': ex['name'],
            'muscleGroup': ex['muscleGroup'],
            'currentMax': cur_max,
            'prevMax': prev_max,
            'currentTonnage': cur_ton,
            'prevTonnage': prev_ton,
            'status': status,
            'tagLabel': tag_label,
            'detailStr': detail_str
        })

    return {
        'targetSessionId': target_sess['id'],
        'matchedSessionId': matched_sess['id'],
        'matchedSessionDate': matched_sess['date'],
        'matchedSessionTitle': matched_sess['sessionTitle'],
        'matchScore': score,
        'comparisonMode': 'vs previous similar',
        'summary': {
            'strengthProgressCount': str_prog_cnt,
            'volumeProgressCount': vol_prog_cnt,
            'deloadCount': deload_cnt,
            'regressCount': regress_cnt,
            'noBaseCount': no_base_cnt
        },
        'exerciseDiffs': exercise_diffs,
        'nextSessionHints': generate_next_session_hints(target_sess, matched_sess)
    }


def generate_next_session_hints(target_sess, matched_sess):
    hints = []
    
    for ex in target_sess['exercises']:
        ex_id = ex['exerciseId']
        ex_name = ex['name']
        cur_max = ex['metrics']['maxWeight']
        best_set = ex['metrics']['bestSet']
        
        # Parse weight & reps from bestSet "80x8"
        if cur_max > 0:
            target_w = cur_max
            target_r = "8-10"
            
            # Simple heuristic progression
            if cur_max >= 50.0:
                suggested_w = round(cur_max * 1.025, 1) # +2.5%
            elif cur_max > 0:
                suggested_w = round(cur_max + 1.0, 1)
            else:
                suggested_w = cur_max
                
            note = f"Закрепить результат {cur_max:g}кг или попробовать {suggested_w:g}кг на {target_r} повторов."
        else:
            suggested_w = 0
            target_r = "12-15"
            note = "Собственный вес: работа над качеством и контролем движения."
            
        hints.append({
            'exerciseId': ex_id,
            'name': ex_name,
            'currentBestSet': best_set,
            'targetWeight': suggested_w,
            'targetReps': target_r,
            'note': note
        })
    
    return hints
