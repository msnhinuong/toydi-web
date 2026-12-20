# -*- coding: utf-8 -*-
"""Thư viện chung cho bộ công cụ web Toydi.

Web (nhánh main) là HTML tĩnh. Nhánh source (thư mục này) giữ dữ liệu và công cụ
để sửa, thêm sản phẩm, viết bài và đồng bộ các phần dùng chung.
"""
import html, json, os, re, glob

SRC = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = os.environ.get('TOYDI_SITE', os.path.join(os.path.dirname(SRC), 'toydi-web'))
DATA = os.path.join(SRC, 'data')
DOMAIN = 'https://toydi.vn/'


def e(s):
    return html.escape(str(s), quote=True)


def tq(s):
    """Đổi cặp ngoặc kép thẳng thành ngoặc cong cho chữ hiển thị."""
    return re.sub(r'"([^"]*)"', '“\\1”', str(s))


def vnd(n):
    return f'{int(n):,}'.replace(',', '.') + 'đ'


def rel(path):
    """'san-pham/x/index.html' -> '../../' ; 'index.html' -> ''"""
    if path == '404.html':
        return '/'
    return '../' * path.count('/')


def read(path):
    with open(os.path.join(SITE, path), encoding='utf-8') as f:
        return f.read()


# Link sạch: 'san-pham/x/index.html' -> 'san-pham/x/' ; 'index.html' -> './'
# (Google gộp về 1 địa chỉ; GitHub Pages tự mở index.html của thư mục)
_LK1 = re.compile(r"(?<=/)index\.html(?=[#?\"'`])")
_LK2 = re.compile(r"(?<=[\"'`=])index\.html(?=[#?\"'`])")

def clean_links(s):
    return _LK2.sub('./', _LK1.sub('', s))


def write(path, s):
    if path.endswith(('.html', '.js')):
        s = clean_links(s)
    full = os.path.join(SITE, path)
    os.makedirs(os.path.dirname(full) or '.', exist_ok=True)
    with open(full, 'w', encoding='utf-8') as f:
        f.write(s)


def pages():
    """Mọi trang thật (có thanh bar), không tính trang chuyển hướng."""
    out = []
    for f in sorted(glob.glob('**/*.html', root_dir=SITE, recursive=True)):
        if f.startswith(('vendor/', 'dash/')):
            continue
        s = read(f)
        if '<div class="bar">' in s:
            out.append(f)
    return out


def load(name):
    with open(os.path.join(DATA, name), encoding='utf-8') as f:
        return json.load(f)


