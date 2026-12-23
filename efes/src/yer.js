// Yer dizini: haritada yer kaplayan her şey (yapı, cadde, sur, yol, sokak, ev, tezgâh, bina) yönlü kutu ve yıl aralığı olarak tutulur.
// Evler, tezgâhlar, ağaçlar ve mezarlar yerleşirken buraya sorar; böylece hiçbiri ötekinin içine girmez.
export function yerKur(C = 32) {
  const H = new Map(), T = []; let im = 0;
  const kutu = (x, z, ux, uz, hu, hv, y0 = -1e5, y1 = 1e5, tip = '', kim = '') => ({ x, z, ux, uz, hu, hv, y0, y1, tip, kim, r: Math.hypot(hu, hv), im: 0 });
  const gez = (k, pay, f) => { const r = k.r + pay; for (let i = Math.floor((k.x - r) / C); i <= Math.floor((k.x + r) / C); i++) for (let j = Math.floor((k.z - r) / C); j <= Math.floor((k.z + r) / C); j++) if (f(i * 100003 + j)) return true; return false; };
  function ekle(k) { T.push(k); gez(k, 0, (a) => { const l = H.get(a); if (l) l.push(k); else H.set(a, [k]); }); return k; }
  // çoklu çizgi: her parça bir kutu (dirsekte boşluk kalmasın diye yarım genişlik kadar uzar)
  function hat(P, w, y0, y1, tip, kim) { for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 0.01) continue; ekle(kutu((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]) / L, (b[1] - a[1]) / L, L / 2 + (P.length > 2 ? w * 0.3 : 0), w / 2, y0, y1, tip, kim)); } }
  // iki yönlü kutu kesişiyor mu (ayıran eksen); pay: araya konacak boşluk
  function kesisir(a, b, pay = 0) { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > (a.r + b.r + pay) ** 2) return false; const c = Math.abs(a.ux * b.ux + a.uz * b.uz), s = Math.abs(a.ux * b.uz - a.uz * b.ux);
    if (Math.abs(dx * a.ux + dz * a.uz) >= a.hu + b.hu * c + b.hv * s + pay || Math.abs(-dx * a.uz + dz * a.ux) >= a.hv + b.hu * s + b.hv * c + pay) return false;
    return Math.abs(dx * b.ux + dz * b.uz) < b.hu + a.hu * c + a.hv * s + pay && Math.abs(-dx * b.uz + dz * b.ux) < b.hv + a.hu * s + a.hv * c + pay; }
  // k ile kesişen kayıtlar; suz(kayıt) false dönerse ya da yıl aralıkları ayrıysa atlanır
  function ara(k, pay = 0, suz = null) { const O = []; im++; gez(k, pay, (a) => { const l = H.get(a); if (l) for (const e of l) { if (e.im === im || e === k) continue; e.im = im; if (e.y0 >= k.y1 || e.y1 <= k.y0 || (suz && !suz(e))) continue; if (kesisir(k, e, pay)) O.push(e); } }); return O; }
  // yıl aralıklarını birleştirir
  const birlestir = (L) => { const S = L.map((e) => [e.y0, e.y1]).sort((a, b) => a[0] - b[0]), O = []; for (const [a, b] of S) { const s = O[O.length - 1]; if (s && a <= s[1] + 1) s[1] = Math.max(s[1], b); else O.push([a, b]); } return O; };
  return { kutu, ekle, hat, ara, kesisir, birlestir, T };
}
