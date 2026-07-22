import os
import glob
import sqlite3
from datetime import datetime, timezone

# Muscle mapping (GymUp mainMuscleWorked -> slug & Russian name)
MUSCLE_MAP = {
    1: {'slug': 'neck', 'name': 'Шея'},
    2: {'slug': 'back', 'name': 'Спина / Трапеции'},
    3: {'slug': 'shoulders', 'name': 'Плечи'},
    4: {'slug': 'chest', 'name': 'Грудь'},
    5: {'slug': 'back', 'name': 'Спина / Широчайшие'},
    6: {'slug': 'biceps', 'name': 'Бицепс'},
    7: {'slug': 'triceps', 'name': 'Трицепс'},
    8: {'slug': 'forearms', 'name': 'Предплечья'},
    9: {'slug': 'core', 'name': 'Пресс'},
    10: {'slug': 'core', 'name': 'Поясница'},
    11: {'slug': 'legs', 'name': 'Ягодицы / Бицепс бедра'},
    12: {'slug': 'legs', 'name': 'Бедра'},
    13: {'slug': 'neck', 'name': 'Шея'},
    14: {'slug': 'legs', 'name': 'Квадрицепс / Ноги'},
    16: {'slug': 'legs', 'name': 'Икры'},
    17: {'slug': 'legs', 'name': 'Бицепс бедра'},
}

