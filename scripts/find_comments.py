import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))

print("=== Checking equip_cfg across all DBs ===")
for db in dbs:
    conn = sqlite3.connect(db)
    c = conn.cursor()
    rows = c.execute("SELECT th_exercise_id, description FROM equip_cfg WHERE description IS NOT NULL").fetchall()
    if rows:
        print(f"In {db}: {rows}")

print("\n=== Checking workout comments across all DBs ===")
comments = set()
for db in dbs:
    conn = sqlite3.connect(db)
    c = conn.cursor()
    rows = c.execute("SELECT th_exercise_id, comment FROM workout WHERE comment IS NOT NULL AND comment != ''").fetchall()
    for ex_id, comm in rows:
        comments.add((ex_id, comm))

print(f"Total workout comments found: {len(comments)}")
for ex_id, comm in list(comments)[:30]:
    print(f"Ex {ex_id}: {comm}")

print("\n=== Checking day and program names/comments ===")
conn = sqlite3.connect(dbs[-1])
c = conn.cursor()
days = c.execute("SELECT _id, name, comment, userComment FROM day LIMIT 20").fetchall()
print("Days:", days[:10])
programs = c.execute("SELECT _id, name, comment, userComment FROM program LIMIT 20").fetchall()
print("Programs:", programs[:10])
