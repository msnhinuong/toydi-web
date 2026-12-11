# -*- coding: utf-8 -*-
"""Đổi api/prices.json cho đợt 12.12.  python3 tools/sale_1212.py on|off"""
import sys, lib
if sys.argv[1] == 'on':
    lib.write('api/prices.json', open(lib.os.path.join(lib.SRC, 'data/prices-sale-1212.json'), encoding='utf-8').read())
else:
    lib.write('api/prices.json', lib.prices_json(lib.products()))
print('prices.json ->', sys.argv[1])
