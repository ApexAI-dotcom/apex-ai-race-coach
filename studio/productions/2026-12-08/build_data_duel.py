# Données du carrousel « Duel de tours #1 » (08/12) : tour 8 contre le 2e meilleur tour, 3 groupes de virages.
# Entrées : sortie du moteur (run_engine.py -> res.json, avec balises) et le CSV de session.
# Les pertes par virage et par tour (per_corner_laps) viennent du moteur ; groupe = somme des pertes de ses virages
# (les virages 7 et 8 n'ont pas de mesure dans le moteur : ils ne comptent pour personne).
# Usage : python build_data_duel.py <res.json> <session.csv>
import csv, json, math, sys
import numpy as np

res = json.load(open(sys.argv[1], encoding="utf-8"))
laps = res["lap_times"]  # tours 1..9, balises
order = sorted(range(len(laps)), key=lambda i: laps[i])
a, b = order[0] + 1, order[1] + 1  # meilleur, 2e meilleur
assert a == 8 and abs(laps[7] - 49.765) < 1e-6 and len(laps) == 9
pc = res["ideal_lap"]["per_corner_laps"]
GROUPS = [(1, 4), (5, 8), (9, 12)]
groups = []
for g, (c0, c1) in enumerate(GROUPS, 1):
    cs = [str(c) for c in range(c0, c1 + 1) if str(c) in pc]
    la = round(sum(pc[c]["loss_by_lap"][str(a)] for c in cs), 3)
    lb = round(sum(pc[c]["loss_by_lap"][str(b)] for c in cs), 3)
    win = a if la < lb else b
    groups.append({"g": g, "from": c0, "to": c1, "measured": [int(c) for c in cs], "loss_best": la, "loss_second": lb,
                   "winner": win, "gap": round(abs(la - lb), 3)})
score = {a: sum(1 for x in groups if x["winner"] == a), b: sum(1 for x in groups if x["winner"] == b)}

rows = list(csv.reader(open(sys.argv[2], encoding="utf-8", errors="ignore")))
hi = next(i for i, x in enumerate(rows) if x and x[0] == "Time" and len(x) > 5)
h = rows[hi]
D = np.array([[float(v) for v in x] for x in rows[hi + 1:] if len(x) == len(h) and x[0].replace(".", "", 1).isdigit()])
col = lambda n: D[:, h.index(n)]
t, la_, lo = col("Time"), col("GPS Latitude"), col("GPS Longitude")
B = [float(x) for x in next(x for x in rows if x and x[0] == "Beacon Markers")[1].split()]
APEX = [(45.046758, 12.150241), (45.046203, 12.151883), (45.046451, 12.150524), (45.046085, 12.150340),
        (45.045354, 12.150002), (45.046073, 12.150827), (45.045320, 12.151546), (45.045628, 12.151036),
        (45.045189, 12.150790), (45.044900, 12.151360), (45.044986, 12.150390), (45.044941, 12.149788)]
tt = np.arange(B[a - 1], B[a], 0.01)
lat, lon = np.interp(tt, t, la_), np.interp(tt, t, lo)
k = math.cos(math.radians(float(lat.mean())))
X, Y = lon * k * 111320.0, -lat * 111320.0
d = np.concatenate(([0], np.cumsum(np.hypot(np.diff(X), np.diff(Y)))))
x0, y0 = X.min(), Y.min()
s = 1000 / max(X.max() - x0, Y.max() - y0)
g3 = np.arange(0, d[-1], 3.0)
pts = [[round(float((np.interp(q, d, X) - x0) * s), 1), round(float((np.interp(q, d, Y) - y0) * s), 1)] for q in g3]
corners = []
for n, (la2, lo2) in enumerate(APEX, 1):
    dist = np.hypot(X - lo2 * k * 111320.0, Y + la2 * 111320.0)
    i = int(dist.argmin()); assert dist[i] < 5
    corners.append({"n": n, "i": int(round(d[i] / 3.0))})
ci = [c["i"] for c in corners]
cut = [0, (ci[3] + ci[4]) // 2, (ci[7] + ci[8]) // 2, len(pts) - 1]
out = {"w": round(float((X.max() - x0) * s), 1), "h": round(float((Y.max() - y0) * s), 1), "pts": pts, "corners": corners, "cut": cut,
       "best": {"lap": a, "time": laps[a - 1]}, "second": {"lap": b, "time": laps[b - 1]},
       "gapLap": round(laps[b - 1] - laps[a - 1], 3), "groups": groups, "score": {"best": score[a], "second": score[b]}}
json.dump(out, open("../../../apex-promo-video/apexai-video/src/data/duel-1.json", "w", encoding="utf-8"), separators=(",", ":"))
print("tours", laps, "2e =", b, laps[b - 1], "ecart", out["gapLap"])
for x in groups: print(x)
print("score", score, "cut", cut)