# Standard GymUp exercise ID catalog overrides for built-in IDs < 1000
BUILTIN_EXERCISES = {
    39: {'name': 'Подъемы на носки стоя', 'muscle': 'legs'},
    40: {'name': 'Подъемы на носки сидя', 'muscle': 'legs'},
    47: {'name': 'Подъемы на носки в тренажере', 'muscle': 'legs'},
    54: {'name': 'Сгибание рук со штангой стоя', 'muscle': 'biceps'},
    61: {'name': 'Сгибание рук с гантелями стоя', 'muscle': 'biceps'},
    66: {'name': 'Сгибание рук на скамье Скотта', 'muscle': 'biceps'},
    72: {'name': 'Сгибание рук с гантелями "Молот"', 'muscle': 'biceps'},
    75: {'name': 'Сгибание рук с гантелями сидя', 'muscle': 'biceps'},
    78: {'name': 'Сгибание рук с гантелями на наклонной скамье', 'muscle': 'biceps'},
    84: {'name': 'Сгибание рук в блоке (кроссовер)', 'muscle': 'biceps'},
    97: {'name': 'Сгибание рук в тренажере', 'muscle': 'biceps'},
    105: {'name': 'Жим штанги лежа', 'muscle': 'chest'},
    107: {'name': 'Жим штанги на наклонной скамье', 'muscle': 'chest'},
    121: {'name': 'Жим гантелей лежа', 'muscle': 'chest'},
    123: {'name': 'Жим гантелей на наклонной скамье', 'muscle': 'chest'},
    124: {'name': 'Жим гантелей головой вниз', 'muscle': 'chest'},
    128: {'name': 'Отжимания от пола', 'muscle': 'chest'},
    140: {'name': 'Сведение гантелей лежа (разводка)', 'muscle': 'chest'},
    150: {'name': 'Сведение рук в тренажере (Pec-Deck)', 'muscle': 'chest'},
    151: {'name': 'Сведение рук в тренажере', 'muscle': 'chest'},
    154: {'name': 'Кроссовер (сведение рук в блоке)', 'muscle': 'chest'},
    161: {'name': 'Сгибание ног лежа в тренажере', 'muscle': 'legs'},
    165: {'name': 'Румынская тяга со штангой', 'muscle': 'legs'},
    166: {'name': 'Сгибание ног сидя в тренажере', 'muscle': 'legs'},
    180: {'name': 'Приседания со штангой на плечах', 'muscle': 'legs'},
    190: {'name': 'Разгибание ног в тренажере', 'muscle': 'legs'},
    191: {'name': 'Жим ногами в тренажере', 'muscle': 'legs'},
    202: {'name': 'Гакк-приседания в тренажере', 'muscle': 'legs'},
    220: {'name': 'Выпады со штангой', 'muscle': 'legs'},
    222: {'name': 'Выпады с гантелями', 'muscle': 'legs'},
    227: {'name': 'Зашагивания на платформу', 'muscle': 'legs'},
    264: {'name': 'Приседания в тренажере Смита', 'muscle': 'legs'},
    268: {'name': 'Становая тяга в тренажере Смита', 'muscle': 'core'},
    288: {'name': 'Приседания со штангой', 'muscle': 'legs'},
    289: {'name': 'Жим штанги стоя (Армейский жим)', 'muscle': 'shoulders'},
    291: {'name': 'Жим штанги сидя', 'muscle': 'shoulders'},
    294: {'name': 'Жим гантелей сидя', 'muscle': 'shoulders'},
    300: {'name': 'Жим Арнольда с гантелями', 'muscle': 'shoulders'},
    316: {'name': 'Махи гантелями в стороны', 'muscle': 'shoulders'},
    318: {'name': 'Отведение руки в блоке в сторону', 'muscle': 'shoulders'},
    336: {'name': 'Разведение гантелей в наклоне (задняя дельта)', 'muscle': 'shoulders'},
    343: {'name': 'Жим от плеч в тренажере (Shoulder Press)', 'muscle': 'shoulders'},
    369: {'name': 'Сгибание запястий со штангой', 'muscle': 'forearms'},
    373: {'name': 'Сгибание запястий с гантелями', 'muscle': 'forearms'},
    396: {'name': 'Подъем ног в висе', 'muscle': 'core'},
    397: {'name': 'Подъем коленей в висе / брусьях', 'muscle': 'core'},
    413: {'name': 'Планка', 'muscle': 'core'},
    427: {'name': 'Скручивания на полу / римском стуле', 'muscle': 'core'},
    428: {'name': 'Скручивания в тренажере на пресс', 'muscle': 'core'},
    430: {'name': 'Скручивания в блоке ("Молитва")', 'muscle': 'core'},
    431: {'name': 'Скручивания на пресс (Crunches)', 'muscle': 'core'},
    454: {'name': 'Гиперекстензия с гантелью', 'muscle': 'core'},
    461: {'name': 'Гиперекстензия со штангой / диском', 'muscle': 'core'},
    463: {'name': 'Становая тяга со штангой', 'muscle': 'back'},
    468: {'name': 'Тяга блока к груди узким хватом', 'muscle': 'back'},
    472: {'name': 'Тяга рычажная в тренажере', 'muscle': 'back'},
    475: {'name': 'Тяга гантели одной рукой в наклоне', 'muscle': 'back'},
    476: {'name': 'Тяга штанги в наклоне', 'muscle': 'back'},
    479: {'name': 'Жим штанги узким хватом', 'muscle': 'triceps'},
    498: {'name': 'Отжимания на брусьях (Dips)', 'muscle': 'triceps'},
    509: {'name': 'Разгибание рук на трицепс в блоке (Pushdown)', 'muscle': 'triceps'},
    510: {'name': 'Разгибание рук с канатом в блоке', 'muscle': 'triceps'},
    524: {'name': 'Французский жим из-за головы в блоке', 'muscle': 'triceps'},
    531: {'name': 'Французский жим с гантелью из-за головы', 'muscle': 'triceps'},
    542: {'name': 'Подтягивания на перекладине (Pull-ups)', 'muscle': 'back'},
    544: {'name': 'Подтягивания широким хватом', 'muscle': 'back'},
    556: {'name': 'Тяга верхнего блока к груди (Lat Pulldown)', 'muscle': 'back'},
    557: {'name': 'Тяга верхнего блока широким хватом', 'muscle': 'back'},
    558: {'name': 'Тяга верхнего блока обратным хватом', 'muscle': 'back'},
    559: {'name': 'Тяга верхнего блока параллельным хватом', 'muscle': 'back'},
    560: {'name': 'Тяга горизонтального блока к поясу (Seated Row)', 'muscle': 'back'},
}


def ms_to_iso(ms):
    if not ms or ms <= 0:
        return None
    dt = datetime.fromtimestamp(ms / 1000.0, tz=timezone.utc)
    return dt.strftime('%Y-%m-%dT%H:%M:%SZ')


def ms_to_date(ms):
    if not ms or ms <= 0:
        return None
    dt = datetime.fromtimestamp(ms / 1000.0, tz=timezone.utc)
    return dt.strftime('%Y-%m-%d')


