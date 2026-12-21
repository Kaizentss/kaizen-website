#!/usr/bin/env python3
"""Square 600x600 thumbnails of the Remote gallery frames (src/assets/gallery/*.webp),
used as photo tiles on the manufacturer pages. The lightbox still opens the full frame.
Frames are already cleaned (VINs, emails and serials blurred) by scripts/gallery.py.
Run: python3 scripts/gallery-squares.py
"""
from pathlib import Path
from PIL import Image

SRC = Path(__file__).resolve().parent.parent / 'src/assets/gallery'
OUT = SRC / 'sq'
OUT.mkdir(exist_ok=True)
for f in sorted(SRC.glob('*.webp')):
    im = Image.open(f).convert('RGB')
    w, h = im.size
    s = min(w, h)
    x0 = (w - s) // 2
    im.crop((x0, 0, x0 + s, s)).resize((600, 600), Image.LANCZOS).save(OUT / f.name, quality=82)
    print(f.name)
