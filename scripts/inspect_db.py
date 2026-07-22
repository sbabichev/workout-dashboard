import sqlite3
import glob

dbs = sorted(glob.glob('data/**/*.db', recursive=True))
print(f'Total db files found: {len(dbs)}')
latest_db = dbs[-1]
print('Latest db:', latest_db)

conn = sqlite3.connect(latest_db)
c = conn.cursor()
tables = [row[0] for row in c.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()]
print('Tables:', len(tables))

for t in sorted(tables):
    count = c.execute(f'SELECT count(*) FROM "{t}"').fetchone()[0]
    cols = [col[1] for col in c.execute(f'PRAGMA table_info("{t}")').fetchall()]
    print(f'\nTable: {t} ({count} rows)\nColumns: {cols}')
    if count > 0:
        sample = c.execute(f'SELECT * FROM "{t}" LIMIT 2').fetchall()
        print('Sample:', sample)
