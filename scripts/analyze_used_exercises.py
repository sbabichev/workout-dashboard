import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))

# Collect info on all used exercise IDs
ex_info = {}

for db in dbs:
    conn = sqlite3.connect(db)
    c = conn.cursor()
    
    # find all workouts
    rows = c.execute("""
        SELECT w.th_exercise_id, w.comment, e.name, e.mainMuscleWorked, e.equipment, s.weight, s.reps
        FROM workout w
        LEFT JOIN th_exercise e ON w.th_exercise_id = e._id
        LEFT JOIN set_ s ON s.workout_id = w._id
        WHERE w.th_exercise_id IS NOT NULL
    """).fetchall()
    
    for th_id, w_comm, e_name, muscle, equip, weight, reps in rows:
        if th_id not in ex_info:
            ex_info[th_id] = {
                'id': th_id,
                'name': e_name,
                'muscle': muscle,
                'equip': equip,
                'comments': set(),
                'sample_sets': []
            }
        if w_comm:
            ex_info[th_id]['comments'].add(w_comm)
        if weight is not None and len(ex_info[th_id]['sample_sets']) < 5:
            ex_info[th_id]['sample_sets'].append(f"{weight}kg x {reps}")

print(f"Total used exercises: {len(ex_info)}")
for th_id, info in sorted(ex_info.items()):
    name_str = info['name'] if info['name'] else "---"
    comm_str = "; ".join(info['comments']) if info['comments'] else ""
    sets_str = ", ".join(info['sample_sets'][:3])
    print(f"ID {th_id:<4} | Muscle: {str(info['muscle']):<2} | Equip: {str(info['equip']):<2} | Name: {name_str:<30} | Sets: {sets_str:<25} | Comm: {comm_str}")
