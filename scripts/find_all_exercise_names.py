import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))

found_names = {}

for db in dbs:
    conn = sqlite3.connect(db)
    c = conn.cursor()
    rows = c.execute("SELECT _id, name FROM th_exercise WHERE name IS NOT NULL AND name != ''").fetchall()
    for _id, name in rows:
        if _id not in found_names:
            found_names[_id] = (name, db)

print(f"Total th_exercise rows with names across all DBs: {len(found_names)}")
for _id in sorted(found_names.keys()):
    print(f"ID {_id}: {found_names[_id][0]} (from {found_names[_id][1]})")
