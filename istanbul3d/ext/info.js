// Bilgi sayfası: yapıya ya da etiketine tıklayınca yandan açılan panel (telefonda alttan).
// İçerik data/yapilar.json dosyasından gelir (anahtar: etiket metni); kayıt yoksa places.js'teki kısa metin gösterilir.
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// tıklama alanı yarıçapı (m): büyük yapılar için elle; diğerleri 32 m
const RAD = { 'Topkapı Sarayı': 170, 'Kapalıçarşı': 150, 'Dolmabahçe': 150, 'Selimiye Kışlası': 150, 'Karacaahmet Mezarlığı': 300, 'Süleymaniye': 90, 'Fatih Camii': 80, 'Sultanahmet Camii': 70, 'Ayasofya': 60, 'Haydarpaşa Garı': 80, 'Çırağan Sarayı': 65, 'Yedikule': 110, 'Taksim': 90, 'Mısır Çarşısı': 55, 'Yeni Cami': 50, 'Nuruosmaniye': 45, '15 Temmuz Şehitler Köprüsü': 560, 'Galata Köprüsü': 240, 'Atatürk Köprüsü': 220, 'Bozdoğan Kemeri': 200, 'Kara Surları': 120, 'Dikilitaş': 14, 'Alman Çeşmesi': 12, 'Kız Kulesi': 30, 'Galata Kulesi': 22, 'Beyazıt Kulesi': 20, 'Barbaros Türbesi': 22 };

