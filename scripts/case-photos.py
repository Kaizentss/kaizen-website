#!/usr/bin/env python3
"""Case study photos: originals in photos-src/cases/ (not committed) -> src/assets/cases/.

Each photo becomes one 4:3 frame (1200x900 webp + 800x600 jpg) with all metadata
stripped. `box` = (left, top, width) as fractions of the source; height follows
from 4:3. `blur` boxes (plates, labels, paperwork) are fractions of the source.
Usage: python3 scripts/case-photos.py   (needs pillow, pillow-heif)
"""
import pathlib
from PIL import Image, ImageOps, ImageFilter
import pillow_heif
pillow_heif.register_heif_opener()

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'photos-src/cases', ROOT / 'src/assets/cases'
P = {
    'tesla-model-x-connector-pins': dict(box=(0, .22, 1)),
    'tesla-model-x-harness-in-hand': dict(box=(0, .2, 1)),
    'tesla-model-x-bumper-junction': dict(box=(0, .08, 1)),
    'range-rover-velar-airbag-light': dict(box=(.05, .3, .95)),
    'range-rover-velar-seat-module-connector': dict(box=(0, 0, 1)),
    'range-rover-velar-cluster-clear': dict(box=(0, 0, 1)),
    'alfa-stelvio-rear': dict(box=(0, .08, 1), blur=[(.395, .455, .575, .54)]),
    'alfa-stelvio-torn-wire': dict(box=(0, .05, 1)),
    'alfa-stelvio-park-assist-display': dict(box=(0, .28, 1)),
    'toyota-tundra-front': dict(box=(0, .22, 1), blur=[(.14, .635, .25, .71)]),
    'toyota-tundra-parking-assist-malfunction': dict(box=(.08, .27, .9)),
    'toyota-tundra-sensors-working': dict(box=(0, .2, 1)),
    'crv-hybrid-power-system-warning': dict(box=(0, .34, 1)),
    'crv-hybrid-charging-voltage': dict(box=(0, .2, 1)),
    'crv-hybrid-ready': dict(box=(0, .37, 1)),
    'acura-mdx-front': dict(box=(.13, .02, .72), blur=[(.25, .68, .37, .85), (.6, .17, .71, .33)]),
    'acura-mdx-vsa-warning': dict(box=(.13, 0, .75)),
    'acura-mdx-fuse-box': dict(box=(0, .565, 1)),
    'lexus-gs300-bay': dict(box=(0, .25, 1)),
    'lexus-gs300-dash-open': dict(box=(0, .22, 1)),
    'lexus-gs300-cluster': dict(box=(0, .2, 1)),
    'lincoln-navigator-bay': dict(box=(0, .26, 1), blur=[(.75, .62, .87, .71)]),
    'lincoln-navigator-cluster': dict(box=(0, .26, 1)),
    'lincoln-navigator-immobilizer-complete': dict(box=(.25, .2, .5)),
    'bmw-650i-bay': dict(box=(.15, .22, .85)),
    'bmw-650i-transmission-case': dict(box=(0, .2, 1), blur=[(.28, .5, .58, .61)]),
    'bmw-650i-cluster': dict(box=(0, .02, 1)),
    'audi-s4-parameters-written': dict(box=(0, .105, .6)),
    'audi-s4-window-initialized': dict(box=(0, .12, .32)),
    'ford-f150-lot': dict(box=(0, .27, 1), blur=[(.19, .54, .27, .64)]),
    'ford-f150-blown-fuse': dict(box=(0, .28, 1)),
}
OUT.mkdir(parents=True, exist_ok=True)
for name, s in P.items():
    f = next(SRC.glob(name + '.*'))
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    W, H = im.size
    for b in s.get('blur', []):
        q = (int(b[0] * W), int(b[1] * H), int(b[2] * W), int(b[3] * H))
        r = im.crop(q)
        r = r.resize((max(1, r.width // max(12, r.width // 5)), max(1, r.height // max(12, r.height // 3))), Image.BOX).resize(r.size, Image.BICUBIC)
        im.paste(r.filter(ImageFilter.GaussianBlur(r.width / 20)), q)
    x, y, w = s['box']
    pw, ph = w * W, w * W * .75
    top = min(y * H, H - ph)
    assert top >= -1, name
    im = im.crop((int(x * W), int(max(0, top)), int(x * W + pw), int(max(0, top) + ph)))
    im.resize((1200, 900), Image.LANCZOS).save(OUT / f'{name}.webp', 'WEBP', quality=74, method=5)
    im.resize((800, 600), Image.LANCZOS).save(OUT / f'{name}.jpg', 'JPEG', quality=78, progressive=True)
print(len(P), 'case photos')
