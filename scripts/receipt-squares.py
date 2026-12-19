"""Square tiles for screenshot "receipts" on the Our Work page.

Wide software screenshots look poor letterboxed in a square grid, and a plain
center crop cuts off the part that matters. This crops each one to a square
around its key area (cx, cy = center as fractions; side = fraction of the
shorter edge) from the already-redacted web image, and writes
src/assets/photos/<name>-sq.webp and -sq.jpg (600x600).
Run after scripts/photos.py.
"""
import json, pathlib
from PIL import Image

OUT = pathlib.Path(__file__).resolve().parent.parent / 'src/assets/photos'
SQ = {
    'proof-piwis-front-radar-calibrated': (0.45, 0.5, 1),
    'proof-piwis-rear-radar-calibrated': (0.45, 0.5, 1),
    'proof-piwis-component-protection': (0.55, 0.5, 1),
    'proof-piwis-radar-programming-campaign': (0.5, 0.5, 1),
    'proof-piwis-coding-complete': (0.45, 0.5, 1),
    'proof-odis-calibration-complete': (0.32, 0.5, 1),
    'proof-fdrs-lin-init-complete': (0.2, 0.5, 1),
    'proof-autel-smart-key-added': (0.62, 0.5, 1),
    'proof-piwis-acc-calibrated': (0.45, 0.5, 1),
    'proof-consult-calibration-saved': (0.35, 0.5, 1),
    'proof-consult-vehicle-condition': (0.55, 0.5, 1),
    'proof-autel-kia-network-scan': (0.5, 0.5, 1),
    'proof-autel-gm-key-learning': (0.5, 0.5, 0.72),
    'proof-fjds-transmission-characterization': (0.3, 0.45, 1),
    'proof-techline-sps-complete': (0.5, 0.45, 0.6),
    'proof-witech-pcm-no-codes': (0.25, 0.5, 1),
    'proof-witech-network-topology': (0.5, 0.57, 0.62),
    'proof-consult-write-configuration': (0.371, 0.5, 1),
    'proof-techstream-beam-axis-complete': (0.4, 0.5, 1),
    'proof-odis-initialization-complete': (0.48, 0.5, 1),
    'diag-autel-ford-system-scan': (0.3, 0.5, 1),
    'proof-topix-modules-responded': (0.33, 0.55, 1),
    'diag-fjds-bcm-codes': (0.72, 0.5, 1),
}

manifest_path = OUT / 'manifest.json'
manifest = json.loads(manifest_path.read_text())
for name, (cx, cy, f) in SQ.items():
    if name not in manifest:
        continue
    src = OUT / f'{name}-1600.webp'
    if not src.exists():
        src = OUT / f'{name}-800.jpg'
    im = Image.open(src).convert('RGB')
    W, H = im.size
    s = int(min(W, H) * f)
    x0 = min(max(int(cx * W - s / 2), 0), W - s)
    y0 = min(max(int(cy * H - s / 2), 0), H - s)
    sq = im.crop((x0, y0, x0 + s, y0 + s)).resize((600, 600), Image.LANCZOS)
    sq.save(OUT / f'{name}-sq.webp', quality=85)
    sq.save(OUT / f'{name}-sq.jpg', quality=85)
    manifest[name]['sq'] = True
    print(name, src.name, (W, H), s)
manifest_path.write_text(json.dumps(manifest, indent=1))
