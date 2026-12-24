// Hata notları (Sürüş v2'deki sistemin aynısı): 📝 düğmesi ya da N tuşu o anın ekran görüntüsünü, kamera konumunu,
// baktığı noktayı, en yakın yeri ve saati saklar. Notlar bu cihazda (IndexedDB) birikir; "Paylaş / indir" hepsini
// resimleriyle tek bir .html dosyasında toplar. Dosyanın sonundaki JSON okunur; her nota ?cam=... bağlantısıyla gidilir.
const DB = 'sultanahmet_notes', ST = 'notes';
const db = () => new Promise((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST, { keyPath: 'id' }); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => { const t = d.transaction(ST, mode), q = fn(t.objectStore(ST)); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); }); };
const all = () => tx('readonly', (s) => s.getAll()).catch(() => []);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = (n) => String(n).padStart(2, '0'), d = (tr, en) => (document.documentElement.lang === 'en' ? en : tr);      // d: sayfanın diline göre metin
const stamp = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

export function installNotes(M, bar) {
  const cam = M.__camera, C = M.__controls;
  const btn = document.createElement('button'); btn.className = 'd x-note'; btn.type = 'button';
  btn.innerHTML = '<span></span><span class="x-note-n"></span>';
  const dil = () => { btn.title = d('Not al: o anın ekran görüntüsü + konum (N). Basılı tut: notlar', 'Take a note: screenshot + position (N). Hold: notes'); btn.firstChild.textContent = d('📝 Hata bildir', '📝 Report'); }; dil();
  bar.append(btn);
  const el = document.createElement('div'); el.id = 'x-notes'; el.hidden = true; document.body.append(el);
  for (const ev of ['keydown', 'keyup', 'pointerdown', 'touchstart', 'wheel']) el.addEventListener(ev, (e) => e.stopPropagation());
  let count = 0, open = false, pending = null;
  const toast = (s) => { const t = document.createElement('div'); t.className = 'x-toast'; t.textContent = s; document.body.append(t); setTimeout(() => t.remove(), 1600); };
  const refresh = async () => { count = (await all()).length; btn.querySelector('.x-note-n').textContent = count ? String(count) : ''; };

  // ekran görüntüsü: 3B sahne + o an görünen etiketler, en çok 1280 px JPEG
  function grab() {
    M.__renderer.render(M.__scene, cam);
    const src = M.__renderer.domElement, k = Math.min(1, 1280 / src.width), c = document.createElement('canvas');
    c.width = Math.round(src.width * k); c.height = Math.round(src.height * k);
    const g = c.getContext('2d'); g.drawImage(src, 0, 0, c.width, c.height);
    const sx = c.width / innerWidth, sy = c.height / innerHeight;
    g.font = `600 ${Math.max(10, 12 * sx)}px system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'bottom';
    for (const L of M.__labels) { if (!L.on) continue; const xy = /translate\(([-\d.]+)px, ?([-\d.]+)px\)\s*$/.exec(L.el.style.transform); if (!xy) continue; const x = parseFloat(xy[1]) * sx, y = parseFloat(xy[2]) * sy, t = L.el.textContent, w = g.measureText(t).width + 10; g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(x - w / 2, y - 17 * sx, w, 16 * sx); g.fillStyle = '#222'; g.fillText(t, x, y - 2 * sx); }
    M.__dirty = true;
    return c.toDataURL('image/jpeg', 0.72);
  }
  function info() {
    const t = C.target, p = cam.position; let near = '', nd = 1e9;
    for (const L of M.__labels) { if (L.var === false) continue; const d = Math.hypot(L.p.x - t.x, L.p.z - t.z); if (d < nd) { nd = d; near = L.el.textContent; } }
    const sel = document.querySelector('.kart:not([hidden]) h2');
    return { px: +p.x.toFixed(1), py: +p.y.toFixed(1), pz: +p.z.toFixed(1), tx: +t.x.toFixed(1), ty: +t.y.toFixed(1), tz: +t.z.toFixed(1), near, nearDist: Math.round(nd), selected: sel ? sel.textContent : '', yol: location.pathname, ek: M.__ek ? M.__ek() : '', hour: (document.getElementById('hour') || {}).value || '', hourText: (document.getElementById('hourtxt') || {}).textContent || '' };
  }
  function close() { open = false; el.hidden = true; el.innerHTML = ''; pending = null; }
  function take() {
    if (open) return;
    let img = ''; try { img = grab(); } catch (e) { /* yakalanamadı */ }
    pending = { img, info: info(), screen: `${innerWidth}×${innerHeight}` };
    const i = pending.info; open = true; el.hidden = false;
    el.innerHTML = `<div class="nbox"><div class="nhead">${d('Not', 'Note')} <small>${esc(i.selected || i.near || '')}${i.hourText ? ' · ' + esc(i.hourText) : ''}</small></div>
      ${img ? `<img class="nshot" src="${img}" alt="">` : `<div class="nshot none">${d('Ekran görüntüsü alınamadı', 'No screenshot')}</div>`}
      <textarea id="ntext" rows="3" placeholder="${d('Ne yanlış ya da eksik? (örn. kubbe yanlış, etiket yanlış yerde, burada şu olmalı)', 'What is wrong or missing? (e.g. wrong dome, label in the wrong place)')}"></textarea>
      <div class="nrow"><button id="nsave" class="pri">${d('Kaydet', 'Save')}</button><button id="ncancel">${d('Vazgeç', 'Cancel')}</button><button id="nlist">${d('Notlar', 'Notes')} (${count})</button></div></div>`;
    const ta = el.querySelector('#ntext'); setTimeout(() => ta.focus(), 50);
    el.querySelector('#nsave').onclick = () => save(ta.value);
    el.querySelector('#ncancel').onclick = close;
    el.querySelector('#nlist').onclick = showList;
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); save(ta.value); } if (e.key === 'Escape') close(); };
  }
  async function save(text) {
    if (!pending) return; const p = pending;
    const n = { id: Date.now(), text: text.trim() || d('(yazı yok)', '(no text)'), when: stamp(), img: p.img, screen: p.screen, device: navigator.userAgent.replace(/\s*\(.*?\)\s*/g, ' ').slice(0, 80), ...p.info };
    try { await tx('readwrite', (s) => s.put(n)); } catch (e) { toast(d('Not kaydedilemedi', 'Note could not be saved')); return; }
    close(); await refresh(); toast(`${d('Not kaydedildi', 'Note saved')} (${count})`);
  }
  const link = (n) => `${location.origin + (n.yol || location.pathname)}?cam=${n.px},${n.py},${n.pz},${n.tx},${n.ty},${n.tz}${n.hour ? '&hour=' + n.hour : ''}${n.ek || ''}`;      // not hangi sayfada, hangi aşamada alındıysa oraya döner
  async function showList() {
    const list = (await all()).sort((a, b) => a.id - b.id); open = true; el.hidden = false;
    el.innerHTML = `<div class="nbox wide"><div class="nhead">${d('Notlar', 'Notes')} <small>${list.length} ${d('not · bu cihazda saklı', 'note(s) · kept on this device')}</small></div>
      <div class="nlist">${list.length ? list.map((n, i) => `<div class="nitem"><b>${i + 1}</b>${n.img ? `<img src="${n.img}" alt="">` : '<span></span>'}<div><div>${esc(n.text)}</div><small>${esc(n.selected || n.near || '—')} · ${n.when}</small></div><button data-del="${n.id}" title="${d('Sil', 'Delete')}">✕</button></div>`).join('') : `<p class="nempty">${d('Henüz not yok. Üstteki 📝 düğmesine bas.', 'No notes yet. Use the 📝 button above.')}</p>`}</div>
      <div class="nrow"><button id="nshare" class="pri" ${list.length ? '' : 'disabled'}>${d('Paylaş / indir', 'Share / download')}</button><button id="nclear" ${list.length ? '' : 'disabled'}>${d('Hepsini sil', 'Delete all')}</button><button id="nclose">${d('Kapat', 'Close')}</button></div>
      <p class="nhint">${d('“Paylaş / indir” bütün notları resimleriyle tek bir dosyada toplar. O dosyayı sohbete ekle.', '“Share / download” puts all notes and their pictures into one file.')}</p></div>`;
    el.querySelectorAll('[data-del]').forEach((b) => { b.onclick = async () => { await tx('readwrite', (s) => s.delete(Number(b.dataset.del))); await refresh(); showList(); }; });
    el.querySelector('#nclose').onclick = close;
    el.querySelector('#nshare').onclick = () => share(list);
    el.querySelector('#nclear').onclick = async () => { const b = el.querySelector('#nclear'); if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = d('Emin misin? Tekrar bas', 'Sure? Press again'); return; } await tx('readwrite', (s) => s.clear()); await refresh(); showList(); };
  }
  // tek .html dosyası: başta okunur liste, sonda makinenin okuyacağı JSON
  async function share(list) {
    const z = new Date(), name = `sultanahmet-notlari-${z.getFullYear()}${pad(z.getMonth() + 1)}${pad(z.getDate())}-${pad(z.getHours())}${pad(z.getMinutes())}.html`;
    const items = list.map((n, i) => `<section><h2>${i + 1}. ${esc(n.text)}</h2>${n.img ? `<img src="${n.img}" alt="">` : ''}<p>en yakın yer: ${esc(n.near || '—')} (${n.nearDist} m)${n.selected ? ' · açık bilgi sayfası: ' + esc(n.selected) : ''}${n.hourText ? ' · harita saati ' + esc(n.hourText) : ''}<br>bakılan nokta x ${n.tx}, z ${n.tz} · kamera ${n.px}, ${n.py}, ${n.pz} · ${n.when} · ekran ${n.screen}<br><a href="${esc(link(n))}">Bu görünüme git</a></p></section>`).join('\n');
    const data = JSON.stringify(list.map(({ img, ...r }) => ({ ...r, hasImg: !!img })));
    const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Harita notları · ${stamp(z)}</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:900px;padding:16px;background:#f4f2ee;color:#1d1d1f}section{background:#fff;border-radius:10px;padding:12px;margin:0 0 14px;box-shadow:0 1px 3px #0002}h2{font-size:17px;margin:0 0 8px}img{width:100%;border-radius:6px;display:block}p{margin:8px 0 0;color:#555;font-size:13px}</style></head>
<body><h1>Sultanahmet Camii 3D · ${list.length} not · ${stamp(z)}</h1>\n${items}\n<script type="application/json" id="notes-data">${data.replace(/</g, '\\u003c')}</script></body></html>`;
    const file = new File([html], name, { type: 'text/html' });
    const after = () => { const h = el.querySelector('.nhint'); if (h) h.textContent = d('Dosya hazır. Sohbete ekledikten sonra notları “Hepsini sil” ile temizleyebilirsin.', 'The file is ready.'); };
    try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: 'Harita notları' }); after(); return; } } catch (e) { if (e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    after();
  }

  let hold = 0;   // basılı tutunca not listesi açılır
  btn.addEventListener('pointerdown', () => { hold = setTimeout(() => { hold = -1; showList(); }, 550); });
  btn.addEventListener('pointerup', () => { if (hold > 0) { clearTimeout(hold); take(); } hold = 0; });
  btn.addEventListener('pointerleave', () => { if (hold > 0) clearTimeout(hold); hold = 0; });
  btn.addEventListener('contextmenu', (e) => e.preventDefault()); btn.addEventListener('click', (e) => { if (e.detail === 0) take(); });      // detail 0: klavyeyle basıldı
  window.addEventListener('keydown', (e) => { if (open || e.ctrlKey || e.metaKey || e.altKey) return; const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA')) return; if (e.key === 'n' || e.key === 'N') { e.preventDefault(); take(); } });
  refresh();

  // ?cam=px,py,pz,tx,ty,tz[&hour=..] : nottaki görünümü aç
  const Q = new URLSearchParams(location.search), cq = (Q.get('cam') || '').split(',').map(Number);
  if (cq.length === 6 && cq.every(isFinite)) setTimeout(() => {
    C.maxPolarAngle = Math.max(C.maxPolarAngle, 1.45); cam.position.set(cq[0], cq[1], cq[2]); C.target.set(cq[3], cq[4], cq[5]); C.update && C.update();
    const h = document.getElementById('hour'); if (h && Q.get('hour')) { h.value = Q.get('hour'); h.dispatchEvent(new Event('input', { bubbles: true })); }
    M.__dirty = true;
  }, 800);
  return { take, showList, dil };
}
