import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))
latest_db = dbs[-1]
conn = sqlite3.connect(latest_db)
c = conn.cursor()

print("--- th_exercise sample with non-null names ---")
rows = c.execute("SELECT _id, name, mainMuscleWorked, otherMuscles, equipment FROM th_exercise WHERE name IS NOT NULL LIMIT 10").fetchall()
for r in rows:
    print(r)

print("--- total th_exercise count & count with name IS NOT NULL ---")
total = c.execute("SELECT count(*) FROM th_exercise").fetchone()[0]
with_name = c.execute("SELECT count(*) FROM th_exercise WHERE name IS NOT NULL").fetchone()[0]
print(f"Total: {total}, With Name: {with_name}")

print("--- Sample th_exercise rows where name is NULL ---")
null_rows = c.execute("SELECT _id, name, mainMuscleWorked, equipment FROM th_exercise WHERE name IS NULL LIMIT 10").fetchall()
for r in null_rows:
    print(r)

print("--- Let's check other tables or shared prefs or strings for exercise names ---")
tables = [row[0] for row in c.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()]
for t in tables:
    cols = [col[1] for col in c.execute(f'PRAGMA table_info("{t}")').fetchall()]
    if any('name' in col.lower() or 'title' in col.lower() or 'text' in col.lower() for col in cols):
        print(f"Table with text field: {t} -> {cols}")
