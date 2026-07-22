import os
import json
from datetime import datetime, timezone

from parse_gymup import parse_all_gymup_databases
from aggregates import compute_aggregates
from diff_engine import compare_sessions
from insights import generate_insights

def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    data_dir = os.path.join(base_dir, 'data')
    out_dir = os.path.join(base_dir, 'src', 'data')
    out_file = os.path.join(out_dir, 'workouts.json')
    
    os.makedirs(out_dir, exist_ok=True)
    
    print("[build_dataset] Starting data pipeline...")
    sessions, exercises, dup_count = parse_all_gymup_databases(data_dir)
    
    print("[build_dataset] Computing aggregates and PRs...")
    aggregates = compute_aggregates(sessions, exercises, dup_count)
    
    print("[build_dataset] Generating latest session diffs & hints...")
    latest_sess = sessions[-1] if sessions else None
    diffs = compare_sessions(latest_sess, sessions) if latest_sess else None
    
    print("[build_dataset] Generating rule-based insights...")
    insights = generate_insights(sessions, aggregates)
    
    dataset = {
        'schemaVersion': 1,
        'generatedAt': datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ'),
        'source': {
            'zip': 'gymup_backups-20260721T142613Z-1-001.zip',
            'parsedSessions': len(sessions)
        },
        'meta': {
            'firstSession': sessions[0]['date'] if sessions else None,
            'lastSession': sessions[-1]['date'] if sessions else None,
            'sessionCount': len(sessions),
            'exerciseCount': len(exercises),
            'lifetimeTonnage': aggregates['allTime']['lifetimeTonnage']
        },
        'exercises': exercises,
        'sessions': sessions,
        'aggregates': aggregates,
        'insights': insights,
        'diffs': diffs
    }
    
    print(f"[build_dataset] Writing dataset to {out_file}...")
    with open(out_file, 'w', encoding='utf-8') as f:
        json.dump(dataset, f, ensure_ascii=False, indent=2)
        
    print(f"[build_dataset] [OK] Dataset successfully generated! Total size: {round(os.path.getsize(out_file) / (1024*1024), 2)} MB")

if __name__ == '__main__':
    main()
