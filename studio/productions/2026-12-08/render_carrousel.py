# Rendu des 9 slides (PNG dans out/, JPG qualité 94 dans media/) et planche de contrôle.
# Usage : python render_carrousel.py <planche.jpg>
import os, subprocess, sys
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
root = os.path.abspath(os.path.join(here, "..", "..", ".."))
app = os.path.join(root, "apex-promo-video", "apexai-video")
out, media = os.path.join(app, "out", "2026-12-08"), os.path.join(root, "media", "2026-12-08")
os.makedirs(out, exist_ok=True)
os.makedirs(media, exist_ok=True)
sheet = Image.new("RGB", (1620, 2025), "white")
for i in range(9):
    png = os.path.join(out, "carrousel-duel-%02d.png" % (i + 1))
    subprocess.run(["npx.cmd", "remotion", "still", "src/social/duel/index.tsx", "Duel-1", png, "--frame=%d" % i, "--log=error"], cwd=app, check=True)
    im = Image.open(png).convert("RGB")
    assert im.size == (1080, 1350)
    im.save(os.path.join(media, "carrousel-duel-%02d.jpg" % (i + 1)), quality=94)
    sheet.paste(im.resize((540, 675)), ((i % 3) * 540, (i // 3) * 675))
sheet.save(sys.argv[1], quality=90)
print("ok")
