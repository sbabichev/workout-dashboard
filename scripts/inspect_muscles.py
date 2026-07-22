import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))

conn = sqlite3.connect(dbs[-1])
c = conn.cursor()

print("=== Unique mainMuscleWorked values in th_exercise ===")
muscles = c.execute("SELECT DISTINCT mainMuscleWorked FROM th_exercise").fetchall()
print(muscles)

print("\n=== Unique equipment values in th_exercise ===")
equip = c.execute("SELECT DISTINCT equipment FROM th_exercise").fetchall()
print(equip)

print("\n=== Let's inspect all 98 used th_exercise_id details ===")
used_ex_ids = set()
for db in dbs:
    c_db = sqlite3.connect(db).cursor()
    ids = [r[0] for r in c_db.execute("SELECT DISTINCT th_exercise_id FROM workout WHERE th_exercise_id IS NOT NULL").fetchall()]
    used_ex_ids.update(ids)

for ex_id in sorted(list(used_ex_ids)):
    ex = c.execute("SELECT _id, name, mainMuscleWorked, otherMuscles, equipment, mechanicsType, type, force FROM th_exercise WHERE _id=?", (ex_id,)).fetchone()
    print(f"ExID: {ex_id:<4} | Name: {str(ex[1]):<30} | MainMuscle: {ex[2]} | OtherMuscles: {ex[3]} | Equip: {ex[4]}")
