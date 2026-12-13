# Données du reel « Même virage, 9 passages » (15/12) : les 9 passages au virage 5 (moteur de l'app avec balises).
# Entrées : sortie du moteur (../2026-12-08/run_engine.py -> res.json) et le CSV de session.
# Usage : python build_data.py <res.json> <session.csv>
import csv, json, math, sys
import numpy as np

res = json.load(open(sys.argv[1], encoding="utf-8"))
corner = next(c for c in res["corner_analysis"] if c["corner_id"] == 5)
per = [p for p in corner["per_lap_data"] if p["lap"] <= 9]
loss = res["ideal_lap"]["per_corner_laps"]["5"]["loss_by_lap"]
rows = list(csv.reader(open(sys.argv[2], encoding="utf-8", errors="ignore")))
hi = next(i for i, x in enumerate(rows) if x and x[0] == "Time" and len(x) > 5)
h = rows[hi]
D = np.array([[float(v) for v in x] for x in rows[hi + 2:] if len(x) == len(h)])
col = lambda n: D[:, h.index(n)]
t, la, lo = col("Time"), col("GPS Latitude"), col("GPS Longitude")
B = [float(x) for x in next(x for x in rows if x and x[0] == "Beacon Markers")[1].split()]
edges = B  # tour n : de B[n-1] à B[n]
k = math.cos(math.radians(per[0]["apex_lat"]))
X, Y = lo * k * 111320.0, -la * 111320.0
d = np.concatenate(([0], np.cumsum(np.hypot(np.diff(X), np.diff(Y)))))
# même point de piste pour tous les tours : apex du tour 8
ref = next(p for p in per if p["lap"] == 8)
rx, ry = ref["apex_lon"] * k * 111320.0, -ref["apex_lat"] * 111320.0
BEFORE, AFTER = 60.0, 45.0
laps = []
for p in per:
    n = p["lap"]
    idx = np.flatnonzero((t >= edges[n - 1]) & (t < edges[n]))
    dist = np.hypot(X[idx] - rx, Y[idx] - ry)
    c = idx[dist.argmin()]
    assert dist.min() < 10, (n, dist.min())
    d0 = d[c] - BEFORE
    ds = np.arange(0, BEFORE + AFTER + 0.1, 3.0)
    ts = np.interp(d0 + ds, d, t)
    laps.append({"n": n, "xy": np.c_[np.interp(ts, t, X), np.interp(ts, t, Y)], "ts": ts - ts[0],
                 "entry": p["entry_speed_kmh"], "apex": p["apex_speed_kmh"], "exit": p["exit_speed_kmh"], "loss": loss[str(n)]})
# repère : arrivée par le bas de l'écran (corde au centre), puis mise à l'échelle 860 x 640
mid = np.mean([l["xy"] for l in laps], axis=0)
best = None
for deg in range(0, 360, 2):
    a = math.radians(deg)
    R = np.array([[math.cos(a), -math.sin(a)], [math.sin(a), math.cos(a)]])
    q = mid @ R.T
    w, hh = np.ptp(q, axis=0)
    s = min(760 / w, 580 / hh)
    if q[0, 1] > q[-1, 1] - 1 and (best is None or s > best[0]):
        best = (s, R)
s, R = best
al = np.concatenate([l["xy"] @ R.T for l in laps])
c = (al.min(0) + al.max(0)) / 2
for l in laps:
    q = (l["xy"] @ R.T - c) * s + [430, 320]
    l["pts"] = [[round(float(x), 1), round(float(y), 1)] for x, y in q]
    l["ts"] = [round(float(x), 3) for x in l.pop("ts")]
    del l["xy"]
    for key in ("entry", "apex", "exit"):
        l[key] = round(l[key])
# contrôles contre la fiche
g = {l["n"]: l for l in laps}
assert len(laps) == 9 and abs(g[1]["loss"] - 0.759) < 1e-3 and g[8]["loss"] == 0 and abs(g[9]["loss"] - 0.044) < 1e-3
assert (g[1]["entry"], g[2]["entry"]) == (86, 81) and all(g[n]["entry"] > 100 for n in range(3, 10))
assert max(laps, key=lambda l: l["apex"])["n"] == 9 and (g[9]["apex"], g[9]["exit"], g[8]["apex"], g[8]["exit"]) == (64, 85, 60, 90)
assert sorted(laps, key=lambda l: -l["loss"])[1]["n"] == 2
for l in laps:
    print(l["n"], l["entry"], l["apex"], l["exit"], l["loss"], l["ts"][-1])
json.dump({"scale": round(s, 2), "laps": laps}, open("../../../apex-promo-video/apexai-video/src/data/passages-v5.json", "w"), separators=(",", ":"))
