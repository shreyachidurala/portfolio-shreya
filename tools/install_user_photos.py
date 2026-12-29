"""One-off: install 7 user photos into images/ as optimized JPEGs."""
from __future__ import annotations

import os
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(r"C:\Users\ROHIT\Downloads\New folder (6)\new-portfolio")
ASSETS = Path(
    r"C:\Users\ROHIT\.grok\agent-host-daemon\projects"
    r"\C-Users-ROHIT-Downloads-New-folder-6-new-portfolio\assets"
)
OUT = ROOT / "images"
QUALITY = 86

SOURCES = {
    "p1": ASSETS / "prompt-02f907f4-7b69-40df-be1c-5ffe7b2111be.png",
    "p2": ASSETS / "prompt-a03c3df1-44af-4a00-9336-87e03ce0072f.png",
    "p3": ASSETS / "prompt-f4324102-cff4-48c7-a84f-eb99be34a439.png",
    "p4": ASSETS / "prompt-95404647-8d94-4cd8-9ca1-eef8b14a980c.jpg",
    "p5": ASSETS / "prompt-6674c0be-b9ae-40d4-8fef-cb1341609e3e.png",
    "p6": ASSETS / "prompt-f6a1917f-9528-48f7-a04a-d09bc753b98e.png",
    "p7": ASSETS / "prompt-f87583c3-1161-441d-b032-bd36323cfc95.png",
}


def load(key: str) -> Image.Image:
    im = Image.open(SOURCES[key])
    return ImageOps.exif_transpose(im).convert("RGB")


def resize_max(im: Image.Image, max_w: int, max_h: int | None = None) -> Image.Image:
    w, h = im.size
    if max_h is None:
        if w <= max_w:
            return im.copy()
        nh = round(h * max_w / w)
        return im.resize((max_w, nh), Image.Resampling.LANCZOS)
    scale = min(max_w / w, max_h / h, 1.0)
    if scale >= 1.0:
        return im.copy()
    return im.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)


def cover_crop(im: Image.Image, tw: int, th: int, focus_y: float = 0.35) -> Image.Image:
    """Cover-crop to tw×th; focus_y is vertical anchor 0..1 for crop window."""
    w, h = im.size
    scale = max(tw / w, th / h)
    nw, nh = round(w * scale), round(h * scale)
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)
    x = max(0, (nw - tw) // 2)
    y = max(0, min(nh - th, int((nh - th) * focus_y)))
    y = max(0, min(y, nh - th))
    return im.crop((x, y, x + tw, y + th))


def save_jpeg(im: Image.Image, name: str) -> None:
    path = OUT / name
    im.save(path, "JPEG", quality=QUALITY, optimize=True, progressive=True)
    print("wrote", name, im.size)


def main() -> None:
    cache: dict[str, Image.Image] = {}

    def src(key: str) -> Image.Image:
        if key not in cache:
            cache[key] = load(key)
        return cache[key]

    # Portrait slots — p1 peach polka-dot
    for name, mw in [("portrait.jpg", 864), ("portrait-900.jpg", 900), ("glam.jpg", 864), ("glam-900.jpg", 900)]:
        save_jpeg(resize_max(src("p1"), mw), name)

    # Café — p5
    save_jpeg(resize_max(src("p5"), 864), "cafe.jpg")
    save_jpeg(resize_max(src("p5"), 720), "cafe-720.jpg")

    # IG verticals — max width 720 (native smaller kept)
    verticals = {
        "ig-00.jpg": "p4",
        "ig-01.jpg": "p2",
        "ig-02.jpg": "p6",
        "ig-03.jpg": "p4",
        "ig-07.jpg": "p7",
        "ig-08.jpg": "p3",
        "ig-09.jpg": "p6",
    }
    for name, key in verticals.items():
        save_jpeg(resize_max(src(key), 720), name)

    save_jpeg(resize_max(src("p6"), 800), "ig-09-800.jpg")

    # Beauty square — p4
    save_jpeg(resize_max(src("p4"), 1024, 1024), "ig-04.jpg")
    save_jpeg(resize_max(src("p4"), 720, 720), "ig-04-720.jpg")

    # Wave banners 16:9 — not hero
    save_jpeg(cover_crop(src("p4"), 1280, 720, 0.32), "wave-beauty.jpg")
    save_jpeg(cover_crop(src("p6"), 1280, 720, 0.38), "wave-story.jpg")
    save_jpeg(cover_crop(src("p3"), 1280, 720, 0.42), "wave-about.jpg")


if __name__ == "__main__":
    main()