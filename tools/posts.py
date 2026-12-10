# -*- coding: utf-8 -*-
"""Bài viết Cẩm nang: dữ liệu, thẻ bài, dựng trang bài mới, cập nhật danh sách."""
import html, json, re, os
import lib
from lib import e, tq, vnd, DOMAIN

CATS_ORDER = ['Nhập môn', 'Cho nàng', 'Cho chàng', 'Cặp đôi', 'BDSM', 'Cửa sau', 'Cơ thể', 'Sức khỏe', 'Chăm sóc', 'Bao cao su', 'Quà tặng', 'Về Toydi']


def posts():
    return lib.load('posts.json')


# ---------- thẻ ----------
def post_card(x, R):
    vis = ' data-vis="1"' if x.get('visual') else ''
    badge = '<span class="vbadge"><span class="vdot" aria-hidden="true"></span>Bài tương tác</span>' if x.get('visual') else ''
    s = x['slug']
    return (f'<a class="post" data-cat="{e(x["cat"])}"{vis} href="{R}cam-nang/{s}/index.html"><div class="pc own">'
            f'<img src="{R}img/blog/sm/{s}.webp" srcset="{R}img/blog/xs/{s}.webp 320w, {R}img/blog/sm/{s}.webp 600w" sizes="(max-width: 760px) 48vw, 300px" alt="" width="600" height="400" loading="lazy">{badge}</div>'
            f'<div class="pt"><span class="k">{e(x["cat"])}</span><h3>{e(tq(x["title"]))}</h3><p>{e(tq(x["card"]))}</p></div></a>')


def bs_card(x, R, lazy=False):
    s = x['slug']
    return (f'<a class="bs-card" href="{R}cam-nang/{s}/index.html"><div class="bs-img"><img src="{R}img/blog/{s}.webp" '
            f'srcset="{R}img/blog/sm/{s}.webp 600w, {R}img/blog/md/{s}.webp 800w, {R}img/blog/{s}.webp 1200w" sizes="(max-width: 820px) 92vw, 640px" alt="" width="900" height="600"{' loading="lazy"' if lazy else ''}></div>'
            f'<div class="bs-txt"><span class="k">{e(x["cat"])}</span><h3>{e(tq(x["title"]))}</h3><p>{e(tq(x["card"]))}</p><span class="bs-more">Đọc bài →</span></div></a>')


POST_RE = re.compile(r'<a class="post" data-cat="[^"]*"(?: data-vis="1")? href="(?:\.\./)*cam-nang/([a-z0-9-]+)/index\.html">.*?</div></a>', re.S)
BS_RE = re.compile(r'<a class="bs-card" href="(?:\.\./)*cam-nang/([a-z0-9-]+)/index\.html">.*?</div></a>', re.S)


# ---------- markdown đơn giản -> HTML (cùng quy ước với bài cũ) ----------
def _inline(t, R):
    t = e(t).replace('&quot;', '"').replace('&#x27;', "'")
    t = tq(t)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?!\w)', r'<i>\1</i>', t)

    def link(m):
        txt, href = m.group(1), m.group(2)
        if href.startswith('sp:'):
            return f'<a class="plink" href="{R}san-pham/{href[3:]}/index.html">{txt}</a>'
        if href.startswith('post:'):
            return f'<a class="plink" href="{R}cam-nang/{href[5:]}/index.html">{txt}</a>'
        if href.startswith('cat:'):
            return f'<a class="plink" href="{R}san-pham/index.html?dm={href[4:]}">{txt}</a>'
        return f'<a href="{href}" target="_blank" rel="noopener">{txt}</a>'
    return re.sub(r'\[([^\]]+)\]\(([^)]+)\)', link, t)


