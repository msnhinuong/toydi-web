# -*- coding: utf-8 -*-
"""Đăng / cập nhật bài Cẩm nang từ file markdown.

  python3 tools/new_post.py content/posts/<slug>.md [--cover anh.jpg]

File md có front matter YAML:
---
slug: trung-rung-la-gi
title: Trứng rung là gì? ...        # H1 + tên thẻ bài
seo: Trứng rung là gì ...          # <title> (không kèm "| Toydi"); bỏ trống = title
excerpt: Mô tả 150–160 ký tự        # meta description + lede + llms.txt
card: Câu ngắn trên thẻ bài          # bỏ trống = excerpt
cat: Nhập môn                       # một trong posts.CATS_ORDER
date: 2026-12-10
products: [whale, swan]              # slug sản phẩm cho "Món được nhắc đến"
faq:
  - q: Câu hỏi?
    a: Trả lời.
sources:
  - name: Tên nguồn
    url: https://...
---
Nội dung markdown: ## H2, ### H3, - list, 1. list, | bảng |, **đậm**,
[chữ](sp:slug) link sản phẩm, [chữ](post:slug) link bài, [chữ](https://...) link ngoài.

Lệnh này: dựng trang bài, cập nhật data/posts.json, trang Cẩm nang (slider 8 bài mới,
lưới tất cả bài, số đếm), sitemap.xml, llms.txt. Bài đã tồn tại thì ghi đè nội dung
nhưng giữ ngày đăng gốc và đặt modified = hôm nay.
"""
import sys, os, datetime, yaml
import lib, posts, images

def main(path, cover=None):
    raw = open(path, encoding='utf-8').read()
    _, fm, body = raw.split('---', 2)
    m = yaml.safe_load(fm)
    today = datetime.date.today().isoformat()
    m['date'] = str(m.get('date') or today)
    m.setdefault('seo', m['title']); m.setdefault('card', m['excerpt'])
    for k in ('products', 'faq', 'sources'): m[k] = m.get(k) or []
    m['faq'] = [[i['q'], i['a']] if isinstance(i, dict) else list(i) for i in m['faq']]
    m['sources'] = [[i['name'], i['url']] if isinstance(i, dict) else list(i) for i in m['sources']]
    assert m['cat'] in posts.CATS_ORDER, f'cat phải thuộc {posts.CATS_ORDER}'
    P = posts.posts(); PR = lib.products(); slugs = {p['slug'] for p in PR}
    miss = [s for s in m['products'] if s not in slugs]
    assert not miss, f'Không có sản phẩm: {miss}'
    old = next((x for x in P if x['slug'] == m['slug']), None)
    if old:
        m['date'] = old['date']; m['modified'] = today; P.remove(old)
    else:
        m['modified'] = m['date']
    x = {k: m[k] for k in ('slug', 'title', 'seo', 'excerpt', 'card', 'cat', 'date', 'modified', 'products', 'faq', 'sources')}
    x['lede'] = x['excerpt']; x['visual'] = False
    if old: P.insert(next((i for i, y in enumerate(P) if y['date'] <= x['date']), len(P)), x)
    else: P.insert(0, x)
    if cover: images.make('blog', cover, x['slug'])
    assert os.path.exists(os.path.join(lib.SITE, 'img/blog', x['slug'] + '.webp')), 'Chưa có ảnh bìa: dùng --cover'
    f = f'cam-nang/{x["slug"]}/index.html'
    R = lib.rel(f)
    os.makedirs(os.path.join(lib.SITE, os.path.dirname(f)), exist_ok=True)
    lib.write(f, posts.render_post(x, posts.md(body, R), P, PR))
    lib.save('posts.json', P)
    posts.update_index(P); posts.update_sitemap(x, today); posts.update_llms(x)
    import tldr; tldr.run(m['slug'])
    print('OK', f)

if __name__ == '__main__':
    a = sys.argv[1:]; cov = None
    if '--cover' in a: i = a.index('--cover'); cov = a[i + 1]; del a[i:i + 2]
    main(a[0], cov)
