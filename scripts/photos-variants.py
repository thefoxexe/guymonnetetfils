"""Crée les versions allégées des photos (640 et 1080 px de large) dans
public/photos/_640/ et public/photos/_1080/, en gardant la même arborescence,
et l'image de partage des couvertures (public/photos/_og/, JPEG 1200 × 630).
Le site les sert automatiquement aux petites tailles d'affichage (miniatures,
mobile) : voir src/lib/image-loader.js. À relancer après l'ajout de photos :

    python3 scripts/photos-variants.py
"""
import os
from PIL import Image, ImageOps

ROOT = os.path.join(os.path.dirname(__file__), "..", "public", "photos")
WIDTHS = (640, 1080)

for dirpath, dirnames, filenames in os.walk(ROOT):
    dirnames[:] = [d for d in dirnames if not d.startswith("_")]
    for name in filenames:
        if not name.lower().endswith(".webp"):
            continue
        src = os.path.join(dirpath, name)
        rel = os.path.relpath(src, ROOT)
        with Image.open(src) as im:
            for width in WIDTHS:
                out = os.path.join(ROOT, f"_{width}", rel)
                if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src):
                    continue
                os.makedirs(os.path.dirname(out), exist_ok=True)
                copy = im.convert("RGB")
                if copy.width > width:
                    copy = copy.resize((width, round(copy.height * width / copy.width)), Image.LANCZOS)
                copy.save(out, "WEBP", quality=70, method=6)
# Image de partage (WhatsApp, Facebook, LinkedIn…) : photo de couverture en
# JPEG 1200 × 630, le format le mieux reconnu par les réseaux sociaux.
for dirpath, dirnames, filenames in os.walk(ROOT):
    dirnames[:] = [d for d in dirnames if not d.startswith("_")]
    for name in filenames:
        if not name.endswith("-couverture.webp"):
            continue
        src = os.path.join(dirpath, name)
        out = os.path.join(ROOT, "_og", os.path.relpath(src, ROOT)[: -len(".webp")] + ".jpg")
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(src):
            continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        with Image.open(src) as im:
            ImageOps.fit(im.convert("RGB"), (1200, 630), Image.LANCZOS).save(out, "JPEG", quality=82, optimize=True, progressive=True)

print("versions allégées à jour")
