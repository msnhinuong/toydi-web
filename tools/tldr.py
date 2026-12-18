# -*- coding: utf-8 -*-
"""Khung "Tóm tắt nhanh" đầu mỗi bài Cẩm nang (dạng chữ, có <div class="prose">).

  python3 tools/tldr.py            # tạo/cập nhật mọi bài
  python3 tools/tldr.py <slug>     # một bài

Ý chính lấy tự động: tiêu đề mục (h2) + câu đầu của mục, tối đa 4 ý.
Muốn sửa tay: ghi vào data/tldr.json {slug: [[tiêu đề, câu], ...]} – bản ghi tay được ưu tiên.
"""
import re, html, json, os, sys
import lib

SKIP = re.compile(r'Câu hỏi|Nguồn|Tham khảo|Đọc thêm|Lời kết|Tóm lại|Kết luận', re.I)
BOX = re.compile(r'<div class="tldr">.*?</div>', re.S)


def clean(s):
    return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', s))).strip()


def auto(t):
    a = t.find('<div class="prose">'); b = t.find('</article>')
    p = BOX.sub('', t[a:b]); pts = []
    for m in re.finditer(r'<h2[^>]*>(.*?)</h2>(.*?)(?=<h2|$)', p, re.S):
        h = clean(m.group(1))
        if SKIP.search(h):
            continue
        txt = ' '.join(clean(x) for x in re.findall(r'<(?:p|li)>(.*?)</(?:p|li)>', m.group(2), re.S))
        sents = [x for x in re.split(r'(?<!TS\.)(?<!Th\.)(?<!PGS\.)(?<=[.!?])\s+', txt) if x.strip()]
        s = sents[0].strip() if sents else ''
        if len(s) < 30 and len(sents) > 1:
            s = (s + ' ' + sents[1]).strip()
        if len(s) > 120:
            cut = s[:120].rfind(', ')
            s = s[:cut] + '.' if cut > 50 else ''
        if s:
            pts.append([h, s])
    return pts[:3]


def run(only=None):
    fp = os.path.join(lib.DATA, 'tldr.json')
    manual = json.load(open(fp, encoding='utf-8')) if os.path.exists(fp) else {}
    n = 0
    for f in lib.pages():
        if not f.startswith('cam-nang/') or f.count('/') != 2:
            continue
        slug = f.split('/')[1]
        if only and slug != only:
            continue
        t = lib.read(f)
        if '<div class="prose">' not in t or '<p class="lede">' not in t:
            continue
        pts = manual.get(slug) or auto(t)
        if len(pts) < 2:
            continue
        box = ('<div class="tldr"><p class="tldr-h">Tóm tắt nhanh</p><ul>'
               + ''.join(f'<li><b>{html.escape(h, quote=False)}</b> {html.escape(s, quote=False)}</li>' for h, s in pts)
               + '</ul></div>')
        t2 = BOX.sub('', t)
        t2 = re.sub(r'(<p class="lede">.*?</p>)', lambda m: m.group(1) + box, t2, count=1, flags=re.S)
        if t2 != t:
            lib.write(f, t2); n += 1
    print(n, 'bài cập nhật Tóm tắt nhanh')


if __name__ == '__main__':
    run(sys.argv[1] if len(sys.argv) > 1 else None)
