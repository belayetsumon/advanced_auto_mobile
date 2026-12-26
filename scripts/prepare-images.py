"""Prepare owner-reviewed, commercially licensed stock photos locally.
Install Pillow: python -m pip install Pillow
Place reviewed originals in image-originals/ as <name>.jpg.
Run: python scripts/prepare-images.py
Record source, author and license in IMAGE-LICENSES.md before publication.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'image-originals'
DEST = ROOT / 'public' / 'images'
ASSETS = {
    'hero-diagnostics': (768, 1280, 1920),
    'hero-engine': (768, 1280, 1920),
    'hero-hybrid': (768, 1280, 1920),
    'workshop': (480, 800, 1200),
    'diagnostic-equipment': (480, 800, 1200),
    'vehicle-servicing': (480, 800, 1200),
}

BREADCRUMBS = ('about', 'services', 'gallery', 'why-us', 'contact', 'default')

def main():
    missing = [name for name in ASSETS if not (SOURCE / f'{name}.jpg').is_file()]
    missing += [f'breadcrumb-{name}' for name in BREADCRUMBS if not (SOURCE / f'breadcrumb-{name}.jpg').is_file()]
    if missing:
        raise SystemExit('Missing reviewed originals: ' + ', '.join(missing))
    DEST.mkdir(parents=True, exist_ok=True)
    for name, widths in ASSETS.items():
        with Image.open(SOURCE / f'{name}.jpg') as original:
            image = ImageOps.exif_transpose(original).convert('RGB')
            if image.width < max(widths):
                raise SystemExit(f'{name}: original must be at least {max(widths)}px wide')
            for width in widths:
                height = round(width * image.height / image.width)
                output = DEST / f'{name}-{width}.webp'
                image.resize((width, height), Image.Resampling.LANCZOS).save(output, 'WEBP', quality=82, method=6)
                print(f'{output.relative_to(ROOT)}: {output.stat().st_size:,} bytes')

    banners = DEST / 'breadcrumbs'
    banners.mkdir(parents=True, exist_ok=True)
    for name in BREADCRUMBS:
        with Image.open(SOURCE / f'breadcrumb-{name}.jpg') as original:
            image = ImageOps.exif_transpose(original).convert('RGB')
            if image.width < 1920 or image.height < 640:
                raise SystemExit(f'breadcrumb-{name}: original must be at least 1920x640')
            output = banners / f'breadcrumb-{name}.webp'
            ImageOps.fit(image, (1920, 640), Image.Resampling.LANCZOS).save(output, 'WEBP', quality=80, method=6)
            print(f'{output.relative_to(ROOT)}: {output.stat().st_size:,} bytes')

if __name__ == '__main__':
    main()
