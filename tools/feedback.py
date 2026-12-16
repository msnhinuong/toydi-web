# -*- coding: utf-8 -*-
"""Gán ảnh feedback đúng món cho từng trang sản phẩm.

  python3 tools/feedback.py

data/feedback.json: [{img, products:[slug..], cats:[nang|chang|...|*], html}]
Mỗi trang san-pham/<slug>/ lấy tối đa 4 ảnh: feedback của chính món đó trước,
rồi feedback các món cùng danh mục, rồi feedback chung của danh mục, rồi feedback chung.
"""
import json, re, hashlib, os, html
import lib

N = 4
SEC = ('<section class="sec wine pfbs"><div class="wrap"><div class="sec-head"><h2>{}</h2>'
       '<p>Ảnh chụp tin nhắn thật, đã che thông tin cá nhân.</p></div><div class="fbgrid">{}</div></div></section>')


def pick(p, FB, cats_of):
    s, cats = p['slug'], set(p.get('cats', []))
    h = lambda x: hashlib.md5((s + x['img']).encode()).hexdigest()   # xáo cố định theo trang
    own = [x for x in FB if s in x['products']]
    same = sorted([x for x in FB if x not in own and any(cats & cats_of.get(q, set()) for q in x['products'])], key=h)
    seen = set(); same = [x for x in same if not (x['products'][0] in seen or seen.add(x['products'][0]))]   # tối đa 1 ảnh mỗi món khác
    catg = sorted([x for x in FB if x not in own and cats & set(x['cats'])], key=h)
    gen = sorted([x for x in FB if not x['products'] and '*' in x['cats']], key=h)
    out = []
    for x in own + same + catg + gen:
        if x not in out:
            out.append(x)
    return out[:N], len(own)


def run():
    FB = json.load(open(os.path.join(lib.DATA, 'feedback.json'), encoding='utf-8'))
    P = lib.products(); cats_of = {p['slug']: set(p.get('cats', [])) for p in P}
    stat = []
    for p in P:
        f = f'san-pham/{p["slug"]}/index.html'
        if not os.path.exists(os.path.join(lib.SITE, f)):
            continue
        t = t0 = lib.read(f)
        sel, own = pick(p, FB, cats_of)
        grid = ''.join(x['html'] for x in sel)
        nm = html.escape(p['name'], quote=False)
        if own and own < len(sel):
            head = f'Khách nói về <em>{nm}</em><span class="h2s">Gợi ý sản phẩm tương tự</span>'
        elif own:
            head = f'Khách nói về <em>{nm}</em>'
        else:
            head = 'Khách nói về <em>sản phẩm tương tự</em>'
        t = re.sub(r'(<section class="sec wine pfbs"><div class="wrap"><div class="sec-head"><h2>).*?(</h2>)',
                   lambda m: m.group(1) + head + m.group(2), t, count=1, flags=re.S)
        if '<section class="sec wine pfbs">' in t:
            t2 = re.sub(r'(<section class="sec wine pfbs">.*?<div class="fbgrid">).*?(</div></div></section>)',
                        lambda m: m.group(1) + grid + m.group(2), t, count=1, flags=re.S)
        else:
            t2 = t.replace('<section class="sec dark"><div class="wrap faqw">', SEC.format(head, grid) + '<section class="sec dark"><div class="wrap faqw">', 1)
        if t2 != t0:
            lib.write(f, t2)
        stat.append((p['slug'], own))
    print(sum(1 for s, o in stat if o), 'trang có feedback đúng món /', len(stat))


if __name__ == '__main__':
    run()
