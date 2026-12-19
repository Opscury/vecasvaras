#!/usr/bin/env python3
"""Puts Krišs in pastalas: his lower legs from a Picsart edit, the rest untouched.

Why: he stood in tall boots, and the late-19th-century drawings the look was
checked against (LNVM CVVM 244205 and the women's figures; src/content/izskats.ts)
show pastalas for everyday; boots were for best. The edit
(art-src/picsart-2026-12-19/kriss_a.png, Picsart Image Edit, December 2026)
repainted the whole figure in a flatter hand, so only what was boot or trouser
below the knee is taken from it; face, coat, shirt and sash stay the September
painting (art-src/kriss_boots.png). The edit came back with the old outline as
its alpha, so the new legs are keyed off its white paper, and the linen wraps
are toned down to sit with the rest.

    python3 tools/kriss_pastalas.py && python3 tools/build_webp.py kriss.png
"""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage as nd

ROOT = Path(__file__).resolve().parent.parent
OLD = ROOT / 'art-src' / 'kriss_boots.png'
EDIT = ROOT / 'art-src' / 'picsart-2026-12-19' / 'kriss_a.png'
OUT = ROOT / 'art-src' / 'kriss.png'
KNEE = 742            # the row where the new legs take over, with a soft seam above it
LINEN = np.array([0.82, 0.78, 0.68], np.float32)   # the wraps came back paper-white


def main() -> None:
    old = np.asarray(Image.open(OLD).convert('RGBA')).astype(np.float32)
    new = np.asarray(Image.open(EDIT).convert('RGB')).astype(np.float32)
    h, w = old.shape[:2]
    lum = old[..., :3] @ np.array([0.299, 0.587, 0.114], np.float32)
    rows = np.arange(h)[:, None]
    cols = np.arange(w)[None, :]
    # Where the old picture was boot, trouser or nothing: everything below the
    # knee that is not the pale coat hanging at either side.
    coat = (old[..., 3] > 128) & (lum > 92)
    coat = nd.binary_opening(coat, iterations=2)
    zone = (rows > KNEE - 14) & (cols > 96) & (cols < 420) & ~nd.binary_dilation(coat, iterations=2)
    zone |= rows > 905                                   # below the coat's hem it is all legs
    # Key the edit off its paper: white joined to the picture's edge is background.
    paper = new.min(-1) > 238
    lab, _ = nd.label(paper)
    edge = np.unique(np.concatenate([lab[KNEE:, 0], lab[KNEE:, -1], lab[-1, :]]))
    bg = np.isin(lab, edge[edge > 0])
    # Paper caught between the legs and under the coat is not joined to the edge.
    inner = paper & ~bg & (nd.uniform_filter(paper.astype(np.float32), 9) > 0.97)
    alpha_new = nd.gaussian_filter((~(bg | inner)).astype(np.float32), 0.7) * 255
    rgb_new = new.copy()
    wrap = (new.min(-1) > 150) & (new.max(-1) - new.min(-1) < 40)
    tone = nd.gaussian_filter(wrap.astype(np.float32), 0.8)[..., None]
    rgb_new = rgb_new * (1 - tone) + rgb_new * LINEN * tone
    # The edit is cleaner and brighter than the painting it joins: pull its
    # colour in, darken it, and give it the painting's grain.
    grey = rgb_new.mean(-1, keepdims=True)
    rgb_new = (grey + (rgb_new - grey) * 0.72) * 0.86
    rng = np.random.default_rng(1870)
    grain = nd.gaussian_filter(rng.normal(0, 1, (h, w)).astype(np.float32), 0.7)
    rgb_new += (grain / grain.std() * 5.5)[..., None]
    m = nd.gaussian_filter(zone.astype(np.float32), 1.2)
    m *= np.clip((rows - (KNEE - 14)) / 14.0, 0, 1)      # the seam fades in over 14 rows
    m = m[..., None]
    out = np.empty_like(old)
    out[..., :3] = old[..., :3] * (1 - m) + rgb_new * m
    out[..., 3] = old[..., 3] * (1 - m[..., 0]) + alpha_new * m[..., 0]
    Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), 'RGBA').save(OUT)
    print('wrote', OUT.relative_to(ROOT))


if __name__ == '__main__':
    main()