def md(src, R):
    out, lines, i = [], src.strip('\n').split('\n'), 0
    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            i += 1; continue
        if ln.startswith('## '):
            out.append(f'<h2>{_inline(ln[3:], R)}</h2>'); i += 1; continue
        if ln.startswith('### '):
            out.append(f'<h3>{_inline(ln[4:], R)}</h3>'); i += 1; continue
        if ln.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].startswith('|'):
                rows.append([c.strip() for c in lines[i].strip('|').split('|')]); i += 1
            head, body = rows[0], [r for r in rows[1:] if not set(''.join(r)) <= set('-: ')]
            th = ''.join(f'<th scope="col">{_inline(c, R)}</th>' for c in head)
            tb = ''.join('<tr>' + ''.join((f'<th scope="row">{_inline(c, R)}</th>' if k == 0 else f'<td>{_inline(c, R)}</td>') for k, c in enumerate(r)) + '</tr>' for r in body)
            out.append(f'<div class="tblw"><table class="tbl"><thead><tr>{th}</tr></thead><tbody>{tb}</tbody></table></div>'); continue
        if re.match(r'^- ', ln):
            items = []
            while i < len(lines) and lines[i].startswith('- '):
                items.append(lines[i][2:]); i += 1
            out.append('<ul>' + ''.join(f'<li>{_inline(x, R)}</li>' for x in items) + '</ul>'); continue
        if re.match(r'^\d+\. ', ln):
            items = []
            while i < len(lines) and re.match(r'^\d+\. ', lines[i]):
                items.append(re.sub(r'^\d+\. ', '', lines[i])); i += 1
            out.append('<ol>' + ''.join(f'<li>{_inline(x, R)}</li>' for x in items) + '</ol>'); continue
        para = []
        while i < len(lines) and lines[i].strip() and not re.match(r'^(## |### |\||- |\d+\. )', lines[i]):
            para.append(lines[i]); i += 1
        out.append(f'<p>{_inline(" ".join(para), R)}</p>')
    return ''.join(out)


# ---------- dựng trang bài ----------
def _ld(x):
    url = f'{DOMAIN}cam-nang/{x["slug"]}/'
    art = {"@context": "https://schema.org", "@type": "Article", "headline": x.get('headline') or tq(x['title']), "description": x['excerpt'], "mainEntityOfPage": url,
           "author": {"@type": "Organization", "name": "Toydi", "url": DOMAIN}, "publisher": {"@type": "Organization", "name": "Toydi", "url": DOMAIN},
           "datePublished": x['date'], "dateModified": x.get('modified', x['date']), "inLanguage": "vi", "image": f'{DOMAIN}img/blog/{x["slug"]}.webp'}
    bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Trang chủ", "item": DOMAIN},
        {"@type": "ListItem", "position": 2, "name": "Cẩm nang", "item": DOMAIN + 'cam-nang/'},
        {"@type": "ListItem", "position": 3, "name": tq(x['title']), "item": url}]}
    s = f'<script type="application/ld+json">{json.dumps(art, ensure_ascii=False)}</script><script type="application/ld+json">{json.dumps(bc, ensure_ascii=False)}</script>'
    if x.get('faq'):
        fq = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in x['faq']]}
        s += f'<script type="application/ld+json">{json.dumps(fq, ensure_ascii=False)}</script>'
    return s


