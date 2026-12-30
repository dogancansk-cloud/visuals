// Oyunun kendi ışığı: haritadaki havaların daha karşıtlıklı, çizgi film havasında uyarlaması. Güneş güçlü ve sıcak, gölgeler serin ve mavimsi, gökyüzü dolgun.
import { HAVA } from '../harita/src/malzeme.js';
const parca = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), yaz = (r) => '#' + r.map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('');
export const doygun = (h, k, p = 1) => { const r = parca(h), l = r[0] * 0.3 + r[1] * 0.59 + r[2] * 0.11; return yaz(r.map((v) => (l + (v - l) * k) * p)); };
export const GUNLER = Object.fromEntries(Object.entries(HAVA).map(([ad, h]) => [ad, h.gece ? h : { ...h, gG: h.gG * 1.17, hG: h.hG * 0.74, gR: doygun(h.gR, 1.12), hU: doygun(h.hU, 1.75), hA: doygun(h.hA, 1.3), ust: doygun(h.ust, 1.14, 0.97), ufuk: doygun(h.ufuk, 1.1) }]));
// akşam yarışı: güneş altın, gölgeler mavi kalsın, her şey turuncuya boyanmasın
Object.assign(GUNLER.aksam, { gR: '#ffc58c', gG: 3.8, hU: '#97b0ee', hA: '#a98a7c', hG: 1.42, ufuk: '#f3cba6', ust: '#5c86c8', ek: { pusG: 0.29, pusR: '#dcae94' } });
