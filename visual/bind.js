/* Visual essay: Bondage – bản đồ vùng, kiểm tra dấu hiệu, đồng hồ hỏi han */
(() => {
  const root = document.querySelector('.ve'); if (!root) return;
  const track = (n, p) => { try { window.tdTrack && window.tdTrack(n, p); } catch (e) {} };

  const spots = root.querySelectorAll('[data-zone]'), zt = root.querySelectorAll('[data-ztxt]');
  const show = (k) => { spots.forEach((s) => s.classList.toggle('on', s.dataset.zone === k)); zt.forEach((t) => t.classList.toggle('on', t.dataset.ztxt === k)); };
  spots.forEach((s) => { const go = () => { show(s.dataset.zone); track('visual_tap', { chart: 'bind_zone', v: s.dataset.zone }); }; s.addEventListener('click', go); s.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go(); } }); });
  zt.forEach((t) => t.addEventListener('click', () => show(t.dataset.ztxt)));
  root.classList.add('bn-js'); show('bap-tay');

  const res = root.querySelector('[data-res]'), box = res && res.closest('.ve-calc');
  const check = () => {
    const on = [...root.querySelectorAll('[data-sign]:checked')], lv = Math.max(0, ...on.map((c) => +c.dataset.lv));
    box.dataset.lv = lv;
    res.textContent = lv === 2 ? 'Cởi ngay và ngừng chơi. Ngồi cạnh, cho uống nước. Tê hoặc yếu tay còn kéo dài sau khi cởi thì đi khám sớm.'
      : lv === 1 ? 'Nới hoặc cởi ngay chỗ đang trói, đừng đợi hết cảnh chơi. Xoa nhẹ, theo dõi vài phút rồi mới tính tiếp.'
        : 'Chưa có dấu hiệu nào. Tiếp tục hỏi han và kiểm tra mỗi vài phút.';
    if (on.length) track('bind_check', { lv });
  };
  root.querySelectorAll('[data-sign]').forEach((c) => c.addEventListener('change', check));

  const clock = root.querySelector('[data-clock]'), now = root.querySelector('[data-now]'), panel = clock && clock.closest('.ve-calc');
  let mins = 5, left = 300, t = null;
  const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const stop = () => { clearInterval(t); t = null; };
  const reset = () => { left = mins * 60; clock.textContent = fmt(left); now.hidden = true; panel.classList.remove('bn-alert'); };
  root.querySelectorAll('[data-int]').forEach((b) => b.addEventListener('click', () => {
    root.querySelectorAll('[data-int]').forEach((x) => x.setAttribute('aria-pressed', x === b)); mins = +b.dataset.int; stop(); reset();
  }));
  root.querySelector('[data-start]').addEventListener('click', () => {
    reset(); stop(); track('bind_timer', { mins });
    t = setInterval(() => {
      left -= 1;
      if (left <= 0) { now.hidden = false; panel.classList.add('bn-alert'); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) {} left = mins * 60; setTimeout(() => { now.hidden = true; panel.classList.remove('bn-alert'); }, 15000); }
      clock.textContent = fmt(left);
    }, 1000);
  });
  root.querySelector('[data-stop]').addEventListener('click', () => { stop(); reset(); });
})();
