#!/usr/bin/env python3
"""Takes the engraved lines off the stone on the title painting.

Why: the cult stones of Zemgale carry natural footprints or pecked cup hollows,
or nothing; none has engraved lines (A. Grīnbergs, 2012; src/content/izskats.ts).
The lines are a few pixels wide: the face keeps its own light and shade,
blurred just enough to lose them, and gets back a speckle with the spread of the clean granite
higher up the same stone. No
generation; the rest of the painting is untouched.

    python3 tools/plain_stone.py     # art-src/bg/title.jpg -> public/art/title.webp too

Needs opencv-python-headless, numpy, Pillow. The untouched painting is
art-src/bg/title_engraved.jpg.
"""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'art-src' / 'bg' / 'title_engraved.jpg'
DST = ROOT / 'art-src' / 'bg' / 'title.jpg'
WEBP = ROOT / 'public' / 'art' / 'title.webp'
# The part of the stone's face that carries the lines, in the painting's pixels.
FACE = np.array([[604, 372], [640, 352], [762, 372], [778, 470], [784, 620], [772, 690],
                 [700, 740], [630, 700], [610, 560]], np.int32)
DONOR = (690, 300, 730, 340)   # clean granite higher up the same stone, measured for its spread
SIGMA = 5.0                    # blur that keeps shading and loses a cut


def main() -> None:
    im = cv2.imread(str(SRC))
    face = np.zeros(im.shape[:2], np.uint8)
    cv2.fillPoly(face, [FACE], 255)
    # Keep the face's own light and shade (blurred wide enough that a cut a few
    # pixels across is gone), and lay granite speckle back over it.
    f = im.astype(np.float32)
    low = cv2.GaussianBlur(f, (0, 0), SIGMA)
    x0, y0, x1, y1 = DONOR
    spread = (f - low)[y0:y1, x0:x1].std()
    rng = np.random.default_rng(1870)
    h, w = im.shape[:2]
    # Granite speckle is close to noise at two sizes; one value for all three
    # channels, so the grain stays grey.
    fine = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 0.9)
    coarse = cv2.GaussianBlur(rng.normal(0, 1, (h, w)).astype(np.float32), (0, 0), 2.4)
    tex = fine / fine.std() * 0.9 + coarse / coarse.std() * 0.35
    tex = (tex / tex.std() * spread * 0.9)[..., None]
    soft = cv2.GaussianBlur(face.astype(np.float32) / 255, (0, 0), 6.0)[..., None]
    res = np.clip(f * (1 - soft) + (low + tex) * soft, 0, 255).astype(np.uint8)
    mask = face // 255
    cv2.imwrite(str(DST), res, [cv2.IMWRITE_JPEG_QUALITY, 95])
    Image.open(DST).save(WEBP, 'WEBP', quality=82, method=6)
    print(f'resurfaced {int(mask.sum())} px of the stone face')


if __name__ == '__main__':
    main()
