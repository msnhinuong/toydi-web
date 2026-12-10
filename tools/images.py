# -*- coding: utf-8 -*-
"""Tạo ảnh webp đúng kích thước web.
  python3 tools/images.py blog <ảnh gốc> <slug>      -> img/blog/{slug}.webp 1200x800 + md/sm/xs
  python3 tools/images.py product <ảnh gốc> <slug>   -> img/products/{slug}.webp 1200x1200 + md/sm/xs
"""
import sys, os
from PIL import Image, ImageOps
import lib

def _fit(im, w, h):
    return ImageOps.fit(im.convert('RGB'), (w, h), Image.LANCZOS)

def make(kind, src, slug):
    im = Image.open(src); im = ImageOps.exif_transpose(im)
    if kind == 'blog':
        base, sizes = 'img/blog', [('', 1200, 800), ('md', 800, 533), ('sm', 600, 400), ('xs', 320, 213)]
    else:
        base, sizes = 'img/products', [('', 1200, 1200), ('md', 800, 800), ('sm', 600, 600), ('xs', 320, 320)]
    big = _fit(im, sizes[0][1], sizes[0][2])
    for d, w, h in sizes:
        out = os.path.join(lib.SITE, base, d, f'{slug}.webp')
        os.makedirs(os.path.dirname(out), exist_ok=True)
        (big if d == '' else big.resize((w, h), Image.LANCZOS)).save(out, 'WEBP', quality=82, method=6)
        print('->', os.path.relpath(out, lib.SITE))

if __name__ == '__main__':
    make(sys.argv[1], sys.argv[2], sys.argv[3])
