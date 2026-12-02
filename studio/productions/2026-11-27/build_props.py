# Props du reel « Plus de 2 g au virage 6 » : temps calés sur la voix.
import json
# sous-titres : (début, fin) du premier et du dernier mot, d'après les mots horodatés de la prise ElevenLabs du 02/12 (Sid, eleven_v4)
C = [(0.00, 1.52, "Ton cou brûle après la séance ?"),
     (2.05, 2.96, "Au virage 6,"), (3.00, 4.96, "le kart dépasse 2 g sur le côté."),
     (5.44, 7.04, "À ce niveau, ta tête et ton casque"), (7.20, 8.16, "tirent vers l'extérieur"),
     (8.24, 9.92, "avec plus du double de leur poids."),
     (10.32, 11.76, "Et ton cou retient."),
     (11.84, 14.16, "Sur 9 tours, ça arrive 6 fois."),
     (14.24, 16.60, "Les 3 autres sont les plus lents à cet endroit."),
     (16.96, 18.72, "Ton g baisse au même virage ?"), (18.80, 20.40, "Regarde ta vitesse en courbe."),
     (20.48, 22.48, "Envoie ça à ton pote qui se plaint de son cou.")]
caps = [{"t0": round(a, 2), "t1": round(b + 0.2, 2), "text": t} for a, b, t in C]
for a, b in zip(caps, caps[1:]):
    if a["t1"] > b["t0"]:
        a["t1"] = b["t0"]
B = [("hook", 2.1), ("turn", 3.3), ("helmet", 4.9), ("neck", 1.5), ("bars", 2.45), ("slow", 2.65), ("rule", 3.55), ("end", 3.55)]
beats = [{"dur": d, "kind": "virage6", "g": g} for g, d in B]
beats[6].update({"sfx": "pings", "sfxAt": -0.3})  # le « ting » positif (16,6 s), dans la pause avant la règle : il ne couvre pas la voix ; seul bruitage
print(round(sum(b["dur"] for b in beats), 2))
p = {"label": "", "voice": "voice/2026-12-02-reel-virage6-g.mp3", "voiceVolume": 1,
     "music": "music/apexai-theme-2026-11-27.mp3", "musicVolume": 0.1, "beats": beats, "captions": caps}
json.dump(p, open("reel-virage6-g.json", "w", encoding="utf8"), ensure_ascii=False, indent=1)

# Rendu (depuis apex-promo-video/apexai-video) :
#   npx remotion render src/index.ts T-Reel raw.mp4 --props=../../studio/productions/2026-11-27/reel-virage6-g.json
#   npx remotion still src/index.ts V6-Couverture cover.jpg
# puis mixage final : image copiée, son normalisé à -15,5 LUFS (ffmpeg loudnorm en deux passes, afade d'entrée 15 ms).
