# -*- coding: utf-8 -*-
"""Áp partials/header.html và partials/footer.html lên mọi trang."""
import lib
n = 0
for f in lib.pages():
    t = lib.read(f); g = lib.apply_partials(t, lib.rel(f))
    if g != t: lib.write(f, g); n += 1
print(n, 'trang đổi')