def render_post(x, body_html, allposts, P):
    """x: metadata; body_html: nội dung prose đã render."""
    f = f'cam-nang/{x["slug"]}/index.html'; R = lib.rel(f); s = x['slug']
    title = tq(x['title'])
    hd = lib.head(R, x.get('seo', x['title']) + ' | Toydi', x['excerpt'], f'{DOMAIN}cam-nang/{s}/', 'article', f'{DOMAIN}img/blog/{s}.webp')
    cover = (f'<figure class="acover"><img src="{R}img/blog/{s}.webp" srcset="{R}img/blog/sm/{s}.webp 600w, {R}img/blog/md/{s}.webp 800w, {R}img/blog/{s}.webp 1200w" '
             f'sizes="(max-width: 820px) 92vw, 640px" alt="{e(title)}" width="1200" height="800"></figure>')
    faq = ''
    if x.get('faq'):
        faq = '<section class="afaq"><h2>Câu hỏi thường gặp</h2><div class="faq">' + ''.join(f'<details><summary>{e(tq(q))}</summary><p>{e(tq(a))}</p></details>' for q, a in x['faq']) + '</div></section>'
    src = ''
    if x.get('sources'):
        src = '<div class="srcs"><h3>Nguồn tham khảo</h3><ul>' + ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{e(t)}</a></li>' for t, u in x['sources']) + '</ul></div>'
    art = (f'<article class="wrap art"><div class="crumbs"><a href="{R}index.html">Trang chủ</a> / <a href="{R}cam-nang/index.html">Cẩm nang</a> / {e(x["cat"])}</div>\n'
           f'<span class="k">{e(x["cat"])}</span><h1>{e(title)}</h1><p class="lede">{e(tq(x["excerpt"]))}</p>{cover}\n'
           f'<div class="prose">{body_html}</div>{faq}{src}\n'
           f'<div class="ctas"><a class="pill solid" href="#" data-dm="">Nhắn Toydi tư vấn</a><button class="pill" data-share="{e(title)} – Cẩm nang Toydi">Gửi cho người ấy</button></div></article>\n')
    B = {p['slug']: p for p in P}
    prods = [B[k] for k in x.get('products', []) if k in B]
    sec_p = (f'<section class="sec blush"><div class="wrap"><div class="sec-head"><h2>Món được <em>nhắc đến</em></h2><a class="more" href="{R}san-pham/index.html">Xem tất cả</a></div>'
             f'<div class="grid">{"".join(lib.card(p, R) for p in prods)}</div></div></section>\n') if prods else ''
    rel = [y for y in allposts if y['slug'] != s and y['cat'] == x['cat']][:3]
    if len(rel) < 3:
        rel += [y for y in allposts if y['slug'] != s and y not in rel][:3 - len(rel)]
    sec_r = (f'<section class="sec stone"><div class="wrap"><div class="sec-head"><h2>Đọc <em>tiếp</em></h2><a class="more" href="{R}cam-nang/index.html">Tất cả bài</a></div>'
             f'<div class="posts">{"".join(post_card(y, R) for y in rel)}</div></div></section>\n')
    tpl = lib.read('cam-nang/trung-rung-gia-bao-nhieu/index.html')
    tail = tpl[tpl.index('<footer'):]
    body_start = tpl[tpl.index('</head>') + 7:tpl.index('<div class="bar">')]
    page = (hd + body_start + lib.partial('header').replace('{R}', R) + '<div id="main" tabindex="-1"></div>\n' + _ld(x) + '\n' + art + sec_p + sec_r + tail)
    return lib.apply_partials(page, R)


# ---------- cập nhật trang danh sách Cẩm nang ----------
def update_index(allposts):
    """allposts: mới nhất trước. Viết lại slider 8 bài, số bài, số bài tương tác, lưới tất cả bài."""
    f = 'cam-nang/index.html'; R = lib.rel(f); t = lib.read(f)
    a = t.index('<a class="bs-card"'); b = t.index('</div></div></div></section>', a)
    t = t[:a] + ''.join(bs_card(x, R, k >= 2) for k, x in enumerate(allposts[:8])) + t[b:]
    t = re.sub(r'<p>\d+ bài viết</p>', f'<p>{len(allposts)} bài viết</p>', t, 1)
    t = re.sub(r'Bài tương tác \(\d+\)', f'Bài tương tác ({sum(1 for x in allposts if x.get("visual"))})', t, 1)
    a = t.index('<div class="posts ball">') + len('<div class="posts ball">'); b = t.index('</div></div></section>', a)
    t = t[:a] + ''.join(post_card(x, R) for x in allposts) + t[b:]
    lib.write(f, t)


def update_sitemap(x, today=None):
    """Thêm URL bài mới nếu chưa có; mọi lastmod = ngày build (giống bản build cũ)."""
    import datetime
    today = today or datetime.date.today().isoformat()
    f = 'sitemap.xml'; t = lib.read(f); loc = f'{DOMAIN}cam-nang/{x["slug"]}/'
    if f'<loc>{loc}</loc>' not in t:
        t = t.replace('</urlset>', f'<url><loc>{loc}</loc><lastmod>{today}</lastmod></url>\n</urlset>')
    t = re.sub(r'<lastmod>[^<]*</lastmod>', f'<lastmod>{today}</lastmod>', t)
    lib.write(f, t)


def update_llms(x):
    f = 'llms.txt'; t = lib.read(f); url = f'{DOMAIN}cam-nang/{x["slug"]}/'
    line = f'- [{x["title"].replace("“", chr(34)).replace("”", chr(34))}]({url}): {x["excerpt"]}'
    if f']({url})' in t:
        return
    else:
        lines = t.split('\n'); idx = max(i for i, l in enumerate(lines) if '/cam-nang/' in l and l.startswith('- ['))
        lines.insert(idx + 1, line); t = '\n'.join(lines)
    lib.write(f, t)