def save(name, obj):
    with open(os.path.join(DATA, name), 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
        f.write('\n')


def products():
    return load('products.json')


def by_slug():
    return {p['slug']: p for p in products()}


# ---------- thẻ sản phẩm (dùng ở mọi danh sách) ----------
def _sm(img):
    return img.replace('img/products/', 'img/products/sm/') if '/sm/' not in img else img


def card(p, R):
    sm = p['img'] if '/sm/' in p['img'] else _sm(p['img'])
    xs = sm.replace('/sm/', '/xs/')
    lab = f'<span class="tag">{e(p["label"])}</span>' if p.get('label') else ''
    if p.get('noimg'):
        lab += f'<span class="ph-name">{e(p["name"])}<small>Ảnh đang cập nhật</small></span>'
    frm = 'từ ' if p.get('variants') else ''
    if p.get('oos'):
        btn = '<span class="dm ord-on oos" aria-disabled="true">Hết hàng</span>'
    else:
        btn = (f'<span class="dm ord-on" role="button" tabindex="0" data-add data-slug="{p["slug"]}" '
               f'data-n="{e(p["name"])}" data-p="{p["price"]}" data-img="{sm}">+ Thêm vào giỏ</span>')
    return (f'<a class="card" href="{R}san-pham/{p["slug"]}/"><div class="ph">'
            f'<img src="{R}{sm}" srcset="{R}{xs} 320w, {R}{sm} 600w" sizes="(max-width: 760px) 48vw, 300px" '
            f'alt="{e(p["name"])}" width="600" height="600" loading="lazy">{lab}</div>'
            f'<h3>{e(tq(p["name"]))}</h3><p class="short">{e(tq(p["short"]))}</p><div class="row">'
            f'<span class="price">{frm}{vnd(p["price"])}</span>'
            f'<span class="dm ord-off" data-dm="{e(p["name"])}">Nhắn tin đặt</span>{btn}</div></a>')


CARD_RE = re.compile(r'<a class="card"(?: data-c="[^"]*")? href="(?:\.\./)*san-pham/([a-z0-9-]+)/(?:index\.html)?">.*?</div></a>', re.S)


# ---------- thẻ bài viết ----------
def post_card(x, R, more=False):
    cat = e(x['cat'])
    vis = '<span class="vdot" aria-hidden="true"></span>' if x.get('visual') else ''
    return x  # placeholder, xem posts.py


# ---------- bảng giá cho giỏ hàng (api/prices.json) ----------
def prices_json(P):
    out = {}
    for p in P:
        if p.get('oos'):
            continue
        v = p.get('variants')
        if v:
            for i, (code, label, price) in enumerate(v):
                if code in p.get('oos_v', []):
                    continue
                key = p['slug'] if i == 0 else f"{p['slug']}~{code}"
                out[key] = {'n': f"{p['name']} · {label[:1].lower() + label[1:]}", 'p': price, 'k': p['k']}
        else:
            out[p['slug']] = {'n': p['name'], 'p': p['price'], 'k': p['k']}
    return json.dumps(out, ensure_ascii=False, separators=(',', ':'))


# ---------- <head> ----------
GA = '''<script>if(/\/index\.html$/.test(location.pathname))history.replaceState(null,"",location.pathname.replace(/index\.html$/,"")+location.search+location.hash);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","G-0J67N6PT96");(function(){var d=0,ev=["scroll","pointerdown","keydown","touchstart"];function go(){if(d)return;d=1;ev.forEach(function(e){removeEventListener(e,go)});var s=document.createElement("script");s.async=1;s.src="https://www.googletagmanager.com/gtag/js?id=G-0J67N6PT96";document.head.appendChild(s)}ev.forEach(function(e){addEventListener(e,go,{passive:true,once:true})});addEventListener("load",function(){setTimeout(go,3500)})})()</script>'''


def head(R, title, desc, url, og_type='website', og_image=None, extra=''):
    img = og_image or DOMAIN + 'assets/og.jpg'
    return (f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n{GA}\n'
            f'<title>{e(title)}</title><meta name="description" content="{e(desc)}"><meta name="theme-color" content="#0D0A14"><link rel="canonical" href="{url}">\n'
            f'<link rel="icon" href="{R}assets/logo-round.svg" type="image/svg+xml"><link rel="icon" href="{R}assets/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="{R}assets/apple-touch-icon.png">\n'
            f'<meta name="theme-color" content="#0D0A14"><meta property="og:type" content="{og_type}"><meta property="og:url" content="{url}"><meta property="og:site_name" content="Toydi">'
            f'<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:image" content="{img}"><meta property="og:locale" content="vi_VN">'
            f'<meta name="twitter:card" content="summary_large_image"><link rel="preconnect" href="https://fonts.googleapis.com">'
            f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@500;600&amp;display=swap" media="print" onload="this.media=\'all\'">'
            f'{extra}<link rel="stylesheet" href="{R}style.css"></head>')


HEAD_RE = re.compile(r'<title>(.*?)</title><meta name="description" content="(.*?)">.*?<link rel="canonical" href="(.*?)">.*?<meta property="og:type" content="(.*?)">.*?<meta property="og:image" content="(.*?)">', re.S)


def parse_head(s):
    m = HEAD_RE.search(s)
    return dict(title=html.unescape(m.group(1)), desc=html.unescape(m.group(2)), url=m.group(3), og_type=m.group(4), og_image=m.group(5))


# ---------- phần dùng chung: thanh bar + header, footer ----------
PARTS = {'header': ('<div class="bar">', '</header>'), 'footer': ('<footer>', '</footer>')}


def _tpl(frag, R):
    if not R:
        return frag
    return re.sub(r'((?:href|src)=")' + re.escape(R), r'\1{R}', frag)


def partial(name):
    with open(os.path.join(SRC, 'partials', name + '.html'), encoding='utf-8') as f:
        return f.read()


def apply_partials(s, R):
    for name, (a, b) in PARTS.items():
        i = s.find(a)
        if i < 0:
            continue
        j = s.index(b, i) + len(b)
        s = s[:i] + partial(name).replace('{R}', R) + s[j:]
    return s


def card_sub(m, p, R):
    """Thay thẻ cũ bằng card() mới, giữ data-c (bộ lọc trang chủ) nếu có."""
    c = re.match(r'<a class="card"( data-c="[^"]*")?', m.group(0)).group(1) or ''
    return card(p, R).replace('<a class="card"', '<a class="card"' + c, 1)
