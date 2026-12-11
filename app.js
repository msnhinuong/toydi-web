/* ---------- Noel: 00:00 16/12 – 23:59 26/12 (giờ VN), tự tắt ---------- */
(function(){
  var S=Date.parse('2026-12-16T00:00:00+07:00'),E=Date.parse('2026-12-27T00:00:00+07:00'),n=Date.now();
  if(n<S||n>=E)return;
  var st=document.createElement('style');st.textContent=`/* ---------- Noel evergreen ---------- */
.logo{position:relative}
.xm-hat{position:absolute;left:31.5%;top:27%;width:34%;height:auto;transform:translate(-46%,-86%) rotate(-14deg);pointer-events:none}
.xm-gar{position:relative;height:46px;margin-top:-6px;margin-bottom:-22px;z-index:6;pointer-events:none}
.xm-gar svg{display:block;width:100%;height:46px;overflow:visible;filter:drop-shadow(0 3px 3px rgba(0,0,0,.35))}
.xm-gar .lt,.xm-wreath .lt{animation:xmTw 2.6s ease-in-out infinite}
.xm-gar .lt:nth-of-type(3n),.xm-wreath .lt:nth-of-type(3n){animation-delay:.9s}.xm-gar .lt:nth-of-type(3n+1),.xm-wreath .lt:nth-of-type(3n+1){animation-delay:1.7s}
@keyframes xmTw{0%,100%{opacity:1}50%{opacity:.4}}
.hero{position:relative}
.xm-wreath{position:absolute;top:-26px;right:clamp(24px,7vw,120px);z-index:4;width:clamp(96px,10vw,150px);pointer-events:none;transform-origin:top center;animation:xmSw 5s ease-in-out infinite;filter:drop-shadow(0 8px 8px rgba(0,0,0,.45))}
.xm-wreath svg{display:block;width:100%;height:auto}
@keyframes xmSw{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
.xm-snow{position:fixed;left:0;top:0;width:100%;height:min(70vh,560px);pointer-events:none;z-index:60;-webkit-mask-image:linear-gradient(#000 55%,transparent);mask-image:linear-gradient(#000 55%,transparent)}
@media (max-width:760px){.xm-wreath{width:78px;right:14px;top:-18px}.xm-gar,.xm-gar svg{height:36px}.xm-gar{margin-bottom:-16px}}
@media (prefers-reduced-motion:reduce){.xm-snow{display:none}.xm-gar .lt,.xm-wreath .lt,.xm-wreath{animation:none}}
`;document.head.appendChild(st);
  function run(){
  var seed=11;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
  var G=['#1F4D33','#2A6440','#357A4C','#16402A','#3E8A57'];
  function f(n){return n.toFixed(1)}
  function needles(cx,cy,r,count,ang0,spread){var s='';for(var i=0;i<count;i++){var a=ang0+(rnd()-.5)*spread,l=r*(.55+rnd()*.5);s+='<line x1="'+f(cx)+'" y1="'+f(cy)+'" x2="'+f(cx+Math.cos(a)*l)+'" y2="'+f(cy+Math.sin(a)*l)+'" stroke="'+G[(rnd()*G.length)|0]+'" stroke-width="'+f(1.3+rnd()*1.1)+'" stroke-linecap="round"/>'}return s}
  function berries(x,y,k){var s='';for(var i=0;i<k;i++){s+='<circle cx="'+f(x+(rnd()-.5)*9)+'" cy="'+f(y+(rnd()-.5)*7)+'" r="'+f(2.6+rnd()*1.4)+'" fill="#C0272D"/>'}return s}
  function cone(x,y,rot,sc){return '<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(rot)+') scale('+(sc||1)+')"><ellipse rx="5" ry="8" fill="#6B4226"/><path d="M-4 -3h8M-4.6 1h9.2M-3.6 5h7.2" stroke="#3F2716" stroke-width="1"/></g>'}
  function bow(x,y,sc){return '<g transform="translate('+x+' '+y+') scale('+sc+')"><path d="M0 0 C-14 -12 -22 -2 -14 6 C-9 10 -4 5 0 0Z M0 0 C14 -12 22 -2 14 6 C9 10 4 5 0 0Z" fill="#B3202A"/><path d="M0 0 L-8 22 L-3 20 L0 24 Z M0 0 L8 22 L3 20 L0 24Z" fill="#9A1A23"/><circle r="4.2" fill="#D23A3F"/></g>'}
  // cành thông nhỏ: thân + lá kim 2 bên
  function sprig(x,y,a,L,c1,c2){var s='',ex=x+Math.cos(a)*L,ey=y+Math.sin(a)*L;s+='<line x1="'+f(x)+'" y1="'+f(y)+'" x2="'+f(ex)+'" y2="'+f(ey)+'" stroke="#4A3524" stroke-width="1.2"/>';
    for(var t=.12;t<=1;t+=.1){var px=x+Math.cos(a)*L*t,py=y+Math.sin(a)*L*t,nl=(1.15-t)*L*.42+3;
      [1,-1].forEach(function(sd){var na=a+sd*(.95+rnd()*.25);s+='<line x1="'+f(px)+'" y1="'+f(py)+'" x2="'+f(px+Math.cos(na)*nl)+'" y2="'+f(py+Math.sin(na)*nl)+'" stroke="'+(t>.6?c2:c1)+'" stroke-width="1.7" stroke-linecap="round"/>'})}
    return s}
  // ---- mũ trên chữ o
  var logo=document.querySelector('header.site .logo');
  if(logo)logo.insertAdjacentHTML('beforeend','<svg class="xm-hat" viewBox="0 0 44 40" aria-hidden="true"><path d="M6 31 C9 15 19 5 32 6 C29 10 29 16 36 22 L38 31 Z" fill="#B3202A"/><path d="M14 30 C17 19 23 12 31 9" stroke="#D84452" stroke-width="2" fill="none" opacity=".6"/><circle cx="36" cy="23" r="4.6" fill="#F7F1EC"/><rect x="3" y="29" width="38" height="9" rx="4.5" fill="#F7F1EC"/></svg>');
  // ---- icon giỏ hàng -> hộp quà
  document.querySelectorAll('.hcart svg').forEach(function(sv){sv.setAttribute('viewBox','0 0 24 24');sv.innerHTML='<rect x="4" y="11" width="16" height="9.5" rx="1"/><rect x="3" y="7.5" width="18" height="3.5" rx="1"/><path d="M12 7.5v13"/><path d="M12 7.5c-1.2-2.8-4.6-3.6-5-1.6-.3 1.6 2.6 1.6 5 1.6zM12 7.5c1.2-2.8 4.6-3.6 5-1.6.3 1.6-2.6 1.6-5 1.6z"/>'});
  // ---- vòng lá thông dưới header
  var hdr=document.querySelector('header.site');
  if(hdr){
    var W=Math.max(320,Math.round(hdr.getBoundingClientRect().width||innerWidth)),H=46,seg=W<700?3:5,s='',L='';
    var pts=[];for(var x=0;x<=W;x+=7){var t=(x/W)*seg,ph=t-Math.floor(t);pts.push([x,6+Math.sin(ph*Math.PI)*16])}
    pts.forEach(function(p){s+=needles(p[0],p[1],15,7,Math.PI/2+(rnd()-.5)*1.4,Math.PI*1.6)});
    for(var k=0;k<seg;k++){var cx=(k+.5)*W/seg;s+=berries(cx-14,25,4)+cone(cx+12,28,-20)}
    for(var k=0;k<=seg;k++){s+=bow(k*W/seg,6,W<700?.7:.85)}
    pts.forEach(function(p,i){if(i%6===3)L+='<circle class="lt" cx="'+p[0]+'" cy="'+f(p[1]+3+(rnd()-.5)*10)+'" r="2.4" fill="#FFE7A3" style="filter:drop-shadow(0 0 4px #FFD36B)"/>'});
    hdr.insertAdjacentHTML('afterend','<div class="xm-gar" aria-hidden="true"><svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none">'+s+L+'</svg></div>');
  }
  // ---- vòng hoa (chỉ trang chủ có .hero)
  var hero=document.querySelector('.hero');
  if(hero){
    var cx=100,cy=150,R=58,w='';
    w+='<defs><radialGradient id="xmG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFF3C4"/><stop offset=".45" stop-color="#E8B04A"/><stop offset="1" stop-color="#8A5A12"/></radialGradient>'+
       '<radialGradient id="xmR" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FF8A8A"/><stop offset=".5" stop-color="#C0272D"/><stop offset="1" stop-color="#6E0F14"/></radialGradient>'+
       '<linearGradient id="xmV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D23A3F"/><stop offset="1" stop-color="#8E1520"/></linearGradient></defs>';
    // dây treo
    w+='<path d="M100 0 V62" stroke="#A81D29" stroke-width="4"/><path d="M99 0 V62" stroke="#D84452" stroke-width="1" opacity=".7"/>';
    // vòng nền
    w+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="none" stroke="#123522" stroke-width="30"/>';
    // 3 lớp cành: trong, giữa, ngoài
    [[R-12,26,'#173F29','#24573A',18],[R,34,'#1F4D33','#2E6B45',21],[R+11,30,'#2A6440','#4A9A63',17]].forEach(function(ly){
      for(var i=0;i<ly[1];i++){var a=i/ly[1]*Math.PI*2+rnd()*.15,px=cx+Math.cos(a)*ly[0],py=cy+Math.sin(a)*ly[0],dir=a+Math.PI/2+(rnd()-.5)*.6;w+=sprig(px,py,dir,ly[4],ly[2],ly[3])}});
    // tuyết phủ nửa trên
    for(var i=0;i<26;i++){var a=Math.PI+rnd()*Math.PI,rr=R+(rnd()-.4)*20;w+='<circle cx="'+f(cx+Math.cos(a)*rr)+'" cy="'+f(cy+Math.sin(a)*rr)+'" r="'+f(1+rnd()*1.8)+'" fill="#F7F4EE" opacity=".9"/>'}
    // phụ kiện quanh vòng
    var acc=[[200,'b'],[235,'c'],[270,'g'],[305,'b'],[340,'c'],[20,'g'],[55,'b'],[90,'x'],[125,'g'],[160,'c']];
    acc.forEach(function(q){var a=q[0]*Math.PI/180,px=cx+Math.cos(a)*(R+2),py=cy+Math.sin(a)*(R+2);
      if(q[1]==='b'){for(var j=0;j<3;j++)w+='<circle cx="'+f(px+(j-1)*5)+'" cy="'+f(py+(j%2)*4-2)+'" r="3.6" fill="url(#xmR)"/>'}
      else if(q[1]==='c')w+=cone(px,py,q[0]+90,1.3);
      else if(q[1]==='g')w+='<circle cx="'+f(px)+'" cy="'+f(py)+'" r="6.5" fill="url(#xmG)"/><rect x="'+f(px-2.2)+'" y="'+f(py-9)+'" width="4.4" height="3" fill="#B8862E"/>'});
    // đèn nhỏ
    for(var i=0;i<12;i++){var a=i/12*Math.PI*2+.26,rr=R+(i%2?14:-10);w+='<circle class="lt" cx="'+f(cx+Math.cos(a)*rr)+'" cy="'+f(cy+Math.sin(a)*rr)+'" r="2" fill="#FFE7A3" style="filter:drop-shadow(0 0 3px #FFD36B)"/>'}
    // nơ nhung dưới cùng
    w+='<g transform="translate(100 '+(cy+R+4)+')"><path d="M-4 2 L-20 46 L-13 41 L-9 50 L2 6Z" fill="#9A1A23"/><path d="M4 2 L20 46 L13 41 L9 50 L-2 6Z" fill="#8E1520"/>'+
       '<path d="M0 0 C-10 -20 -38 -22 -36 -4 C-34 10 -12 8 0 0Z" fill="url(#xmV)"/><path d="M0 0 C10 -20 38 -22 36 -4 C34 10 12 8 0 0Z" fill="url(#xmV)"/>'+
       '<path d="M-6 -6 C-14 -14 -28 -14 -29 -5" stroke="#E5636A" stroke-width="2" fill="none" opacity=".6"/><path d="M6 -6 C14 -14 28 -14 29 -5" stroke="#E5636A" stroke-width="2" fill="none" opacity=".6"/>'+
       '<ellipse rx="7" ry="8" fill="#C0272D"/><ellipse cx="-2" cy="-3" rx="2.5" ry="2" fill="#E5636A" opacity=".7"/></g>';
    // nút treo trên
    w+='<g transform="translate(100 64)"><path d="M0 0 C-7 -10 -18 -9 -17 -2 C-16 5 -6 4 0 0Z M0 0 C7 -10 18 -9 17 -2 C16 5 6 4 0 0Z" fill="url(#xmV)"/><circle r="3.6" fill="#C0272D"/></g>';
    hero.insertAdjacentHTML('afterbegin','<div class="xm-wreath" aria-hidden="true"><svg viewBox="20 0 160 270">'+w+'</svg></div>');
  }
  // ---- bông tuyết thật
  if(!hero)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  function flake(sz,variant){var c=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1);c.width=c.height=Math.ceil(sz*d);var x=c.getContext('2d');x.scale(d,d);x.translate(sz/2,sz/2);
    x.strokeStyle='rgba(255,255,255,.95)';x.lineCap='round';x.lineWidth=Math.max(1,sz/14);x.shadowColor='rgba(16,31,51,.35)';x.shadowBlur=1.5;var r=sz/2-1.5;
    for(var i=0;i<6;i++){x.save();x.rotate(i*Math.PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(0,-r);
      var b=variant===0?[.45,.7]:variant===1?[.55]:[.35,.6,.8];b.forEach(function(t){var l=r*(variant===1?.38:.26);x.moveTo(0,-r*t);x.lineTo(-l,-r*t-l);x.moveTo(0,-r*t);x.lineTo(l,-r*t-l)});x.stroke();x.restore()}
    if(variant===1){x.beginPath();x.arc(0,0,r*.18,0,6.283);x.stroke()}return c}
  var cv=document.createElement('canvas');cv.className='xm-snow';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var ctx=cv.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1),F=[],w,h;
  function size(){w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  size();addEventListener('resize',size);
  var SPR=[];[6,8,10,12].forEach(function(sz){for(var v=0;v<3;v++)SPR.push({c:flake(sz,v),s:sz})});
  var N=w<700?18:34;
  for(var i=0;i<N;i++){var sp=SPR[(Math.random()*SPR.length)|0];F.push({x:Math.random()*w,y:Math.random()*h,sp:sp,v:.3+Math.random()*.55,a:Math.random()*6.28,rot:Math.random()*6.28,vr:(Math.random()-.5)*.02,o:.55+Math.random()*.4})}
  function tick(){ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
    for(var i=0;i<F.length;i++){var p=F[i];p.y+=p.v;p.a+=.012;p.x+=Math.sin(p.a)*.4;p.rot+=p.vr;if(p.y>h+20){p.y=-20;p.x=Math.random()*w}
      ctx.setTransform(dpr,0,0,dpr,p.x*dpr,p.y*dpr);ctx.rotate(p.rot);ctx.globalAlpha=p.o;ctx.drawImage(p.sp.c,-p.sp.s/2,-p.sp.s/2,p.sp.s,p.sp.s)}
    ctx.globalAlpha=1;
    if(!document.hidden)requestAnimationFrame(tick);else setTimeout(function(){requestAnimationFrame(tick)},500)}
  requestAnimationFrame(tick);
}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* ---------- 12.12: giảm 15% toàn bộ sản phẩm, 00:00 12/12 – 23:59 15/12 (giờ VN) ---------- */
(() => {
  const S = Date.parse('2026-12-12T00:00:00+07:00'), E = Date.parse('2026-12-16T00:00:00+07:00'), PCT = 15;
  const on = () => { const n = Date.now(); return n >= S && n < E; };
  const p = (n) => (on() ? Math.round(n * (100 - PCT) / 100 / 1000) * 1000 : n);
  window.TD_SALE = { on, p, pct: PCT, S, E };
  if (!on()) return;
  const vnd = (n) => n.toLocaleString('vi-VN').replace(/,/g, '.') + 'đ';
  const css = document.createElement('style');
  css.textContent = '.sale-o{opacity:.6;font-weight:400;font-size:.72em;margin-right:.35em;text-decoration:line-through}.sale-t{display:inline-block;margin-left:.4em;padding:1px 7px;border-radius:99px;background:#702B49;color:#fff;font-size:.62em;font-weight:600;vertical-align:middle;letter-spacing:.02em}';
  document.head.appendChild(css);
  const fix = (el) => {
    if (el.closest('.pm12')) return;
    const txt = el.textContent.trim();
    if (el.dataset.saleDone === txt) return;
    const m = txt.match(/^(từ )?(\d{1,3}(?:\.\d{3})+)đ$/);
    if (!m) return;
    const base = +m[2].replace(/\./g, ''), sp = p(base);
    el.innerHTML = `${m[1] || ''}<s class="sale-o">${vnd(base)}</s>${vnd(sp)}<span class="sale-t">−${PCT}%</span>`;
    el.dataset.saleDone = el.textContent.trim();
  };
  const run = (root) => root.querySelectorAll('.price, [data-vprice]').forEach(fix);
  const go = () => { run(document); new MutationObserver((ms) => ms.forEach((m) => { const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!t) return; if (t.matches && t.matches('.price, [data-vprice]')) fix(t); else if (t.querySelectorAll) run(t); })).observe(document.body, { subtree: true, childList: true, characterData: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
(() => {
  // after-dark extras: candle-light cursor glow + curtain reveals
  document.body.classList.add('js');
  const gl = document.querySelector('.glow');
  if (gl && matchMedia('(hover:hover)').matches) addEventListener('pointermove', e => { gl.style.setProperty('--gx', e.clientX + 'px'); gl.style.setProperty('--gy', e.clientY + 'px'); }, { passive: true }); // candle-light

  const IG = 'https://ig.me/m/toydi.vn';
  const track = window.tdTrack = (n, p) => { try { if (window.gtag) gtag('event', n, p || {}); } catch (e) {} };

  /* chọn loại hộp (3c/10c…) trên trang sản phẩm */
  (() => {
    const box = document.querySelector('.vsel'); if (!box) return;
    const fmt = (n) => (+n).toLocaleString('vi-VN') + 'đ';
    const base = box.querySelector('[data-vslug]').dataset.vslug;
    box.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-vslug]'); if (!b) return;
      box.querySelectorAll('[data-vslug]').forEach((x) => x.setAttribute('aria-checked', x === b));
      document.querySelectorAll('[data-vprice]').forEach((x) => { x.textContent = fmt(b.dataset.vp); });
      document.querySelectorAll('[data-buy],[data-add]').forEach((x) => { if ((x.dataset.slug || '').split('~')[0] === base) { x.dataset.slug = b.dataset.vslug; x.dataset.n = b.dataset.vn; x.dataset.p = b.dataset.vp; } });
      track && track('select_item', { item_id: b.dataset.vslug, price: +b.dataset.vp });
    });
  })();
  /* ngày nhận dự kiến trên trang sản phẩm (HN/HCM 1–2 ngày, tỉnh 3–4 ngày, bỏ qua Chủ nhật) */
  (() => {
    const el = document.querySelector('[data-eta]'); if (!el || document.querySelector('.pinfo .oos')) return;
    const T = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
    const add = (n) => { const d = new Date(); if (d.getHours() >= 17) n++; let k = 0; while (k < n) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0) k++; } return d; };
    const f = (d) => `${T[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}`;
    el.innerHTML = `<b>Đặt hôm nay, nhận dự kiến:</b> Hà Nội/HCM ${f(add(2))} · tỉnh khác ${f(add(4))}`;
    el.hidden = false;
  })();
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // chỉ khởi động một phần khi khách cuộn gần tới (trang chủ nhẹ hơn lúc mới mở)
  const near = window.tdNear = (el, fn) => { if (!('IntersectionObserver' in window)) return fn(); const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); fn(); } }, { rootMargin: '600px 0px' }); io.observe(el); };
  const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} } };

  // highlight the current tab (and keep it in view in the sideways mobile menu)
  (() => { const norm = u => new URL(u, location.href).pathname.replace(/index\.html$/, '');
    const here = norm(location.href), root = norm(window.ROOT || './'); let best = null;
    $$('header.site nav a').forEach(a => { const p = norm(a.href);
      if (p === root ? here === root : here.startsWith(p)) if (!best || p.length > best.p.length) best = { a, p }; });
    if (best) { best.a.setAttribute('aria-current', 'page'); const n = best.a.parentElement; n.scrollLeft = best.a.offsetLeft - (n.clientWidth - best.a.offsetWidth) / 2; } })();

  // toast
  const toast = $('.toast');
  const say = t => { if (!toast) return; toast.textContent = t; toast.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('show'), 3200); };

  // DM buttons: copy a ready message, then open Instagram DM
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-dm]'); if (!b) return;
    e.preventDefault();
    const item = b.dataset.dm;
    track('generate_lead', { item: item || '(tư vấn)', where: b.className.includes('float') ? 'nút nổi' : b.closest('header') ? 'đầu trang' : b.closest('.mbar') ? 'thanh mua' : 'trong trang' });
    const msg = item ? `Chào Toydi, mình muốn hỏi về: ${item}` : 'Chào Toydi, mình cần tư vấn';
    // open Instagram inside the tap itself (a delayed open is blocked on iPhone Safari); copy the message at the same time
    try { navigator.clipboard.writeText(msg).then(() => say('Đã chép sẵn tin nhắn, dán vào Instagram để hỏi Toydi nhé'), () => {}); } catch (err) {}
    const w = window.open(IG, '_blank', 'noopener');
    if (!w) location.href = IG;
  });

  // share
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-share]'); if (!b) return;
    const data = { title: 'Toydi', text: b.dataset.share, url: location.href };
    if (navigator.share) navigator.share(data).catch(() => {});
    else { try { navigator.clipboard.writeText(`${data.text} ${data.url}`); say('Đã chép link, gửi cho người ấy nhé'); } catch (e) {} }
  });

  // quiz: step by step (13/11)
  const quiz = $('#quiz');
  if (quiz && window.PRODUCTS && window.QTAGS) near(quiz, () => {
    const ans = {}, Q = $$('.q', quiz), bar = $('.qbar span', quiz), back = $('.qback', quiz), again = $('.qagain', quiz), r = $('.result', quiz);
    let step = 0;
    const steps = () => Q.filter(q => !(q.dataset.k === 'pt' && ans.who === 'chang'));
    const show = () => {
      const S = steps(); Q.forEach(q => q.hidden = true);
      if (step < S.length) { S[step].hidden = false; r.classList.remove('show'); again.hidden = true; }
      const done = step >= S.length; if (done) track('quiz_complete', { who: ans.who || '', feat: ans.feat || '', budget: String(ans.budget || '') });
      $('.qstep-n', quiz).innerHTML = done ? '<b>Kết quả</b> dành cho bạn' : `Bước <b>${step + 1}</b>/${S.length}`;
      bar.style.width = (Math.min(step, S.length) / S.length * 100) + '%'; back.hidden = step === 0 || step >= S.length;
    };
    const pool = () => PRODUCTS.filter(p => QTAGS[p.slug] && !p.noimg && !p.oos);
    const score = p => {
      const t = QTAGS[p.slug]; let s = 0;
      if (ans.who === 'capdoi') s += p.cats.includes('capdoi') ? 6 : -20; else s += p.cats.includes(ans.who) ? 6 : -20;
      if (ans.pt && ans.who !== 'chang') s += t.pt === ans.pt ? 4 : (t.pt === 'CG' || ans.pt === 'CG') && t.pt ? 2 : 0;
      // the feature the customer picked comes first (Thuy 19/11); budget only nudges, a slightly pricier match beats a cheap mismatch
      if (ans.feat) s += t.f.includes(ans.feat) ? 5 : (ans.feat === 'ldr' && t.f.includes('remote') ? -10 : -25);
      const B = +ans.budget;
      if (B) { if (p.price > B) s -= 8 + 10 * (p.price - B) / B; else s += 2 * p.price / B; }
      return s;
    };
    const pics = () => {
      const L = pool().map(p => [score(p), p]).sort((a, b) => b[0] - a[0]).slice(0, 3).map(x => x[1]);
      $$('.qpics img', quiz).forEach((im, k) => { if (!L[k] || im.src.endsWith(L[k].img)) return; im.classList.add('swap'); setTimeout(() => { im.src = ROOT + L[k].img; im.alt = L[k].name; im.classList.remove('swap'); }, 220); });
    };
    const finish = () => {
      const L = pool().map(p => [score(p), p]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
      const [p, ...alt] = L;
      const card = (x, big) => `<a class="${big ? 'rmain' : 'ralt'}" href="${ROOT}san-pham/${x.slug}/index.html"><img src="${ROOT}${x.img}" alt="${x.name}" width="${big ? 160 : 72}" height="${big ? 160 : 72}"><span>${big ? '<span class="tag">Hợp với bạn nhất</span>' : ''}<b>${x.name}</b><i>${x.price.toLocaleString('vi-VN')}đ</i></span></a>`;
      const over = +ans.budget && p.price > +ans.budget;
      r.innerHTML = card(p, true) + (over ? `<p class="rnote">Món đúng tính năng bạn chọn nhỉnh hơn ngân sách ${(p.price - ans.budget).toLocaleString('vi-VN')}đ. Nhắn Toydi để được tư vấn thêm.</p>` : '') + `<p class="rmore">Cũng hợp với bạn</p><div class="ralts">${alt.slice(0, 2).map(x => card(x)).join('')}</div><div class="ctas"><button type="button" class="pill solid ord-on" data-buy data-slug="${p.slug}" data-n="${p.name}" data-p="${p.price}" data-img="${p.img}">Đặt ngay ${p.name}</button><button type="button" class="pill ord-on" data-add data-slug="${p.slug}" data-n="${p.name}" data-p="${p.price}" data-img="${p.img}">Thêm vào giỏ</button><button class="pill solid ord-off" data-dm="${p.name}">Nhắn Toydi kèm kết quả</button><button class="pill ord-on" data-dm="${p.name}">Hỏi Toydi kèm kết quả</button></div>`;
      r.classList.add('show'); again.hidden = false;
    };
    Q.forEach(q => $$('button', q).forEach(btn => btn.onclick = () => {
      $$('button', q).forEach(x => x.setAttribute('aria-pressed', x === btn)); ans[q.dataset.k] = btn.dataset.v;
      if (q.dataset.k === 'who' && btn.dataset.v === 'chang') delete ans.pt;
      pics(); step++; if (step >= steps().length) { finish(); } show();
    }));
    back.onclick = () => { step = Math.max(0, step - 1); show(); };
    again.onclick = () => { for (const k in ans) delete ans[k]; $$('.q button', quiz).forEach(x => x.setAttribute('aria-pressed', 'false')); step = 0; show(); };
    show();
  });

  // daily: position of the day (filterable, random) + fact
  const daily = $('#daily');
  if (daily && window.DAILY) near(daily, () => {
    const P = DAILY.pos, day = Math.floor(Date.now() / 864e5);
    const pool = () => P.map((p, i) => i);
    let pi = day % P.length, fi = day % DAILY.facts.length;
    const dots = n => '●'.repeat(n) + '○'.repeat(3 - n);
    const FALLBACK = ['vong-rung-erocome', 'trung-zung-lilo-dieu-khien', 'gel-sagami', 'quan-lot-zung-mini', 'nhan-ciu', 'but-zung-mini'];
    const toyFor = (p, i) => { const L = window.PRODUCTS || []; return L.find(x => x.slug === (p.toy || FALLBACK[i % FALLBACK.length])) || null; };
    const showPos = () => {
      const p = P[pi];
      const im = $('[data-pos-img]'), fig = im.parentElement; fig.hidden = true;
      im.onload = () => { fig.hidden = false; }; im.onerror = () => { fig.hidden = true; };
      im.alt = 'Minh họa tư thế ' + p.name; im.src = `${ROOT}img/tu-the/${String(pi + 1).padStart(2, '0')}.webp`;
      $('[data-pos-name]').textContent = p.name; $('[data-pos-en]').textContent = p.en;
      $('[data-pos-lv]').textContent = dots(p.level) + ' ' + DAILY.levels[p.level]; $('[data-pos-place]').textContent = DAILY.places[p.place];
      $('[data-pos-steps]').innerHTML = p.steps.map(t => `<li>${t}</li>`).join('');
      $('[data-pos-why]').textContent = p.why; $('[data-pos-tip]').textContent = p.tip;
      const toy = $('[data-pos-toy]'), pr = toyFor(p, pi);
      if (pr) { toy.href = `${ROOT}san-pham/${pr.slug}/index.html`; toy.innerHTML = `<img src="${ROOT}${pr.img}" alt="" width="64" height="64" loading="lazy"><span><small>Thêm cho vui</small>${pr.name} · ${pr.price.toLocaleString('vi-VN')}đ</span>`; toy.hidden = false; }
      else toy.hidden = true;
      const sb = $('[data-share]', daily); if (sb) sb.dataset.share = `Tối nay thử "${p.name}" nhé? Toydi gợi ý`;
    };
    const showFact = () => { const x = DAILY.facts[fi]; $('[data-fact]').textContent = x.text; const fi_ = $('[data-fact-img]'); if (fi_ && x.img) fi_.src = ROOT + x.img; $('[data-fact-src]').textContent = x.src ? 'Nguồn: ' + x.src : ''; };
    // spinning wheel
    const svg = $('.wheel', daily), N = 12, COL = ['#101F33', '#D67A91', '#173F4B', '#F1E6E3', '#702B49', '#F2C9D3'];
    const ICON = ["<rect x=\"6.02944\" y=\"42.97056\" width=\"18\" height=\"12\" transform=\"translate(39.02944 3.71573) rotate(45)\" /> <path d=\"M57.45584,6.54416c-3.51471-3.51472-12.06242-.66551-19.09188,6.364L12.90812,38.364,25.636,51.09188,51.09188,25.636C58.12135,18.60658,60.97056,10.05887,57.45584,6.54416Z\" /> <line x1=\"21.3934\" y1=\"46.84924\" x2=\"12.90812\" y2=\"55.33452\" /> <line x1=\"17.15076\" y1=\"42.6066\" x2=\"8.66548\" y2=\"51.09188\" /> <line x1=\"56.74874\" y1=\"31.29289\" x2=\"45.43503\" y2=\"42.6066\" /> <line x1=\"58.16295\" y1=\"38.36396\" x2=\"52.5061\" y2=\"44.02082\" /> <line x1=\"32.70711\" y1=\"7.25126\" x2=\"21.3934\" y2=\"18.56497\" /> <line x1=\"25.63604\" y1=\"5.83705\" x2=\"19.97918\" y2=\"11.4939\" />", "<polygon points=\"6 32 6 60 8 60 14 56 20 60 26 56 32 60 38 56 44 60 50 56 56 60 58 60 58 32 58 4 56 4 50 8 44 4 38 8 32 4 26 8 20 4 14 8 8 4 6 4 6 32\" /> <circle cx=\"32\" cy=\"32\" r=\"18\" /> <circle cx=\"32\" cy=\"32\" r=\"12\" />", "<path d=\"M26,20H38a8,8,0,0,1,8,8V58a2,2,0,0,1-2,2H20a2,2,0,0,1-2-2V28A8,8,0,0,1,26,20Z\" /> <rect x=\"26\" y=\"12\" width=\"12\" height=\"8\" /> <rect x=\"28\" y=\"4\" width=\"8\" height=\"8\" /> <line x1=\"24\" y1=\"4\" x2=\"46\" y2=\"4\" /> <ellipse cx=\"32\" cy=\"40\" rx=\"6\" ry=\"10\" />", "<circle cx=\"16\" cy=\"44\" r=\"12\" /> <path d=\"M22,34V28a2,2,0,0,0-2-2H12a2,2,0,0,0-2,2v6\" /> <circle cx=\"48\" cy=\"44\" r=\"12\" /> <path d=\"M54,34V28a2,2,0,0,0-2-2H44a2,2,0,0,0-2,2v6\" /> <polyline points=\"16.123 22.003 16 24 16 26\" /> <path d=\"M20.33368,13.05016a16.0566,16.0566,0,0,0-2.36,3.2454\" /> <path d=\"M28.99835,8.2811a15.89958,15.89958,0,0,0-3.81625,1.24\" /> <path d=\"M38.81827,9.52132a15.89968,15.89968,0,0,0-3.81793-1.24047\" /> <path d=\"M46.02768,16.29806a16.0551,16.0551,0,0,0-2.35959-3.246\" /> <polyline points=\"47.877 22.003 48 24 48 26\" />", "<path d=\"M42,48.96V56a3.9989,3.9989,0,0,1-4,4H26a3.9989,3.9989,0,0,1-4-4V48.96\" /> <rect x=\"14\" y=\"4\" width=\"36\" height=\"47.99998\" rx=\"17.99998\" /> <circle cx=\"40\" cy=\"26\" r=\"4\" /> <circle cx=\"24\" cy=\"26\" r=\"4\" /> <ellipse cx=\"32\" cy=\"41\" rx=\"6\" ry=\"3\" />", "<path d=\"M4,20c4,6,4,38,4,38h6s-.79-27.01,2.91-31.4C13.48,22.67,9.3,20,4,20,4,4,20,6,20,6S34,34,38,34H57a2.996,2.996,0,0,1,3,3v3s-.76,10.02-4.88,13.56C50.8,57.28,41.4,58,36,58c-5.88,0-9.6-20.52-19.09-31.4\" />", "<circle cx=\"12.94744\" cy=\"21\" r=\"4\" /> <circle cx=\"32\" cy=\"10\" r=\"4.5\" /> <circle cx=\"51.05256\" cy=\"21\" r=\"5\" /> <circle cx=\"51.05256\" cy=\"43\" r=\"5.5\" /> <circle cx=\"32\" cy=\"54\" r=\"6\" /> <path d=\"M15.25,17.74a21.95026,21.95026,0,0,1,12.27-7.28\" /> <path d=\"M53.05,25.58a22.14091,22.14091,0,0,1,.14,12.35\" /> <path d=\"M37.94,53.18a21.92764,21.92764,0,0,0,9.79-5.8\" /> <path d=\"M36.48,10.46a21.92933,21.92933,0,0,1,11.6,6.52\" />", "<path d=\"M7.02944,44.97056h16a4,4,0,0,1,4,4v4a0,0,0,0,1,0,0h-24a0,0,0,0,1,0,0v-4a4,4,0,0,1,4-4Z\" transform=\"translate(39.02944 3.71573) rotate(45)\" /> <polyline points=\"32.354 37.306 20.686 48.974 15.026 43.314 26.694 31.646\" /> <path d=\"M48.26346,35.53553c-5.46734,5.46734-13.62455,4.76024-19.09189-.7071s-6.17444-13.62455-.7071-19.09189c8.48528-8.48528,24.74873-13.435,28.99137-9.19238S56.74874,27.05025,48.26346,35.53553Z\" />", "<rect x=\"10\" y=\"26\" width=\"12\" height=\"34\" /> <path d=\"M22,26a8,8,0,0,1,16,0V56\" /> <path d=\"M16,26a15,15,0,0,1,30,0V56\" /> <path d=\"M10,26a22,22,0,0,1,44,0V56\" /> <line x1=\"22\" y1=\"52\" x2=\"10\" y2=\"52\" /> <line x1=\"24\" y1=\"26\" x2=\"8\" y2=\"26\" />", "<line x1=\"20.68629\" y1=\"54.62742\" x2=\"9.37258\" y2=\"43.31371\" /> <path d=\"M53.2132,44.72792l-2.82842,2.82843a15.9956,15.9956,0,0,1-22.62742,0L15.02944,60.28427,3.71573,48.97056,40.48528,12.201,42.6066,8.66548c4.68812-4.68813,11.33494-5.63562,14.84924-2.12132s2.56681,10.16112-2.12132,14.84924L51.799,23.51472,34.82843,40.48528a7.99782,7.99782,0,0,0,11.31371,0l1.41421-1.41421a4,4,0,0,1,5.65685,5.65685Z\" />", "<path d=\"M24.05,44.98C12.37,42.52,4,35.85,4,28c0-9.94,13.43-18,30-18\" /> <path d=\"M34,16c14.36,0,26,6.72,26,15,0,6.25-6.64,11.61-16.07,13.86\" /> <circle cx=\"34\" cy=\"46\" r=\"10\" /> <path d=\"M30,46a4,4,0,0,1,4-4\" />", "<path d=\"M48.97055,5.02944h0a10,10,0,0,1,10,10v10a0,0,0,0,1,0,0h-20a0,0,0,0,1,0,0v-10a10,10,0,0,1,10-10Z\" transform=\"translate(24.97056 -30.2254) rotate(45)\" /> <rect x=\"34.36396\" y=\"20.63604\" width=\"8\" height=\"10\" transform=\"translate(29.36396 -19.6188) rotate(45)\" /> <path d=\"M5.12825,58.86836l.00339.00339a6.29,6.29,0,0,0,8.67881.20652l23.57078-21.428a4,4,0,0,0,.13773-5.78819L32.13789,26.481a4,4,0,0,0-5.78819.13773L4.92173,50.18955A6.29,6.29,0,0,0,5.12825,58.86836Z\" /> <line x1=\"51.79899\" y1=\"23.51472\" x2=\"40.48528\" y2=\"12.20101\" /> <line x1=\"57.45584\" y1=\"32\" x2=\"46.14214\" y2=\"43.31371\" /> <line x1=\"58.87006\" y1=\"39.07107\" x2=\"53.2132\" y2=\"44.72792\" /> <line x1=\"32\" y1=\"6.54416\" x2=\"20.68629\" y2=\"17.85786\" /> <line x1=\"24.92893\" y1=\"5.12994\" x2=\"19.27208\" y2=\"10.7868\" /> <line x1=\"26.34315\" y1=\"37.65685\" x2=\"22.10051\" y2=\"41.89949\" />"]; // RudenkoArts line icons (Envato)
    if (svg) {
      let h = '';
      for (let k = 0; k < N; k++) {
        const a0 = (k / N) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / N) * 2 * Math.PI - Math.PI / 2, r = 96;
        const c = COL[k % COL.length], dark = ['#101F33', '#173F4B', '#702B49', '#D67A91'].includes(c);
        h += `<path d="M0 0 L${(r * Math.cos(a0)).toFixed(2)} ${(r * Math.sin(a0)).toFixed(2)} A${r} ${r} 0 0 1 ${(r * Math.cos(a1)).toFixed(2)} ${(r * Math.sin(a1)).toFixed(2)}Z" fill="${c}"/>`;
        const am = (a0 + a1) / 2;
        const ix = (66 * Math.cos(am)).toFixed(2), iy = (66 * Math.sin(am)).toFixed(2);
        h += `<g transform="translate(${ix} ${iy}) rotate(${(am * 180 / Math.PI + 90).toFixed(1)}) scale(.3) translate(-32 -32)" fill="none" stroke="${dark ? '#F1E6E3' : '#702B49'}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${ICON[k % ICON.length]}</g>`;
      }
      h += '<circle r="97" fill="none" stroke="#F1E6E3" stroke-width="3"/>';
      svg.innerHTML = h;
    }
    let rot = 0, spinning = false;
    const modal = $('.posmodal');
    const openModal = () => {
      const p = P[pi]; if (!modal) return;
      const mt = $('.pm-toy', modal), pr = toyFor(p, pi);
      if (pr) { mt.href = `${ROOT}san-pham/${pr.slug}/index.html`; mt.innerHTML = `<img src="${ROOT}${pr.img}" alt="" width="84" height="84"><span><small>Gợi ý cho vui</small><b>${pr.name}</b><i>${pr.price.toLocaleString('vi-VN')}đ</i></span><em>Xem món</em>`; mt.hidden = false; } else mt.hidden = true;
      $('.pm-name', modal).textContent = p.name; $('.pm-en', modal).textContent = p.en + ' · ' + DAILY.levels[p.level] + ' · ' + DAILY.places[p.place]; $('.pm-why', modal).textContent = p.why;
      const art = $('.pm-art', modal); const src = `${ROOT}img/tu-the/${String(pi + 1).padStart(2, '0')}.webp`;
      art.innerHTML = `<span class="pm-num">${String(pi + 1).padStart(2, '0')}</span><span class="pm-dots">${'●'.repeat(p.level)}${'○'.repeat(3 - p.level)}</span>`;
      const im = new Image(); im.onload = () => { art.innerHTML = ''; art.appendChild(im); }; im.alt = 'Minh họa tư thế ' + p.name; im.src = src;
      modal.hidden = false; requestAnimationFrame(() => modal.classList.add('show'));
    };
    const closeModal = () => { if (!modal) return; modal.classList.remove('show'); setTimeout(() => modal.hidden = true, 250); };
    if (modal) { modal.addEventListener('click', e => { if (e.target === modal || e.target.closest('.pm-x')) closeModal(); });
      $('[data-pm-more]', modal).onclick = () => { closeModal(); $('.pcard', daily).scrollIntoView({ behavior: 'smooth', block: 'center' }); };
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); }); }
    const pick = () => {
      const ids = pool(); const card = $('.pcard', daily);
      if (!ids.length) { card.querySelector('h3').textContent = 'Chưa có tư thế nào khớp'; return; }
      const others = ids.filter(i => i !== pi); pi = (others.length ? others : ids)[Math.floor(Math.random() * (others.length || ids.length))];
      card.hidden = false; const w = $('.pwait', daily); if (w) w.hidden = true; card.classList.remove('flip'); void card.offsetWidth; card.classList.add('flip'); showPos();
    };
    const spin = () => {
      if (spinning) return; spinning = true; closeModal();
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      rot += (still ? 0 : 1440) + Math.floor(Math.random() * 360);
      if (svg) { svg.style.transition = still ? 'none' : 'transform 3.6s cubic-bezier(.17,.67,.12,1)'; svg.style.transform = `rotate(${rot}deg)`; }
      setTimeout(() => { pick(); spinning = false; openModal(); }, still ? 50 : 3700);
    };
    showFact();
    $$('[data-spin]').forEach(b => b.onclick = spin);
    if (DAILY.facts.length < 2) $('[data-next-fact]').hidden = true;
    $('[data-next-fact]').onclick = () => { fi = (fi + 1) % DAILY.facts.length; showFact(); };
  });

  // floating buttons appear once the hero is scrolled past (they would cover the hero buttons on phones)
  const heroEl = $('.hero');
  if (heroEl) { const ft = () => document.body.classList.toggle('at-top', scrollY < heroEl.offsetHeight - 80); addEventListener('scroll', ft, { passive: true }); ft(); }

  // hero slider
  const hs = $('.hero.hs');
  if (hs) {
    const S = $$('.hslide', hs), D = $$('.hdot', hs), dur = 6000, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, t = null;
    const go = n => {
      i = (n + S.length) % S.length;
      S.forEach((s, k) => { s.classList.toggle('on', k === i); s.setAttribute('aria-hidden', k !== i); s.querySelectorAll('a,button').forEach(x => x.tabIndex = k === i ? 0 : -1); });
      D.forEach((d, k) => { d.classList.remove('on'); if (k === i) { void d.offsetWidth; d.classList.add('on'); } });
      plan();
    };
    const plan = () => { clearTimeout(t); if (!still && !hs.classList.contains('paused')) t = setTimeout(() => go(i + 1), dur); };
    hs.style.setProperty('--hdur', dur / 1000 + 's');
    D.forEach(d => d.onclick = () => go(+d.dataset.i));
    $$('.harr', hs).forEach(b => b.onclick = () => go(i + +b.dataset.d));
    hs.addEventListener('mouseenter', () => { hs.classList.add('paused'); clearTimeout(t); });
    hs.addEventListener('mouseleave', () => { hs.classList.remove('paused'); plan(); });
    hs.addEventListener('focusin', () => { hs.classList.add('paused'); clearTimeout(t); });
    let x0 = null;
    hs.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    hs.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); x0 = null; });
    document.addEventListener('visibilitychange', () => document.hidden ? clearTimeout(t) : plan());
    // ảnh nền slide 2 trở đi: gắn sau khi trang tải xong
    const lb = () => S.forEach(s => { if (s.dataset.bgs) { s.style.cssText += ';' + s.dataset.bgs; delete s.dataset.bgs; } });
    if (document.readyState === 'complete') setTimeout(lb, 4000); else addEventListener('load', () => setTimeout(lb, 4000));
    go(0);
    D.forEach(d => d.addEventListener('click', lb)); $$('.harr', hs).forEach(b => b.addEventListener('click', lb)); hs.addEventListener('touchstart', lb, { passive: true, once: true });
  }

  // unbox scroll
  const ub = $('.unbox');
  if (ub && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const bw = $('.boxwrap', ub);
    const tick = () => {
      const r = ub.getBoundingClientRect(), total = r.height - innerHeight;
      const t = Math.min(1, Math.max(0, -r.top / total));
      const p = Math.min(1, Math.max(0, (t - .15) / .45)), o = Math.min(1, Math.max(0, (t - .45) / .3));
      bw.style.setProperty('--p', p.toFixed(3)); bw.style.setProperty('--o', o.toFixed(3));
    };
    addEventListener('scroll', () => requestAnimationFrame(tick), { passive: true }); tick();
  } else if (ub) { const bw = $('.boxwrap', ub); bw.style.setProperty('--p', 1); bw.style.setProperty('--o', 1); }

  // catalog filters
  const shop = $('#shop');
  if (shop && window.PRODUCTS) {
    const grid = $('.grid', shop), cnt = $('.count', shop);
    const st = { cat: new URLSearchParams(location.search).get('dm') || 'all', price: new Set(), tag: new Set() };
    const PR = { z: [0, 100000], a: [0, 200000], b: [200000, 400000], c: [400000, 600000], d: [600000, 1e9] };
    const norm = (x) => (x || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    const IDX = Object.fromEntries(PRODUCTS.map(p => [p.slug, norm([p.name, p.short, p.label, (p.features || []).join(' '), p.slug.replace(/-/g, ' '), (p.tags || []).map(t => ({ remote: 'remote điều khiển từ xa', app: 'app điện thoại yêu xa', nhogon: 'nhỏ gọn', public: 'public', moi: 'người mới' })[t] || '').join(' ')].join(' '))]));
    const qi = $('#q'); st.q = new URLSearchParams(location.search).get('q') || ''; if (qi) qi.value = st.q;
    const render = () => {
      const words = norm(st.q).split(/\s+/).filter(Boolean);
      const list = PRODUCTS.filter(p => (!words.length || words.every(w => IDX[p.slug].includes(w))) && (st.cat === 'all' || p.cats.includes(st.cat))
        && (!st.price.size || [...st.price].some(k => p.price >= PR[k][0] && p.price < PR[k][1]))
        && (!st.tag.size || [...st.tag].every(t => p.tags.includes(t))));
      cnt.textContent = `${list.length} món` + (words.length ? ` cho “${st.q.trim()}”` : '');
      grid.innerHTML = list.length ? list.map(card).join('') : `<div class="empty" style="grid-column:1/-1">${words.length ? `Chưa tìm thấy món nào cho “${st.q.trim().replace(/[<>&"]/g, '')}”${st.cat !== 'all' || st.price.size || st.tag.size ? ' trong bộ lọc đang chọn' : ''}. Thử từ khóa khác, bỏ bớt bộ lọc, hoặc nhắn Toydi để hỏi.` : 'Chưa có món nào khớp bộ lọc. Bỏ bớt lựa chọn, hoặc nhắn Toydi để được gợi ý riêng.'}</div>`;
    };
    $$('.chips button').forEach(b => { b.setAttribute('aria-pressed', b.dataset.cat === st.cat); b.onclick = () => { st.cat = b.dataset.cat; $$('.chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); render(); }; });
    $$('[data-price]').forEach(i => i.onchange = () => { i.checked ? st.price.add(i.dataset.price) : st.price.delete(i.dataset.price); render(); });
    $$('[data-tag]').forEach(i => i.onchange = () => { i.checked ? st.tag.add(i.dataset.tag) : st.tag.delete(i.dataset.tag); render(); });
    const ft = $('.ftoggle'); if (ft) ft.onclick = () => $('.filters').classList.toggle('open');
    let qt = 0;
    if (qi) qi.addEventListener('input', () => { st.q = qi.value; render(); clearTimeout(qt); qt = setTimeout(() => { const u = new URL(location); st.q.trim() ? u.searchParams.set('q', st.q.trim()) : u.searchParams.delete('q'); history.replaceState(null, '', u); if (st.q.trim()) track('search', { search_term: st.q.trim() }); }, 800); });
    render();
  }
  function card(p) {
    return `<a class="card" href="${ROOT}san-pham/${p.slug}/index.html"><div class="ph"><img src="${ROOT}${p.img}" alt="${p.name}" width="600" height="600" loading="lazy">${p.label ? `<span class="tag">${p.label}</span>` : ''}${p.noimg ? `<span class="ph-name">${p.name}<small>Ảnh đang cập nhật</small></span>` : ''}</div><h3>${p.name}</h3><p class="short">${p.short}</p><div class="row"><span class="price">${p.variants ? 'từ ' : ''}${p.price.toLocaleString('vi-VN')}đ</span><span class="dm ord-off" data-dm="${p.name}">Nhắn tin đặt</span>${p.oos ? `<span class="dm ord-on oos" aria-disabled="true">Tạm hết hàng</span>` : `<span class="dm ord-on" role="button" tabindex="0" data-add data-slug="${p.slug}" data-n="${p.name}" data-p="${p.price}" data-img="${p.img}">+ Thêm vào giỏ</span>`}</div></a>`;
  }
  window.toydiCard = card;
})();
// product gallery: photo / video tabs (12/11)
(() => {
  document.querySelectorAll('.gal').forEach(g => {
    const th = [...g.querySelectorAll('.th')], sl = [...g.querySelectorAll('.slot')];
    th.forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      th.forEach(x => { x.classList.toggle('solid', x === b); x.setAttribute('aria-selected', x === b); });
      sl.forEach(s => {
        const on = s.dataset.k === k; s.classList.toggle('on', on);
        const v = s.querySelector('video'); if (!v) return;
        if (on) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
      });
    });
  });
})();
// Cẩm nang topic filter (12/11)
(() => {
  const ch = document.querySelectorAll('.bchips button'); if (!ch.length) return;
  ch.forEach(b => b.onclick = () => {
    ch.forEach(x => x.setAttribute('aria-pressed', x === b));
    document.querySelectorAll('.ball .post').forEach(p => p.hidden = !(b.dataset.bc === 'all' || (b.dataset.bc === 'vis' ? p.dataset.vis === '1' : p.dataset.cat === b.dataset.bc)));
  });
  if (location.hash === '#tuong-tac') { const v = document.querySelector('.bchips [data-bc="vis"]'); if (v) { v.click(); setTimeout(() => document.getElementById('tuong-tac').scrollIntoView({ block: 'start' }), 60); } }
})();
/* video sản phẩm: chạm để phát / dừng, chỉ một video phát cùng lúc */
document.addEventListener('click', ev => {
  const b = ev.target.closest('.rl-play'); if (!b) return;
  const fig = b.closest('.reel'), v = fig.querySelector('video');
  document.querySelectorAll('.reel.on').forEach(f => { if (f !== fig) { f.classList.remove('on'); f.querySelector('video').pause(); } });
  if (v.paused) { try { window.tdTrack && tdTrack('video_play', { video: (v.getAttribute('src') || '').split('/').pop() }); } catch (e) {}
    v.muted = false; v.play().catch(() => { v.muted = true; v.play(); }); fig.classList.add('on'); }
  else { v.pause(); fig.classList.remove('on'); }
});
/* feedback băng trượt: tạm dừng khi chạm, nút qua lại nhảy 1 thẻ */
document.querySelectorAll('.fbslide').forEach(sl => {
  const tr = sl.querySelector('.fbtrack'); let t;
  // chép thêm một lượt thẻ để băng chạy vòng, chỉ khi khách cuộn gần tới
  const start = () => { if (!matchMedia('(prefers-reduced-motion: reduce)').matches) tr.querySelectorAll('.fbc').forEach(c => { const k = c.cloneNode(true); k.setAttribute('aria-hidden', 'true'); k.querySelectorAll('a').forEach(a => a.tabIndex = -1); tr.appendChild(k); }); tr.classList.add('go'); };
  (window.tdNear || ((el, fn) => fn()))(sl, start);
  const hold = () => { sl.classList.add('hold'); clearTimeout(t); t = setTimeout(() => sl.classList.remove('hold'), 4000); };
  sl.addEventListener('touchstart', hold, { passive: true });
  const step = dir => { const a = tr.getAnimations()[0]; if (!a) return; const card = tr.querySelector('.fbc'); const w = card.offsetWidth + 14, tot = tr.scrollWidth / 2;
    const dur = a.effect.getTiming().duration; a.currentTime = ((a.currentTime + dir * dur * w / tot) % dur + dur) % dur; hold(); };
  sl.querySelector('.prev')?.addEventListener('click', () => step(-1));
  sl.querySelector('.next')?.addEventListener('click', () => step(1));
});
/* trang chủ: catalog theo tab, mỗi tab hiện 8 món */
(() => {
  const g = document.querySelector('.hgrid'); if (!g) return;
  const n = +g.dataset.n || 8, more = document.querySelector('[data-hmore]');
  const show = c => { let i = 0; g.querySelectorAll('.card').forEach(el => { const ok = c === 'all' || el.dataset.c.split(' ').includes(c); el.hidden = !(ok && i++ < n); });
    document.querySelectorAll('[data-hc]').forEach(b => b.setAttribute('aria-pressed', b.dataset.hc === c));
    if (more) more.href = more.getAttribute('href').split('?')[0] + (c === 'all' ? '' : '?dm=' + c); };
  document.querySelectorAll('[data-hc]').forEach(b => b.onclick = () => show(b.dataset.hc)); show('all');
})();

/* đo lường: bấm sản phẩm từ bài cẩm nang, bấm sang Instagram */
document.addEventListener('click', ev => {
  const t = window.tdTrack; if (!t) return;
  const a = ev.target.closest('a'); if (!a) return;
  if (a.closest('.art') && /\/san-pham\/[^/]+\//.test(a.href)) t('post_product_click', { product: a.href.split('/san-pham/')[1].split('/')[0], post: location.pathname.split('/cam-nang/')[1]?.split('/')[0] || '' });
  else if (/instagram\.com/.test(a.href)) t('instagram_click', { link: a.href });
});

// Góc 18+: lọc + xem thêm
(() => {
  const g = document.getElementById('ktg'); if (!g) return;
  const more = document.getElementById('ktmore'); let k = '', lim = 24;
  const show = () => {
    let n = 0, tot = 0;
    g.querySelectorAll('.reel').forEach((f) => {
      const ok = !k || f.dataset.k === k; if (ok) tot++;
      const vis = ok && n < lim; if (vis) { n++; const v = f.querySelector('video'); if (v.dataset.poster) { v.poster = v.dataset.poster; delete v.dataset.poster; } }
      f.hidden = !vis; if (!vis && f.classList.contains('on')) { f.classList.remove('on'); f.querySelector('video').pause(); }
    });
    more.hidden = n >= tot;
  };
  document.querySelectorAll('[data-kf]').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('[data-kf]').forEach((x) => x.classList.toggle('solid', x === b)); k = b.dataset.kf; lim = 24; show();
  }));
  more.addEventListener('click', () => { lim += 24; show(); });
  show();
})();
