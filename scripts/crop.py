"""Trims the empty dark band below the content of a screenshot (needs Pillow and numpy)."""
import sys
import numpy as np
from PIL import Image

for path in sys.argv[1:]:
    im = Image.open(path).convert("RGB")
    a = np.asarray(im).astype(int)
    rows = np.where((np.abs(a - a[-1, 0]).sum(axis=2) > 12).any(axis=1))[0]
    if len(rows):
        im.crop((0, 0, a.shape[1], min(a.shape[0], rows[-1] + 33))).save(path, optimize=True)