export function installInfo(M, places, T, EN, flyTo, onOpenMobile) {
  const byName = new Map(places.map((p) => [p.k, p]));
  const panel = document.createElement('aside');
  panel.className = 'x-info'; panel.hidden = true; panel.setAttribute('aria-live', 'polite');
  document.body.append(panel);
  let DATA = {}, current = null;
  fetch('./data/yapilar.json').then((r) => (r.ok ? r.json() : {})).then((d) => { DATA = d || {}; if (current) show(current, false); }).catch(() => {});

  const L2 = (d, k) => (d ? (EN ? d[k + '_en'] || d[k + '_tr'] : d[k + '_tr'] || d[k + '_en']) : '') || '';
  const slug = (k) => encodeURIComponent(k.replace(/ /g, '_'));
  function show(p, fly = true) {
    current = p;
    const d = DATA[p.k] || null;
    const title = d ? L2(d, 'ad') || p.k : p.k, year = (d && d.yapim_tarihi) || p.y || '';
    const chips = [d && d.tur, d && d.donem, year].filter(Boolean).map((c) => `<span>${esc(c)}</span>`).join('');
    const rows = d ? [[T('Yaptıran', 'Patron'), d.yaptiran], [T('Mimar', 'Architect'), d.mimar]].filter((r) => r[1]).map((r) => `<div><dt>${r[0]}</dt><dd>${esc(r[1])}</dd></div>`).join('') : '';
    const ozet = (d && L2(d, 'ozet')) || T(p.tr, p.en) || '';
    const tarihce = d ? L2(d, 'tarihce') : '';
    const ev = d && Array.isArray(d.olaylar) ? d.olaylar.filter((e) => e && e[0]) : [];
    const ilginc = d ? L2(d, 'ilginc') : '';
    const src = d && Array.isArray(d.kaynaklar) ? d.kaynaklar : [];
    const link = (s) => { const m = /(https?:\/\/[^\s)]+)/.exec(s); return m ? `<a href="${esc(m[1])}" target="_blank" rel="noopener">${esc(s.replace(m[1], '').replace(/[\s:–-]+$/, '') || m[1])}</a>` : esc(s); };
    panel.innerHTML = `<div class="x-info-h"><button class="x-close" type="button" aria-label="${T('Kapat', 'Close')}">×</button><h2>${esc(title)}</h2><div class="x-chips">${chips}</div></div>
<div class="x-info-b">
${ozet ? `<p class="x-lead">${esc(ozet)}</p>` : ''}
${rows ? `<dl class="x-facts">${rows}</dl>` : ''}
${tarihce ? `<h3>${T('Tarihçe', 'History')}</h3><p>${esc(tarihce)}</p>` : ''}
${ev.length ? `<h3>${T('Burada ne oldu?', 'What happened here?')}</h3><ol class="x-tl">${ev.map((e) => `<li><b>${esc(e[0])}</b><span>${esc(EN ? e[2] || e[1] : e[1] || e[2])}</span></li>`).join('')}</ol>` : ''}
${ilginc ? `<h3>${T('Biliyor muydunuz?', 'Did you know?')}</h3><p>${esc(ilginc)}</p>` : ''}
${src.length ? `<h3>${T('Kaynaklar', 'Sources')}</h3><ul class="x-src">${src.map((s) => `<li>${link(String(s))}</li>`).join('')}</ul>` : ''}
${!d ? `<p class="x-soon">${T('Ayrıntılı bilgi sayfası hazırlanıyor.', 'A detailed page is in preparation.')}</p>` : ''}
<button class="x-share" type="button">${T('Bağlantıyı kopyala', 'Copy link')}</button>
</div>`;
    panel.hidden = false; panel.scrollTop = 0;
    panel.querySelector('.x-close').onclick = close;
    const sb = panel.querySelector('.x-share');
    sb.onclick = () => { const u = location.origin + location.pathname + location.search + '#yer=' + slug(p.k); (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(() => { sb.textContent = T('Kopyalandı ✓', 'Copied ✓'); }, () => { prompt(T('Bağlantı', 'Link'), u); }); };
    try { history.replaceState(null, '', '#yer=' + slug(p.k)); } catch (e) { /* yoksay */ }
    for (const L of M.__labels) L.el.classList.toggle('x-sel', L.el.textContent === p.k);
    if (fly) flyTo(M, p);
    if (onOpenMobile) onOpenMobile();
    M.__dirty = true;
  }
  function close() {
    panel.hidden = true; current = null;
    for (const L of M.__labels) L.el.classList.remove('x-sel');
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* yoksay */ }
  }

  // ---- yapının kendisine tıklama: her yerin ekrandaki "kapsülü" (taban–tepe, yarıçap) içinde mi? ----
  const cam = M.__camera, v = cam.position.clone(), items = [];
  for (const L of M.__labels) { const p = byName.get(L.el.textContent); if (p) items.push({ p, L, r: RAD[p.k] || 32 }); }
  const cv = M.__renderer.domElement;
  function pick(cx, cy) {
    const W = window.innerWidth, H = window.innerHeight; let best = null, bd = 1e9;
    for (const it of items) {
      const P = it.L.p, g = M.__ground(P.x, P.z), dist = cam.position.distanceTo(P);
      if (dist > 5200) continue;
      v.set(P.x, g, P.z).project(cam); if (v.z > 1) continue;
      const x0 = (v.x + 1) / 2 * W, y0 = (1 - v.y) / 2 * H;
      v.set(P.x, Math.max(g + 6, P.y - 14), P.z).project(cam);
      const x1 = (v.x + 1) / 2 * W, y1 = (1 - v.y) / 2 * H;
      const pxPerM = (H / 2) / (Math.tan((cam.fov * Math.PI) / 360) * dist), rr = Math.max(14, Math.min(it.r * pxPerM, 260));
      const dx = x1 - x0, dy = y1 - y0, l2 = dx * dx + dy * dy, t = l2 ? Math.max(0, Math.min(1, ((cx - x0) * dx + (cy - y0) * dy) / l2)) : 0;
      const d = Math.hypot(cx - (x0 + dx * t), cy - (y0 + dy * t));
      if (d <= rr) { const score = d / rr + dist / 20000 + it.r / 2000; if (score < bd) { bd = score; best = it; } }   // küçük ve yakın yapı öncelikli
    }
    return best;
  }
  let down = null;
  cv.addEventListener('pointerdown', (e) => { down = [e.clientX, e.clientY, performance.now()]; });
  cv.addEventListener('pointerup', (e) => {
    if (!down) return; const moved = Math.hypot(e.clientX - down[0], e.clientY - down[1]), dt = performance.now() - down[2]; down = null;
    if (moved > 6 || dt > 450) return;
    const it = pick(e.clientX, e.clientY); if (it) show(it.p);
  });
  let hov = null, raf = 0, last = null;
  cv.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons) return; last = [e.clientX, e.clientY];
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; const it = pick(last[0], last[1]); if (it === hov) return; if (hov) hov.L.el.classList.remove('x-hov'); hov = it; if (hov) hov.L.el.classList.add('x-hov'); cv.style.cursor = hov ? 'pointer' : ''; });
  });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  // doğrudan bağlantı: #yer=Ayasofya
  const openHash = () => { const m = /#yer=([^&]+)/.exec(location.hash); if (!m) return; const k = decodeURIComponent(m[1]).replace(/_/g, ' '); const p = byName.get(k); if (p && p !== current) show(p); };
  setTimeout(openHash, 600); window.addEventListener('hashchange', openHash);
  return { show, close };
}
