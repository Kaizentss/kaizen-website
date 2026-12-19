"""Remote-page lightbox galleries (Roy 2026-12-19): 10 per card, every frame 1600x1200.

Sources live in photos-src/gallery/ (gitignored; OEM report PDFs rendered at 170 dpi
and ShopMonkey screenshots/photos). Coordinates are percent of the source image.
  fit   = crop region placed on a white 4:3 card (screens and reports)
  cover = photo cropped edge to edge to 4:3 around a focus point (cx, cy)
Blur boxes are percent of the source and are applied before cropping.
"""
import json, pathlib
import pillow_heif
from PIL import Image, ImageFilter, ImageOps

pillow_heif.register_heif_opener()
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'photos-src' / 'gallery', ROOT / 'src' / 'assets' / 'gallery'
W, H, PAD = 1600, 1200, 56

WITECH_PDF = dict(crop=(2, 9, 98, 63), blur=[(12, 25.15, 31.5, 26.9), (49.3, 35, 85, 63)])
ODIS_PDF = dict(crop=(10, 8, 90, 58), blur=[(21, 11.1, 38.8, 12.75)])
S = {
  # card images (first frame of each set); blurs match photos-src/edits.json
  'card-proof-topix-modules-responded': dict(crop=(0, 0, 100, 100), blur=[(18, 2, 32, 7.5)]),
  'card-proof-witech-pcm-no-codes': dict(crop=(0, 0, 100, 100), blur=[(5, 11.5, 20, 16.5), (80, 4, 97, 10)]),
  'card-proof-techline-sps-complete': dict(crop=(0, 0, 100, 100), blur=[(84, 90, 100, 98)]),
  'card-diag-fjds-bcm-codes': dict(crop=(0, 0, 100, 100)),
  # pre-repair scans
  'pre-ista': dict(crop=(5, 1, 93, 52), blur=[(26.5, 2.5, 49, 5.6), (12, 9.4, 33, 12.2)]),
  'pre-xentry': dict(crop=(5, 3, 95, 57), blur=[(49, 15.75, 66, 16.95), (49, 27.7, 57, 29.6)]),
  'pre-odis-tt': ODIS_PDF, 'pre-odis-q5': ODIS_PDF,
  'pre-fdrs-mache': dict(crop=(8, 5, 86, 62)),
  'pre-fdrs-bronco': dict(crop=(0, 8.5, 100, 90)),
  'pre-witech-promaster': WITECH_PDF, 'pre-witech-jeep': WITECH_PDF,
  'pre-piwis-taycan': dict(crop=(0, 0, 100, 83)),
  # post-repair scans
  'post-ista': dict(crop=(5, 1, 93, 52), blur=[(25.5, 2.5, 47, 5.6), (12, 9.8, 33, 12.6)]),
  'post-odis-tt': ODIS_PDF,
  'post-fdrs-mache': dict(crop=(8, 5, 86, 62)),
  'post-fdrs-bronco': dict(crop=(8, 5, 91, 72)),
  'post-witech-promaster': WITECH_PDF, 'post-witech-jeep': WITECH_PDF,
  'post-piwis-taycan': dict(crop=(4.5, 12, 96, 70.5)),
  'post-witech-ram': dict(crop=(0, 0, 100, 50), blur=[(78, 1.5, 95, 5.2), (6, 10.3, 17.5, 13.2)]),
  'post-witech-ram-topology': dict(crop=(0, 0, 100, 70), blur=[(78, 1.5, 95, 5.2), (6, 10.3, 17.5, 13.2)]),
  # programming
  'prog-fdrs': dict(crop=(0, 0, 100, 48), blur=[(70.5, 2.5, 86, 6.2)]),
  'prog-odis': dict(crop=(0, 0, 100, 97), blur=[(52, 3.3, 65.5, 6.3)]),
  'prog-witech': dict(crop=(0, 0, 100, 62), blur=[(83.5, 1.2, 95, 4.8), (14, 9, 23.5, 12.2)]),
  'prog-piwis': dict(crop=(0, 0, 100, 91), blur=[(41, 3.8, 56, 7.8)]),
  'prog-consult': dict(crop=(0, 0, 100, 100), blur=[(30.5, 0.8, 50.5, 4.2)]),
  'prog-techstream': dict(crop=(0, 0, 64, 80), blur=[(0, 15.8, 8.5, 18.3)]),
  'prog-ista-final': dict(crop=(5, 3, 95, 50), blur=[(40, 23.8, 61.5, 26.3), (40, 37, 60, 39.6)]),
  'prog-mut': dict(crop=(0, 0, 100, 100), blur=[(40, 31.5, 62, 38)]),
  'prog-tesla': dict(mode='cover', cx=50, cy=43, blur=[(38, 20, 47, 22.5), (62, 29.5, 84, 32), (0, 61, 18, 64)]),
  # diagnostics
  'diag-green-leads': dict(mode='cover', cx=50, cy=55),
  'diag-meter-battery2': dict(mode='cover', cx=50, cy=45),
  'diag-meter-probe': dict(mode='cover', cx=50, cy=62),
  'diag-meter-1426': dict(mode='cover', cx=50, cy=50),
  'diag-connector-glove': dict(mode='cover', cx=50, cy=60),
  'diag-seatbelt-connector': dict(mode='cover', cx=50, cy=58),
  'diag-connector-pins': dict(mode='cover', cx=50, cy=60),
  'diag-harness-carpet': dict(mode='cover', cx=50, cy=55),
  'diag-harness-dash': dict(mode='cover', cx=50, cy=50),
}

def blur(im, boxes):
    w, h = im.size
    for b in boxes:
        box = tuple(int(v / 100 * (w if i % 2 == 0 else h)) for i, v in enumerate(b))
        reg = im.crop(box)
        r = max(8, (box[3] - box[1]) // 2)
        im.paste(reg.resize((max(1, reg.width // 12), max(1, reg.height // 12))).resize(reg.size).filter(ImageFilter.GaussianBlur(r)), box)
    return im

def render(name, spec):
    f = next(SRC.glob(name + '.*'))
    im = ImageOps.exif_transpose(Image.open(f)).convert('RGB')
    im = blur(im, spec.get('blur', []))
    w, h = im.size
    if spec.get('mode') == 'cover':
        if w / h > W / H: cw, ch = int(h * W / H), h
        else: cw, ch = w, int(w * H / W)
        x0 = min(max(0, int(spec['cx'] / 100 * w - cw / 2)), w - cw)
        y0 = min(max(0, int(spec['cy'] / 100 * h - ch / 2)), h - ch)
        return im.crop((x0, y0, x0 + cw, y0 + ch)).resize((W, H), Image.LANCZOS)
    x0, y0, x1, y1 = spec['crop']
    reg = im.crop((int(x0 / 100 * w), int(y0 / 100 * h), int(x1 / 100 * w), int(y1 / 100 * h)))
    s = min((W - 2 * PAD) / reg.width, (H - 2 * PAD) / reg.height)
    reg = reg.resize((int(reg.width * s), int(reg.height * s)), Image.LANCZOS)
    card = Image.new('RGB', (W, H), (255, 255, 255))
    card.paste(reg, ((W - reg.width) // 2, (H - reg.height) // 2))
    return card

if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name, spec in S.items():
        if not any(SRC.glob(name + '.*')):
            print('missing', name); continue
        im = render(name, spec)
        im.save(OUT / f'{name}.webp', quality=82)
    print(len(S), 'gallery frames ->', OUT.relative_to(ROOT))