def calculate_e1rm(weight, reps):
    if weight <= 0 or reps <= 0:
        return 0.0
    if reps == 1:
        return float(weight)
    if reps <= 12:
        return round(weight * (1.0 + reps / 30.0), 1)
    return round(float(weight), 1)


def get_exercise_metadata(c_db, th_id):
    row = c_db.execute("SELECT _id, name, mainMuscleWorked, otherMuscles, equipment FROM th_exercise WHERE _id=?", (th_id,)).fetchone()
    if not row:
        return {
            'id': f"ex_{th_id}",
            'name': f"Упражнение #{th_id}",
            'muscleGroup': 'core',
            'isCustom': False
        }
    
    _id, db_name, main_m, other_m, equip = row
    
    if db_name and db_name.strip() and db_name.strip() != '':
        clean_name = db_name.strip()
        m_slug = MUSCLE_MAP.get(main_m, {}).get('slug', 'core') if main_m else 'core'
        return {
            'id': f"ex_{th_id}",
            'name': clean_name,
            'muscleGroup': m_slug,
            'isCustom': _id >= 1000
        }
    
    if th_id in BUILTIN_EXERCISES:
        info = BUILTIN_EXERCISES[th_id]
        return {
            'id': f"ex_{th_id}",
            'name': info['name'],
            'muscleGroup': info['muscle'],
            'isCustom': False
        }
    
    m_slug = MUSCLE_MAP.get(main_m, {}).get('slug', 'core') if main_m else 'core'
    m_name = MUSCLE_MAP.get(main_m, {}).get('name', 'Упражнение') if main_m else 'Упражнение'
    return {
        'id': f"ex_{th_id}",
        'name': f"{m_name} #{th_id}",
        'muscleGroup': m_slug,
        'isCustom': False
    }


def classify_session(muscle_split):
    push_val = muscle_split.get('chest', 0) + muscle_split.get('shoulders', 0) + muscle_split.get('triceps', 0)
    pull_val = muscle_split.get('back', 0) + muscle_split.get('biceps', 0)
    legs_val = muscle_split.get('legs', 0)
    arms_val = muscle_split.get('biceps', 0) + muscle_split.get('triceps', 0)
    core_val = muscle_split.get('core', 0)
    
    if legs_val >= 0.55:
        return "Legs", round(float(legs_val), 2)
    if push_val >= 0.55:
        return "Push", round(float(push_val), 2)
    if pull_val >= 0.55:
        return "Pull", round(float(pull_val), 2)
    if (push_val + pull_val) >= 0.75 and legs_val < 0.15:
        return "Upper", round(float(push_val + pull_val), 2)
    if arms_val >= 0.50:
        return "Arm Day", round(float(arms_val), 2)
    if core_val >= 0.60:
        return "Core/Abs", round(float(core_val), 2)
    if push_val >= 0.20 and pull_val >= 0.20 and legs_val >= 0.20:
        return "Full Body", 0.85
    
    return "Custom / Mixed", 0.60


