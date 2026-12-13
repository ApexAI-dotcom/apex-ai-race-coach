# Props du reel « Même virage, 9 passages » (15/12). Temps calés sur la voix (Supertonic M5, secours : crédit ElevenLabs insuffisant).
import json
C = [
     (0.05, 1.76, "Même virage, 9 passages. Lequel tu gardes ?"),
     (1.9, 2.67, "Virage 5."),
     (2.87, 6.37, "Entre le plus rapide et le plus lent : 0,76 seconde."),
     (6.46, 8.42, "Les deux plus lents sont les deux premiers tours."),
     (8.62, 12.62, "Le pilote arrive à 86, puis à 81 km/h."),
     (12.66, 14.0, "Ensuite, toujours plus de 100."),
     (14.1, 17.07, "Alors tu gardes le plus rapide au point de corde, à 64 ?"),
     (17.4, 17.83, "Raté."),
     (18.17, 20.25, "Il sort à 85 km/h."),
     (20.46, 22.16, "Et il finit 4 centièmes derrière."),
     (22.26, 24.72, "Le bon passe à 60 et ressort à 90."),
     (24.82, 27.43, "Envoie ça à celui qui regarde seulement sa vitesse en virage."),
]
caps = [{"t0": a, "t1": round(b + 0.25, 2), "text": t} for a, b, t in C]
for a, b in zip(caps, caps[1:]):
    a["t1"] = min(a["t1"], b["t0"])
B = [("hook", 1.86), ("gap", 4.55), ("first", 7.64), ("trap", 3.21), ("rate", 4.95), ("good", 2.55), ("end", 3.06)]
beats = [{"dur": d, "kind": "passages9", "p": v} for v, d in B]
beats[5].update({"sfx": "pings", "sfxAt": 0})  # le « ting » positif, seul bruitage
p = {"label": "", "voice": "voice/2026-12-15-reel-9-passages.mp3", "voiceVolume": 1,
     "music": "music/apexai-theme-2026-12-15.mp3", "musicVolume": 0.1, "beats": beats, "captions": caps, "footerY": 205}
json.dump(p, open("reel-9-passages.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
# Voix : voix.py <phrase>.txt <phrase>.wav --voix M5 --pas 12 --vitesse 1.25 (phrase « sort à 85 » : 1.2), courts silences, puis atempo 1.04.
# Rendu : npx remotion render src/index.ts T-Reel raw.mp4 --props=../../studio/productions/2026-12-15/reel-9-passages.json
# Mixage : image copiée, loudnorm -15,5 LUFS, fondu de sortie 0,5 s. Musique : python music-apexai-theme.py 27.82 m.wav (composition maison).
