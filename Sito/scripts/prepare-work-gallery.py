"""Generate responsive WebP files from the five approved, numbered work-photo folders."""

import argparse
import hashlib
import json
import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image, ImageOps

SITE = Path(__file__).resolve().parents[1]
SECTIONS = {
    "Infissi": "infissi",
    "Oscuranti": "oscuranti",
    "Porte d’ingresso": "porte-ingresso",
    "Porte interne": "porte-interne",
    "Outdoor": "outdoor",
}
FILE_NAME = re.compile(r"^(\d+) - .+ - WA (\d{4})\.jpg$")


def encode_photo(item):
    path, section, number = item
    photo_id = f"lge-wa-{number}"
    destination = SITE / "public" / "img" / "gallery-real" / section
    destination.mkdir(parents=True, exist_ok=True)
    with Image.open(path) as original:
        image = ImageOps.exif_transpose(original).convert("RGB")
    image.info.clear()
    image.thumbnail((2560, 2560), Image.Resampling.LANCZOS)
    for width in sorted({min(480, image.width), min(960, image.width), image.width}):
        height = round(image.height * width / image.width)
        variant = image if width == image.width else image.resize((width, height), Image.Resampling.LANCZOS)
        variant.save(destination / f"{photo_id}-{width}.webp", quality=83, method=5)
    return {
        "id": photo_id,
        "section": section,
        "sourceSha256": hashlib.sha256(path.read_bytes()).hexdigest(),
        "width": image.width,
        "height": image.height,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Directory containing the five approved galleries")
    arguments = parser.parse_args()
    destination = SITE / "references" / "work-gallery-selection.json"
    previous = json.loads(destination.read_text(encoding="utf-8")) if destination.is_file() else {}
    excluded_ids = set(previous.get("excludedIds", []))
    photos = []
    ids = set()
    for title, section in SECTIONS.items():
        ordered = []
        for image in (arguments.source / title).glob("*.jpg"):
            match = FILE_NAME.fullmatch(image.name)
            if not match or match[2] in ids:
                raise ValueError(f"Unrecognized or duplicate photograph: {image.name}")
            ids.add(match[2])
            ordered.append((int(match[1]), image, match[2]))
        ordered.sort()
        if not ordered or [rank for rank, _, _ in ordered] != list(range(1, len(ordered) + 1)):
            raise ValueError(f"Missing or duplicated selection rank in {title}")
        photos.extend(
            (path, section, number)
            for _, path, number in ordered
            if f"lge-wa-{number}" not in excluded_ids
        )
    with ThreadPoolExecutor(max_workers=4) as executor:
        records = list(executor.map(encode_photo, photos))
    manifest = {
        "source": "foto_lavori_lge/01 - Foto per sezione",
        "processing": "Full composition, EXIF orientation applied, metadata removed. WebP quality 83 at 480 px, up to 960 px and up to 2560 px on the longest side; no upscaling.",
        "excludedIds": sorted(excluded_ids),
        "photos": records,
    }
    destination.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{len(records)} photographs prepared.")


if __name__ == "__main__":
    main()