def parse_all_gymup_databases(data_dir):
    all_db_paths = sorted(glob.glob(os.path.join(data_dir, '**/*.db'), recursive=True))
    
    # Take the latest 30 database backups (which cover 100% of unique sessions)
    db_paths = all_db_paths[-30:] if len(all_db_paths) > 30 else all_db_paths
    print(f"[parse_gymup] Processing {len(db_paths)} key .db backup files (from total {len(all_db_paths)}).")
    
    sessions_by_start = {}
    db_exercise_catalog = {}
    removed_duplicates_count = 0
    
    for db_path in db_paths:
        conn = sqlite3.connect(db_path)
        c = conn.cursor()
        
        tr_cols = [col[1] for col in c.execute("PRAGMA table_info('training')").fetchall()]
        name_col = "t.name" if "name" in tr_cols else "NULL as name"
        landmark_col = "t.landmark" if "landmark" in tr_cols else "NULL as landmark"
        comment_col = "t.comment" if "comment" in tr_cols else "NULL as comment"
        hard_col = "t.hard_sense" if "hard_sense" in tr_cols else "NULL as hard_sense"
        
        # Single efficient JOIN query per DB file
        query = f"""
            SELECT 
                t._id as tr_id, t.startDateTime, t.finishDateTime, {name_col}, {landmark_col}, {comment_col}, {hard_col},
                w._id as w_id, w.th_exercise_id, w.comment as w_comm, w.order_num as w_order,
                s._id as s_id, s.weight, s.reps, s.time, s.distance, s.hard_sense as s_hard, s.finishDateTime as s_finish, s.comment as s_comm
            FROM training t
            JOIN workout w ON w.training_id = t._id
            LEFT JOIN set_ s ON s.workout_id = w._id
            WHERE t.startDateTime IS NOT NULL AND t.startDateTime > 0 AND w.th_exercise_id IS NOT NULL
            ORDER BY t.startDateTime ASC, w.order_num ASC, w._id ASC, s._id ASC
        """
        
        try:
            rows = c.execute(query).fetchall()
        except sqlite3.Error as e:
            conn.close()
            continue
            
        conn.close()
        
        # Group rows by training -> workout -> sets
        db_trainings = {}
        for r in rows:
            tr_id, start_ms, finish_ms, name, landmark, comment, hard_sense, w_id, th_id, w_comm, w_order, s_id, weight, reps, s_time, s_dist, s_hard, s_finish, s_comm = r
            
            if start_ms not in db_trainings:
                db_trainings[start_ms] = {
                    'start_ms': start_ms,
                    'finish_ms': finish_ms,
                    'name': name,
                    'landmark': landmark,
                    'comment': comment,
                    'hard_sense': hard_sense,
                    'workouts': {}
                }
            
            tr_entry = db_trainings[start_ms]
            if w_id not in tr_entry['workouts']:
                tr_entry['workouts'][w_id] = {
                    'w_id': w_id,
                    'th_id': th_id,
                    'w_comm': w_comm,
                    'w_order': w_order,
                    'sets': []
                }
            
            if s_id is not None:
                tr_entry['workouts'][w_id]['sets'].append({
                    's_id': s_id,
                    'weight': weight,
                    'reps': reps,
                    's_time': s_time,
                    's_dist': s_dist,
                    's_hard': s_hard,
                    's_finish': s_finish,
                    's_comm': s_comm
                })

        # Process grouped trainings
        for start_ms, tr_entry in db_trainings.items():
            if start_ms in sessions_by_start:
                removed_duplicates_count += 1
                
            parsed_exercises = []
            muscle_tonnage = {}
            total_session_tonnage = 0.0
            total_session_sets = 0
            total_session_reps = 0
            
            for w_id, w_entry in tr_entry['workouts'].items():
                th_id = w_entry['th_id']
                if th_id not in db_exercise_catalog:
                    # fetch meta from single sqlite connection if needed
                    c_temp = sqlite3.connect(db_path).cursor()
                    db_exercise_catalog[th_id] = get_exercise_metadata(c_temp, th_id)
                    c_temp.connection.close()
                    
                ex_meta = db_exercise_catalog[th_id]
                sets = w_entry['sets']
                
                parsed_sets = []
                ex_max_weight = 0.0
                ex_tonnage = 0.0
                ex_working_sets = 0
                best_set_str = "0×0"
                best_set_e1rm = 0.0
                
                max_w_in_ex = max([s['weight'] for s in sets if s['weight'] is not None and s['weight'] > 0] or [0.0])
                
                for idx, s in enumerate(sets):
                    weight = float(s['weight']) if (s['weight'] is not None and s['weight'] >= 0) else 0.0
                    reps = int(s['reps']) if (s['reps'] is not None and s['reps'] >= 0) else 0
                    
                    is_warmup = False
                    if max_w_in_ex >= 20.0 and weight > 0 and weight < 0.55 * max_w_in_ex and idx < 2:
                        is_warmup = True
                        
                    set_obj = {
                        'order': idx + 1,
                        'weight': weight,
                        'reps': reps,
                        'isWarmup': is_warmup,
                        'time': s['s_time'],
                        'distance': s['s_dist'],
                        'comment': s['s_comm'] or None
                    }
                    parsed_sets.append(set_obj)
                    
                    if not is_warmup:
                        set_tonnage = weight * reps
                        ex_tonnage += set_tonnage
                        ex_working_sets += 1
                        total_session_sets += 1
                        total_session_reps += reps
                        
                        if weight > ex_max_weight:
                            ex_max_weight = weight
                        
                        e1rm = calculate_e1rm(weight, reps)
                        if e1rm > best_set_e1rm:
                            best_set_e1rm = e1rm
                            best_set_str = f"{weight:g}×{reps}"
                            
                if ex_working_sets == 0 and len(parsed_sets) > 0:
                    for ps in parsed_sets:
                        ps['isWarmup'] = False
                        w_kg = ps['weight']
                        r_cnt = ps['reps']
                        ex_tonnage += w_kg * r_cnt
                        ex_working_sets += 1
                        total_session_sets += 1
                        total_session_reps += r_cnt
                        if w_kg > ex_max_weight:
                            ex_max_weight = w_kg
                        e1rm = calculate_e1rm(w_kg, r_cnt)
                        if e1rm > best_set_e1rm:
                            best_set_e1rm = e1rm
                            best_set_str = f"{w_kg:g}×{r_cnt}"

                total_session_tonnage += ex_tonnage
                m_group = ex_meta['muscleGroup']
                muscle_tonnage[m_group] = muscle_tonnage.get(m_group, 0.0) + ex_tonnage
                
                parsed_exercises.append({
                    'exerciseId': ex_meta['id'],
                    'name': ex_meta['name'],
                    'muscleGroup': ex_meta['muscleGroup'],
                    'sets': parsed_sets,
                    'metrics': {
                        'tonnage': round(ex_tonnage, 1),
                        'maxWeight': round(ex_max_weight, 1),
                        'bestSet': best_set_str,
                        'e1rm': round(best_set_e1rm, 1),
                        'workingSets': ex_working_sets
                    }
                })

            muscle_split = {}
            if total_session_tonnage > 0:
                for mg, ton in muscle_tonnage.items():
                    muscle_split[mg] = round(ton / total_session_tonnage, 3)
            else:
                total_m_sets = sum(len(ex['sets']) for ex in parsed_exercises)
                if total_m_sets > 0:
                    for ex in parsed_exercises:
                        mg = ex['muscleGroup']
                        muscle_split[mg] = muscle_split.get(mg, 0.0) + len(ex['sets']) / total_m_sets
                    for mg in muscle_split:
                        muscle_split[mg] = round(muscle_split[mg], 3)

            label, confidence = classify_session(muscle_split)
            finish_ms = tr_entry['finish_ms']
            duration_min = 0
            if finish_ms and start_ms and finish_ms > start_ms:
                duration_min = int(round((finish_ms - start_ms) / (1000.0 * 60.0)))
                if duration_min > 300:
                    duration_min = 90
            
            sess_title = tr_entry['name'] or tr_entry['landmark'] or label
            
            session_obj = {
                'id': f"sess_{start_ms}",
                'date': ms_to_date(start_ms),
                'startedAt': ms_to_iso(start_ms),
                'finishedAt': ms_to_iso(finish_ms),
                'durationMin': duration_min,
                'totalTonnage': round(total_session_tonnage, 1),
                'totalSets': total_session_sets,
                'totalReps': total_session_reps,
                'muscleSplit': muscle_split,
                'sessionLabel': label,
                'sessionLabelConfidence': confidence,
                'sessionTitle': sess_title,
                'hardSense': tr_entry['hard_sense'],
                'comment': tr_entry['comment'] or None,
                'isTonnagePR': False,
                'exercises': parsed_exercises
            }
            
            sessions_by_start[start_ms] = session_obj

    sorted_sessions = [sessions_by_start[k] for k in sorted(sessions_by_start.keys())]
    print(f"[parse_gymup] Total unique sessions after dedup: {len(sorted_sessions)}")
    print(f"[parse_gymup] Total duplicate session overwrites: {removed_duplicates_count}")
    
    exercise_list = []
    for ex_id, meta in sorted(db_exercise_catalog.items()):
        exercise_list.append({
            'id': meta['id'],
            'rawId': ex_id,
            'name': meta['name'],
            'muscleGroup': meta['muscleGroup'],
            'isCustom': meta['isCustom']
        })
    
    return sorted_sessions, exercise_list, removed_duplicates_count
