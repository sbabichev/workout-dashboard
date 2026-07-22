import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))

ex_summary = {}

for db in dbs:
    conn = sqlite3.connect(db)
    c = conn.cursor()
    
    rows = c.execute("""
        SELECT w.th_exercise_id, e.name, e.mainMuscleWorked, e.otherMuscles, e.equipment, s.weight, s.reps
        FROM workout w
        JOIN th_exercise e ON w.th_exercise_id = e._id
        LEFT JOIN set_ s ON s.workout_id = w._id
    """).fetchall()
    
    for th_id, name, muscle, other_m, equip, weight, reps in rows:
        if th_id not in ex_summary:
            ex_summary[th_id] = {
                'id': th_id,
                'db_name': name,
                'muscle': muscle,
                'other_m': other_m,
                'equip': equip,
                'count': 0,
                'weights': [],
                'reps': []
            }
        ex_summary[th_id]['count'] += 1
        if weight is not None and weight > 0:
            ex_summary[th_id]['weights'].append(weight)
        if reps is not None and reps > 0:
            ex_summary[th_id]['reps'].append(reps)

print(f"Total used exercise IDs: {len(ex_summary)}")

# Known GymUp standard exercise ID map and fallback generator
# Muscle IDs: 2: Back/Traps, 3: Shoulders, 4: Chest, 5: Lats/Back, 6: Biceps, 7: Triceps, 8: Forearms, 9: Abs, 10: LowerBack, 11: Glutes, 14: Quads, 16: Calves, 17: Hamstrings
# Equip IDs: 1: Bodyweight, 2: Barbell, 3: Dumbbell, 5: Machine, 6: Cable/Block, 7: EZ-bar, 10: Smith Machine

for th_id, info in sorted(ex_summary.items()):
    weights = info['weights']
    reps = info['reps']
    w_min = min(weights) if weights else 0
    w_max = max(weights) if weights else 0
    w_avg = round(sum(weights)/len(weights), 1) if weights else 0
    r_avg = round(sum(reps)/len(reps), 1) if reps else 0
    
    print(f"ID {th_id:<4} | Count: {info['count']:<4} | M:{info['muscle']} (oth:{info['other_m']}) | Eq:{info['equip']} | DBName: {str(info['db_name']):<30} | W_min..max: {w_min}..{w_max} (avg {w_avg}) | R_avg: {r_avg}")
