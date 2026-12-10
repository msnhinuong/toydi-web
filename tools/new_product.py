# -*- coding: utf-8 -*-
"""Thêm sản phẩm mới bằng cách nhân bản trang của một sản phẩm tương tự.

  python3 tools/new_product.py content/products/<slug>.yml [--img anh.jpg]

YAML:
  slug: may-rung-abc
  clone: thien-nga-swan        # trang mẫu cùng kiểu (bố cục, khối)
  name: Máy rung ABC
  price: 450000
  short: Mô tả ngắn trên thẻ
  cats: [nang]                 # nang chang capdoi cuasau bdsm bcs gel
  tags: [moi]
  label: MỚI
  bdsm: false
  k: toy                       # toy / bcs / gel ... (giống sản phẩm mẫu)

Lệnh này tạo san-pham/<slug>/index.html (đổi tên, slug, giá, mô tả ngắn từ trang mẫu),
thêm vào data/products.json, chạy products.sync (thẻ, tìm kiếm, giỏ, prices.json, llms.txt)
và thêm vào sitemap. Nội dung chi tiết (tính năng, thông số, FAQ, feedback, ảnh gallery)
vẫn là của trang mẫu: sửa tiếp trong trang mới; danh sách cần sửa được in ra cuối lệnh.
"""
import sys, os, re, yaml, datetime
import lib, products, images

def main(path, img=None):
    m = yaml.safe_load(open(path, encoding='utf-8'))
    P = lib.products(); B = {p['slug']: p for p in P}
    assert m['slug'] not in B, 'slug đã tồn tại'
    src = B[m['clone']]
    if img: images.make('product', img, m['slug'])
    p = {'slug': m['slug'], 'name': m['name'], 'price': int(m['price']), 'img': f'img/products/sm/{m["slug"]}.webp',
         'short': m['short'], 'cats': m.get('cats', src['cats']), 'tags': m.get('tags', []), 'label': m.get('label', ''),
         'bdsm': bool(m.get('bdsm', False)), 'k': m.get('k', src['k'])}
    t = lib.read(f'san-pham/{src["slug"]}/index.html')
    # giữ nguyên thẻ sản phẩm khác và bảng so sánh, chỉ thay phần của sản phẩm mẫu
    keep = []
    def stash(mm):
        keep.append(mm.group(0)); return f'\x00{len(keep)-1}\x00'
    t = lib.CARD_RE.sub(stash, t)
    o, n = src['price'], p['price']
    t = t.replace(src['name'], p['name']).replace(src['slug'], p['slug']).replace(src['short'], p['short'])
    t = t.replace(f'"price": {o}, "priceCurrency"', f'"price": {n}, "priceCurrency"')
    t = t.replace(f'Giá {lib.vnd(o)}', f'Giá {lib.vnd(n)}').replace(f'data-vprice>{lib.vnd(o)}<', f'data-vprice>{lib.vnd(n)}<')
    t = t.replace(f'<td class="me">{lib.vnd(o)}</td>', f'<td class="me">{lib.vnd(n)}</td>')
    t = re.sub(rf'(data-slug="{p["slug"]}" data-n="[^"]*" data-p="){o}"', rf'\g<1>{n}"', t)
    t = t.replace(f'|{o}|img/products/sm/{p["slug"]}', f'|{n}|img/products/sm/{p["slug"]}')
    t = re.sub('\x00(\\d+)\x00', lambda mm: keep[int(mm.group(1))], t)
    lib.write(f'san-pham/{p["slug"]}/index.html', t)
    P.insert(P.index(src) + 1, p); lib.save('products.json', P)
    products.sync()
    sm = lib.read('sitemap.xml'); loc = f'{lib.DOMAIN}san-pham/{p["slug"]}/'
    if loc not in sm:
        today = datetime.date.today().isoformat()
        a = sm.index(f'<url><loc>{lib.DOMAIN}san-pham/{src["slug"]}/</loc>'); b = sm.index('\n', a) + 1
        lib.write('sitemap.xml', sm[:b] + f'<url><loc>{loc}</loc><lastmod>{today}</lastmod></url>\n' + sm[b:])
    # ảnh còn thiếu
    miss = sorted({u for u in re.findall(r'(?:src|href)="(?:\.\./)*((?:img|vid)/[^"#?]+)"', t) if p['slug'] in u and not os.path.exists(os.path.join(lib.SITE, u))})
    miss += sorted({u for u in re.findall(r'(?:\.\./)*((?:img|vid)/\S+?\.(?:webp|jpg|mp4))', t) if p['slug'] in u and not os.path.exists(os.path.join(lib.SITE, u))} - set(miss))
    print('OK san-pham/%s/index.html' % p['slug'])
    print('Cần sửa tay trong trang mới: chips, o-fit, o-hl, slider, tính năng, kích thước, cách dùng, thông số, bảng so sánh, feedback, FAQ, mô tả meta.')
    if miss: print('Ảnh/video còn thiếu:'); [print('  ', u) for u in miss]

if __name__ == '__main__':
    a = sys.argv[1:]; im = None
    if '--img' in a: i = a.index('--img'); im = a[i + 1]; del a[i:i + 2]
    main(a[0], im)
