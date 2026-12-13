# Props du reel « Même virage, 9 passages » (15/12). Temps calés sur la voix (Supertonic M5, secours : crédit ElevenLabs insuffisant).
import json
C = [(0.05, 1.83, "Même virage, 9 passages. Lequel tu gardes ?"), (2.13, 2.93, "Virage 5."),
     (3.25, 6.89, "Entre le plus rapide et le plus lent : 0,76 seconde."), (7.09, 9.13, "Les deux plus lents sont les deux premiers tours."),
     (9.51, 13.67, "Le pilote arrive à 86, puis à 81 km/h."), (13.77, 15.16, "Ensuite, toujours plus de 100."),
     (15.36, 18.45, "Alors tu gardes le plus rapide au point de corde, à 64 ?"), (19.0, 19.44, "Raté."),
     (19.72, 22.37, "Il ressort à 85 et finit 4 centièmes derrière."), (22.57, 25.13, "Le bon passe à 60 et ressort à 90."),
     (25.38, 28.1, "Envoie ça à celui qui regarde seulement sa vitesse en virage.")]
caps = [{"t0": a, "t1": round(b + 0.25, 2), "text": t} for a, b, t in C]
for a, b in zip(caps, caps[1:]):
    a["t1"] = min(a["t1"], b["t0"])
B = [("hook", 2.05), ("gap", 4.95), ("first", 8.25), ("trap", 3.5), ("rate", 3.75), ("good", 2.75), ("end", 4.35)]
beats = [{"dur": d, "kind": "passages9", "p": v} for v, d in B]
beats[5].update({"sfx": "pings", "sfxAt": 0})  # le « ting » positif, seul bruitage
p = {"label": "", "voice": "voice/2026-12-15-reel-9-passages.mp3", "voiceVolume": 1,
     "music": "music/apexai-theme-2026-12-15.mp3", "musicVolume": 0.1, "beats": beats, "captions": caps, "footerY": 205}
json.dump(p, open("reel-9-passages.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
# Voix : voix.py <phrase>.txt <phrase>.wav --voix M5 --pas 12 --vitesse 1.25, phrases de voix-off.txt assemblées avec de courts silences.
# Rendu : npx remotion render src/index.ts T-Reel raw.mp4 --props=../../studio/productions/2026-12-15/reel-9-passages.json
# Mixage : image copiée, loudnorm -15,5 LUFS, fondu de sortie 0,5 s. Musique : python music-apexai-theme.py 29.6 m.wav (composition maison).
