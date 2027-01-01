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
    'ford-f150-lot': dict(box=(0, .27, 1), blur=[(.19, .54, .27, .64)]),
    'ford-f150-blown-fuse': dict(box=(0, .28, 1)),
    'mercedes-c300-front': dict(box=(.28, .13, .65), blur=[(.69, .54, .76, .66), (.805, .28, .84, .315)]),
    'mercedes-c300-rear': dict(box=(.08, 0, .75), blur=[(.26, .45, .365, .58)]),
    'vw-jetta-adaptation-successful': dict(box=(0, .125, .6)),
    'vw-jetta-actuator-basic-setting': dict(box=(0, .125, .6)),
    'porsche-panamera-immobilizer-commissioned': dict(box=(.19, .05, .75)),
    'porsche-panamera-coding-complete': dict(box=(.19, .05, .6)),
    'porsche-cayenne-window-taught': dict(box=(.19, .095, .6)),
    'volvo-s80-software-installed': dict(box=(.5, .24, .48)),
    'jaguar-x-type-front': dict(box=(0, .3, 1), blur=[(.08, .71, .26, .83)]),
    'jaguar-x-type-cluster': dict(box=(0, .2, 1)),
    'fiat-500-radio-configuration-written': dict(box=(.095, .13, .5)),
    'ford-fusion-minus-40': dict(box=(0, .35, 1)),
    'ford-fusion-temperature-correct': dict(box=(0, .25, 1)),
    'ford-fusion-ambient-sensor': dict(box=(0, .35, 1)),
    'lincoln-mkz-modules-updated': dict(box=(0, .05, .75)),
    'lincoln-mkz-later-calibration': dict(box=(0, .13, .7)),
    'cadillac-escalade-side': dict(box=(0, 0, 1), blur=[(.72, .28, .81, .33), (.015, .335, .06, .375)]),
    'cadillac-escalade-front': dict(box=(0, .35, 1), blur=[(.41, .69, .6, .78)]),
    'tesla-model-y-headlights': dict(box=(0, 0, 1)),
    'tesla-model-y-front-quarter': dict(box=(0, .22, 1)),
    'hummer-h3t-front': dict(box=(0, .2, 1), blur=[(.465, .615, .62, .69)]),
    'hummer-h3t-bcm-setup-complete': dict(box=(.22, .13, .5)),
    'hummer-h3t-cluster': dict(box=(0, .1, 1)),
    'hummer-h3-front': dict(box=(0, .3, 1), blur=[(.25, .65, .37, .72)]),
    'saturn-l200-front': dict(box=(0, .4375, 1), blur=[(0, .7, .09, .88)]),
    'saturn-l200-bcm-chip': dict(box=(0, 0, 1)),
    'acura-rdx-hood-open': dict(box=(0, .3, 1)),
    'acura-rdx-cluster': dict(box=(0, .25, 1)),
    'nissan-altima-front': dict(box=(0, .22, 1), blur=[(.73, .68, .88, .78)]),
    'nissan-altima-rear': dict(box=(0, .25, 1), blur=[(.09, .57, .215, .66), (.095, .42, .155, .455)]),
    'nissan-sentra-2019-front': dict(box=(0, .12, 1), blur=[(.185, .58, .3, .675), (.205, .315, .26, .345)]),
    'nissan-sentra-2013-programming-complete': dict(box=(0, .13, .85)),
    'infiniti-qx50-data-written': dict(box=(0, .13, .85), blur=[(.29, .54, .86, .63)]),
    'mazda-cx-50-engine-bay': dict(box=(0, .1, 1)),
    'mazda-cx-50-cluster': dict(box=(0, 0, 1)),
    'subaru-outback-no-codes': dict(box=(.345, .3, .3)),
    'mitsubishi-lancer-front': dict(box=(0, .12, 1)),
    'mitsubishi-lancer-calibration-written': dict(box=(.22, .14, .6)),
    'isuzu-npr-front': dict(box=(0, 0, 1), blur=[(.18, .75, .31, .88)]),
    'isuzu-npr-programming-complete': dict(box=(.25, .08, .5)),
    'scion-ia-hood-open': dict(box=(0, .3, 1), blur=[(.09, .7, .34, .88)]),
    'scion-ia-blown-fuse': dict(box=(0, 0, 1)),
    'scion-ia-engine-computer': dict(box=(0, .2, 1)),
    'polestar-2-installation-complete': dict(box=(.33, .3, .42)),
    'polestar-2-charger-relearn': dict(box=(.19, .22, .5)),
    'polestar-2-cameras-calibrated': dict(box=(.24, .12, .52)),
    'polestar-2-left-camera-not-calibrated': dict(box=(.24, .12, .52)),
    'mercury-milan-operation-successful': dict(box=(0, .09, .4)),
    'pontiac-g8-tcm-programmed': dict(box=(.04, .05, .42), blur=[(.044, .131, .15, .157), (.142, .233, .225, .262)]),
    'saab-9-3-tech-2': dict(box=(0, .1, 1)),
    'subaru-solterra-2026-front': dict(box=(0, .24, 1), blur=[(.095, .555, .205, .65)]),
    'subaru-solterra-2026-rear': dict(box=(0, .24, 1), blur=[(.625, .495, .76, .585)]),
    'subaru-solterra-2026-sensor-angle': dict(box=(0, .18, 1)),
    'subaru-outback-2026-eyesight-ok': dict(box=(.353, .278, .293)),
    'subaru-outback-2026-mono-camera-ok': dict(box=(.361, .326, .279)),
    'subaru-outback-2026-no-codes': dict(box=(0, 0, .479)),
}
OUT.mkdir(parents=True, exist_ok=True)
for name, s in P.items():
    f = next(SRC.glob(name + '.*'), None)
    if f is None:  # original not on this machine: keep the published file
        assert (OUT / f'{name}.webp').exists(), name
        continue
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
