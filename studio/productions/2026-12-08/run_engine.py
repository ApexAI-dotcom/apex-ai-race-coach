import sys, json, csv, datetime
sys.path.insert(0, ".")
from src.api import services as S
p = r"C:\Users\Administrateur\.gemini\antigravity\scratch\ApexAI\apexai-backend\tests\fixtures\adria_ftest.csv"
rows = list(csv.reader(open(p, encoding="utf-8", errors="ignore")))
B = [float(x) for x in next(x for x in rows if x and x[0] == "Beacon Markers")[1].split()]
r = S._run_analysis_pipeline_sync(p, B, "duel", datetime.datetime.now())
print(type(r), list(r.keys())[:40] if isinstance(r, dict) else "")
json.dump(r, open(sys.argv[1], "w"), default=str)
