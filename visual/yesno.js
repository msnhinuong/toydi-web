/* Visual essay: BDSM là gì – cặp chữ, đèn safeword, danh sách Có / Có thể / Không */
(() => {
  const { root, data, R, vnd, track } = window.VE || {};
  if (!root || !data) return;

  // 3 cặp chữ
  const pairs = root.querySelectorAll('[data-pair]'), ptxt = root.querySelectorAll('[data-pairtxt]');
  const showPair = (k) => { pairs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.pair === k)); ptxt.forEach((t) => t.classList.toggle('on', t.dataset.pairtxt === k)); };
  pairs.forEach((b) => b.addEventListener('click', () => { showPair(b.dataset.pair); track('visual_tap', { chart: 'bdsm_pair', v: b.dataset.pair }); }));
  root.classList.add('bd-js'); showPair('bd');

  // đèn safeword
  const lights = root.querySelectorAll('[data-light]'), ltxt = root.querySelectorAll('[data-lighttxt]');
  lights.forEach((b) => b.addEventListener('click', () => {
    lights.forEach((x) => x.setAttribute('aria-pressed', x === b));
    ltxt.forEach((t) => t.classList.toggle('on', t.dataset.lighttxt === b.dataset.light));
    track('visual_tap', { chart: 'safeword', v: b.dataset.light });
  }));

  // danh sách Có / Có thể / Không
  const A = data.acts, pick = {};
  const out = root.querySelector('[data-out]'), sug = root.querySelector('[data-sug]'), copied = root.querySelector('[data-copied]');
  const N = { co: root.querySelector('[data-n="co"]'), cothe: root.querySelector('[data-n="cothe"]'), khong: root.querySelector('[data-n="khong"]') };
  const names = (v) => A.filter((a) => pick[a.k] === v).map((a) => a.t.toLowerCase());
  const text = () => {
    const c = names('co'), m = names('cothe'), k = names('khong');
    if (!c.length && !m.length && !k.length) return '';
    return ['Danh sách BDSM của mình (làm trên toydi.vn):',
      c.length ? 'Có: ' + c.join(', ') + '.' : '', m.length ? 'Có thể, cần nói thêm: ' + m.join(', ') + '.' : '', k.length ? 'Không: ' + k.join(', ') + '.' : '',
      'Safeword: Đỏ là dừng, Vàng là chậm lại.', 'Còn bạn thì sao?'].filter(Boolean).join('\n');
  };
  const update = () => {
    Object.keys(N).forEach((v) => { N[v].textContent = A.filter((a) => pick[a.k] === v).length; });
    const t = text();
    out.textContent = t ? t.split('\n').slice(1, -2).join(' ') : 'Chọn ít nhất một dòng bên cạnh.';
    copied.hidden = true;
    const want = A.filter((a) => pick[a.k] === 'co' || pick[a.k] === 'cothe');
    const prods = [...new Map(want.filter((a) => a.p).map((a) => [a.p.slug, a.p])).values()].slice(0, 3);
    const posts = [...new Set(want.map((a) => a.post).filter(Boolean))].slice(0, 2);
    sug.replaceChildren();
    if (prods.length) {
      const h = document.createElement('p'); h.className = 'bd-lab'; h.textContent = 'Món hợp với danh sách của bạn'; sug.append(h);
      prods.forEach((p) => { const a = document.createElement('a'); a.className = 'bd-mini'; a.href = `${R}san-pham/${p.slug}/index.html`; a.innerHTML = `<img src="${R}${p.img}" alt="" width="56" height="56" loading="lazy"><span></span>`; a.querySelector('span').textContent = `${p.name} · ${vnd(p.price)}`; sug.append(a); });
    }
    const T = { 'bondage-troi-an-toan': 'Trói sao cho an toàn', 'spanking-impact-play-an-toan': 'Spanking: vùng nên và không nên', 'sensation-play-bit-mat-nen-da-lanh': 'Sensation play: bịt mắt, nến, đá lạnh', 'fantasy-nhap-vai-cho-nguoi-moi': 'Nhập vai cho người mới' };
    posts.forEach((s) => { const a = document.createElement('a'); a.className = 'plink bd-postl'; a.href = `${R}cam-nang/${s}/index.html`; a.textContent = 'Đọc trước: ' + (T[s] || s); sug.append(a); });
  };
  root.querySelectorAll('.bd-row').forEach((row) => {
    const k = row.dataset.act, bs = row.querySelectorAll('button');
    bs.forEach((b) => b.addEventListener('click', () => {
      const on = pick[k] !== b.dataset.v; pick[k] = on ? b.dataset.v : undefined;
      bs.forEach((x) => x.setAttribute('aria-pressed', on && x === b));
      update();
    }));
  });
  root.querySelector('[data-reset]').addEventListener('click', () => { Object.keys(pick).forEach((k) => delete pick[k]); root.querySelectorAll('.bd-seg button').forEach((b) => b.setAttribute('aria-pressed', 'false')); update(); });
  root.querySelector('[data-copy]').addEventListener('click', () => {
    const t = text(); if (!t) { out.textContent = 'Chọn ít nhất một dòng trước khi sao chép.'; return; }
    const done = () => { copied.hidden = false; track('bdsm_list_copy', { n: Object.values(pick).filter(Boolean).length }); };
    const fallback = () => { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'absolute'; ta.style.left = '-9999px'; document.body.append(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, fallback); else fallback();
  });
  update();

  // chấm người
  root.querySelectorAll('[data-dots]').forEach((d) => { const n = +d.dataset.dots; d.innerHTML = '<i></i>'.repeat(n); });
})();
