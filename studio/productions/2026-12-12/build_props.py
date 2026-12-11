# Props du reel POV « mon dernier tour, c'était le meilleur » (12/12) : temps calés sur la voix (silencedetect -38 dB, prise Sid eleven_v4 du 11/12).
# Chiffres : moteur de l'app avec balises (lap_times) : tour 9 = 50,316 s (4e sur 9), meilleur tour 8 = 49,765 s, écart 0,551 s.
import json
C = [(0.03, 2.07, "POV : ton pote sort du kart."), (2.58, 4.14, "« Le dernier, c'était mon meilleur. »"),
     (4.69, 6.00, "On a sorti ses 9 tours."), (6.33, 8.81, "Son dernier tour : 50,316 s."), (9.22, 10.13, "4e sur 9."),
     (10.56, 14.29, "Son meilleur, c'est le tour 8 : 49,765 s."), (14.66, 16.13, "Plus d'une demi-seconde d'écart."),
     (16.54, 18.01, "La fin de séance, ça trompe."), (18.44, 21.39, "Avant de dire « meilleur », regarde tes temps tour par tour."),
     (21.83, 23.69, "Envoie ça au pote qui dit ça à chaque séance.")]
caps = [{"t0": a, "t1": round(b + 0.2, 2), "text": t} for a, b, t in C]
for a, b in zip(caps, caps[1:]):
    a["t1"] = min(a["t1"], b["t0"])
B = [("hook", 4.6), ("last", 5.8), ("best", 6.0), ("rule", 5.2), ("end", 3.6)]
beats = [{"dur": d, "kind": "dernier", "d": v} for v, d in B]
beats[3].update({"sfx": "pings", "sfxAt": -0.15})  # le « ting » positif, seul bruitage
p = {"label": "", "voice": "voice/2026-12-12-reel-pov-dernier-tour.mp3", "voiceVolume": 1,
     "music": "music/apexai-theme-2026-12-12.mp3", "musicVolume": 0.1, "beats": beats, "captions": caps, "footerY": 205}
json.dump(p, open("reel-pov-dernier-tour.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)
# Rendu : npx remotion render src/index.ts T-Reel raw.mp4 --props=../../studio/productions/2026-12-12/reel-pov-dernier-tour.json
# Mixage : image copiée, afade 15 ms, loudnorm -15,5 LUFS, fondu de sortie 0,5 s. Musique : python music-apexai-theme.py 25.2 m.wav (composition maison, aucune licence tierce).
