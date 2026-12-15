# -*- coding: utf-8 -*-
"""Đồng bộ sản phẩm từ data/products.json ra toàn bộ web.

  python3 tools/products.py sync

Sửa giá / tên / mô tả ngắn / nhãn / hết hàng (oos) trong data/products.json rồi chạy sync:
  - window.PRODUCTS trên mọi trang (tìm kiếm, lọc, giỏ hàng)
  - api/prices.json (giá đơn hàng khi thanh toán)
  - mọi thẻ sản phẩm <a class="card"> trên mọi trang
  - trang sản phẩm: giá hiển thị + nút đặt hàng (data-p)
Không có gì đổi thì không ghi file nào.
"""
import sys, json, re
import lib

PJ_RE = re.compile(r'window\.PRODUCTS=\[.*?\];')

def products_js(P):
    return 'window.PRODUCTS=' + json.dumps(P, ensure_ascii=False) + ';'

def sync():
    P = lib.products(); B = lib.by_slug(); js = products_js(P); changed = []
    for f in lib.pages():
        t = lib.read(f); R = lib.rel(f); o = t
        t = PJ_RE.sub(lambda m: js, t)
        t = lib.CARD_RE.sub(lambda m: lib.card_sub(m, B[m.group(1)], R) if m.group(1) in B else m.group(0), t)
        if t != o: lib.write(f, t); changed.append(f)
    for p in P:
        f = f'san-pham/{p["slug"]}/index.html'
        try: t = lib.read(f)
        except FileNotFoundError: continue
        m = re.search(r'"offers": \{"@type": "Offer", "price": (\d+)', t)
        if not m or int(m.group(1)) == p['price']: continue
        if p.get('variants'):
            print('  ! có phân loại, sửa giá trang tay:', f); continue
        o, n = int(m.group(1)), p['price']; ov, nv = lib.vnd(o), lib.vnd(n)
        t = t.replace(f'"price": {o}, "priceCurrency"', f'"price": {n}, "priceCurrency"')
        t = t.replace(f'Giá {ov}', f'Giá {nv}')
        t = t.replace(f'data-vprice>{ov}<', f'data-vprice>{nv}<')
        t = t.replace(f'<td class="me">{ov}</td>', f'<td class="me">{nv}</td>')
        t = re.sub(rf'(data-slug="{p["slug"]}" data-n="[^"]*" data-p="){o}"', rf'\g<1>{n}"', t)
        t = t.replace(f'|{o}|img/products/sm/{p["slug"]}', f'|{n}|img/products/sm/{p["slug"]}')
        lib.write(f, t); changed.append(f)
        print(f'  giá {p["slug"]}: {ov} -> {nv} (bảng so sánh ở trang sản phẩm khác: kiểm tra tay)')
    pj = lib.prices_json(P)
    if lib.read('api/prices.json') != pj: lib.write('api/prices.json', pj); changed.append('api/prices.json')
    if sync_llms(P): changed.append('llms.txt')
    print(len(changed), 'file đổi'); [print(' ', c) for c in changed[:40]]
    return changed


LLMS_CATS = [('Cho nàng', 'nang'), ('Cho chàng', 'chang'), ('Cặp đôi & yêu xa', 'capdoi'), ('Cửa sau', 'cuasau'), ('BDSM', 'bdsm'), ('Bao cao su', 'bcs'), ('Gel & chăm sóc', 'gel')]

def llms_lines(P):
    out = {}
    for lab, c in LLMS_CATS:
        items = [p for p in P if c in p['cats'] and not p.get('oos')]
        out[lab] = f'- {lab}: ' + ', '.join(f'[{p["name"]}]({lib.DOMAIN}san-pham/{p["slug"]}/) {lib.vnd(p["price"])}' for p in items)
    return out

def sync_llms(P):
    t = lib.read('llms.txt'); L = llms_lines(P); o = t
    for lab, line in L.items():
        t = re.sub(rf'^- {re.escape(lab)}: \[[^\n]*$', lambda m: line, t, flags=re.M)
    if t != o: lib.write('llms.txt', t); return True
    return False


if __name__ == '__main__':
    sync()
