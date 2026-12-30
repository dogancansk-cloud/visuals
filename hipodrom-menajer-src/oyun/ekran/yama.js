// Sayfayı baştan kurmadan yeniler: yeni yazılan HTML eskisiyle karşılaştırılır, yalnız değişen yerler değişir. Böylece çubuklar, kartlar kayarak yer değiştirir, tuvaller silinmez.
// data-k: listede öğenin kimliği (yeri değişse de aynı öğe kalır). data-sabit: içine dokunulmaz (canlı pencere).
const T = document.createElement('template');
export function yama(kok, html) { T.innerHTML = html; cocuk(kok, T.content); T.innerHTML = ''; }
const kim = (n) => (n.nodeType === 1 ? n.dataset.k : undefined);
function cocuk(a, b) {
  const E = new Map(); for (const n of a.childNodes) { const k = kim(n); if (k !== undefined) E.set(k, n); }
  let s = a.firstChild; for (const y of [...b.childNodes]) {
    const k = kim(y); let e = null; if (k !== undefined) { e = E.get(k) || null; E.delete(k); if (e && e.nodeName !== y.nodeName) e = null; } else { let j = s; while (j && kim(j) !== undefined) j = j.nextSibling; if (j && j.nodeType === y.nodeType && j.nodeName === y.nodeName) e = j; }
    if (!e) { a.insertBefore(y, s); continue; } if (e === s) s = s.nextSibling; else a.insertBefore(e, s); esitle(e, y); }
  while (s) { const n = s.nextSibling; s.remove(); s = n; }
}
function esitle(e, y) {
  if (e.nodeType !== 1) { if (e.nodeValue !== y.nodeValue) e.nodeValue = y.nodeValue; return; }
  for (const { name, value } of y.attributes) if (e.getAttribute(name) !== value) e.setAttribute(name, value); for (const { name } of [...e.attributes]) if (!y.hasAttribute(name) && name !== 'width' && name !== 'height' && !(name === 'class' && e.classList.contains('dolu'))) e.removeAttribute(name);
  if (e.nodeName === 'CANVAS' || e.hasAttribute('data-sabit')) { if (e._p && e._p === y.dataset.p) e.classList.add('dolu'); return; } cocuk(e, y); }
