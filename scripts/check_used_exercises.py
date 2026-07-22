import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))

used_ex_ids = set()
for db in dbs:
    conn = sqlite3.connect(db)
    c = conn.cursor()
    ids = [r[0] for r in c.execute("SELECT DISTINCT th_exercise_id FROM workout WHERE th_exercise_id IS NOT NULL").fetchall()]
    used_ex_ids.update(ids)

print(f"Total unique th_exercise_id used across all DBs: {len(used_ex_ids)}")

conn = sqlite3.connect(dbs[-1])
c = conn.cursor()
for ex_id in sorted(list(used_ex_ids))[:40]:
    ex = c.execute("SELECT _id, name, mainMuscleWorked, otherMuscles, equipment, userComment, isAddedByUser FROM th_exercise WHERE _id=?", (ex_id,)).fetchone()
    print(f"ID {ex_id}: {ex}")
