from __future__ import annotations

import shutil
from pathlib import Path

import cv2
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
ASSETS = Path(
    r"C:\Users\ROHIT\.grok\agent-host-daemon\projects"
    r"\C-Users-ROHIT-Downloads-New-folder-6-new-portfolio\assets"
)
DL = Path(r"C:\Users\ROHIT\Downloads")
IMG_OUT = ROOT / "images"
VID_OUT = ROOT / "videos"
QUALITY = 88
MAX_W = 1400
POSTER_W = 720

VIDEOS = [
    (
        DL / "SaveClip.App_AQNdn01Q0sObhQegvDg4i_c0dpP2hy9C7rY6f5RFwGKjkHIpe3r8nhEmEK1Ei-gBVoPLtgsLm2rFbRFy6B7wNPDHcjI7BLvxynpPudo.mp4",
        "reel-01.mp4",
        "reel-01-poster.jpg",
    ),
    (
        DL / "SaveClip.App_AQNIFJgoRIyDmQ4ddln9PoiEgiqDfbLSe00FOivaLcgngAygd4ePUaYb7FYmNSUeiyx8qs40gCf61F7ZVCP5I4vwWqRSg4Fm0O99xaM (1).mp4",
        "reel-02.mp4",
        "reel-02-poster.jpg",
    ),
    (
        DL / "SaveClip.App_AQMPtnZnMPT_V0YZkyeh9aleb4InmVohLe64snOtptShsGRFNeYGMHALDPPLKY2Bkd05XCFFe5Vclrk2tjAp_Zups8c2gilL5kEjDro.mp4",
        "reel-03.mp4",
        "reel-03-poster.jpg",
    ),
]

PHOTOS = [
    (
        ASSETS / "SaveClip.App_854625370_18112368470524101_4999682642699963624_n-360a6b3f-01c0-4356-91ba-0ccd1491e4bc.jpg",
        "fest-saree.jpg",
        "fest-saree-900.jpg",
    ),
    (
        ASSETS / "SaveClip.App_825320521_18109894394524101_2947746888305159329_n-ba2faebd-b964-4fff-ad00-aeeb25862e85.jpg",
        "culture-look.jpg",
        "culture-look-900.jpg",
    ),
    (
        ASSETS / "SaveClip.App_758357103_18101375429524101_1917859352196875805_n-60ba37e5-2dc2-499c-8111-c262b38f8286.jpg",
        "travel-falls.jpg",
        "travel-falls-900.jpg",
    ),
    (
        ASSETS / "SaveClip.App_758422723_18101375378524101_4871126089629466864_n-2d9de299-5724-42d1-a501-adc126942d66.jpg",
        "travel-hills.jpg",
        "travel-hills-900.jpg",
    ),
]


def save_jpg(im: Image.Image, path: Path, w: int | None = None) -> tuple[int, int]:
    im = ImageOps.exif_transpose(im.convert("RGB"))
    if w and im.width > w:
        h = int(im.height * (w / im.width))
        im = im.resize((w, h), Image.Resampling.LANCZOS)
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "JPEG", quality=QUALITY, optimize=True)
    return im.size


def poster_from_video(src: Path, dest: Path) -> tuple[int, int]:
    cap = cv2.VideoCapture(str(src))
    ok, frame = cap.read()
    cap.release()
    if not ok:
        raise RuntimeError(f"no frame: {src}")
    frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
    im = Image.fromarray(frame)
    return save_jpg(im, dest, POSTER_W)


def main() -> None:
    VID_OUT.mkdir(exist_ok=True)
    for src, vname, poster_name in VIDEOS:
        if not src.exists():
            raise FileNotFoundError(src)
        shutil.copy2(src, VID_OUT / vname)
        poster_from_video(src, IMG_OUT / poster_name)
        print("video", vname, "poster", poster_name)

    for src, full, small in PHOTOS:
        if not src.exists():
            raise FileNotFoundError(src)
        im = Image.open(src)
        fw, fh = save_jpg(im, IMG_OUT / full, MAX_W)
        sw, sh = save_jpg(Image.open(IMG_OUT / full), IMG_OUT / small, 900)
        print("photo", full, fw, fh, "small", sw, sh)


if __name__ == "__main__":
    main()