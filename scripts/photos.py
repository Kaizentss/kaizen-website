#!/usr/bin/env python3
"""Prepare site photos.

Reads originals from photos-src/ (not committed: originals can hold EXIF GPS
and customer details) and writes web versions to src/assets/photos/:
  <name>-800.webp, <name>-1600.webp, <name>-800.jpg  + manifest.json

  - EXIF orientation applied, then ALL metadata stripped (no GPS, no camera).
  - Optional photos-src/edits.json:
      { "<name>": { "blur": [[x0,y0,x1,y1], ...],   # fractions 0..1
                    "crop": [x0,y0,x1,y1] } }       # fractions 0..1
    Use blur boxes to hide plates, VINs, labels with customer data.

Usage: python3 scripts/photos.py
"""
import json, pathlib
from PIL import Image, ImageOps, ImageFilter
try:
    import pillow_heif; pillow_heif.register_heif_opener()  # pip install pillow-heif
except ImportError:
    pass

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'photos-src', ROOT / 'src/assets/photos'
OUT.mkdir(parents=True, exist_ok=True)
edits = json.loads((SRC / 'edits.json').read_text()) if (SRC / 'edits.json').exists() else {}
# Start from the published manifest: photos-src/ only has to hold the photos being added or redone.
manifest = json.loads((OUT / 'manifest.json').read_text()) if (OUT / 'manifest.json').exists() else {}

for f in sorted(SRC.iterdir()):
    if f.suffix.lower() not in {'.jpg', '.jpeg', '.png', '.webp', '.heic'}:
        continue
    name = f.stem.lower()
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    e = edits.get(name, {})
    if 'crop' in e:
        x0, y0, x1, y1 = e['crop']; W, H = im.size
        im = im.crop((int(x0 * W), int(y0 * H), int(x1 * W), int(y1 * H)))
    for box in e.get('blur', []):
        W, H = im.size
        b = (int(box[0] * W), int(box[1] * H), int(box[2] * W), int(box[3] * H))
        region = im.crop(b)
        d = max(24, region.height // 4)
        small = region.resize((max(1, region.width // d), max(1, region.height // d)))
        im.paste(small.resize(region.size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(6)), b)
    W, H = im.size
    for w in (800, 1600):
        if w == 1600 and W <= 800:
            continue
        r = im if W <= w else im.resize((w, round(H * w / W)), Image.LANCZOS)
        r.save(OUT / f'{name}-{w}.webp', 'WEBP', quality=72, method=5)
        if w == 800:
            r.save(OUT / f'{name}-800.jpg', 'JPEG', quality=78, progressive=True)
    manifest[name] = {'w': W, 'h': H, 'large': W > 800}
    print(name, W, H)

(OUT / 'manifest.json').write_text(json.dumps(manifest, indent=1, sort_keys=True) + '\n')
print(len(manifest), 'photos')
