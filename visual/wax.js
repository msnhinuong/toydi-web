/* Visual essay: Sensation play – khay cảm giác, nhiệt kế sáp, thước độ cao, checklist */
(() => {
  const { root, data, track } = window.VE || {};
  if (!root || !data) return;

  const D = data.deck; let bag = [];
  const card = root.querySelector('[data-card]'), kind = root.querySelector('[data-kind]'), txt = root.querySelector('[data-cardtxt]'), left = root.querySelector('[data-left]');
  root.querySelector('[data-draw]').addEventListener('click', () => {
    if (!bag.length) bag = D.map((_, i) => i).sort(() => Math.random() - 0.5);
    const [k, t, d] = D[bag.pop()];
    card.dataset.k = k; kind.textContent = t; txt.textContent = d; card.classList.remove('flip'); void card.offsetWidth; card.classList.add('flip');
    left.textContent = bag.length ? `Còn ${bag.length} lá` : 'Hết lá, rút tiếp để xáo lại';
    track('visual_tap', { chart: 'sense_deck', v: k });
  });

  const rows = root.querySelectorAll('[data-wax]'), wt = root.querySelectorAll('[data-waxtxt]');
  const show = (i) => { rows.forEach((r) => r.classList.toggle('on', r.dataset.wax === i)); wt.forEach((t) => t.classList.toggle('on', t.dataset.waxtxt === i)); };
  rows.forEach((r) => { const go = () => { show(r.dataset.wax); track('visual_tap', { chart: 'wax', v: r.dataset.wax }); }; r.addEventListener('click', go); r.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } }); });
  root.classList.add('wx-js'); show('0');

  const h = root.querySelector('#wx-h'), hout = root.querySelector('#wx-hout'), hans = root.querySelector('[data-hans]'), drop = root.querySelector('[data-drop]');
  const upd = () => {
    const v = +h.value; hout.textContent = v + ' cm';
    hans.textContent = v < 30 ? 'Quá gần. Giọt sáp chạm da khi còn nóng, dễ bỏng.' : v <= 60 ? 'Vừa. Bắt đầu ở mức cao, hạ dần nếu người nhận muốn ấm hơn.' : 'Cao. Giọt nguội hơn khi chạm da, hợp để làm quen lần đầu.';
    drop.parentElement.style.setProperty('--h', ((v - 10) / 70).toFixed(2)); drop.dataset.z = v < 30 ? 'hot' : v <= 60 ? 'ok' : 'cool';
  };
  h.addEventListener('input', upd); h.addEventListener('change', () => track('wax_height', { cm: h.value })); upd();

  const cbs = root.querySelectorAll('[data-wstep]'), ready = root.querySelector('[data-ready]');
  cbs.forEach((c) => c.addEventListener('change', () => {
    const n = [...cbs].filter((x) => x.checked).length;
    ready.textContent = n === cbs.length ? 'Sẵn sàng. Châm nến, chờ sáp chảy, thử một giọt lên cổ tay mình trước.' : `Đã xong ${n}/${cbs.length} bước.`;
    ready.classList.toggle('on', n === cbs.length);
  }));
})();
