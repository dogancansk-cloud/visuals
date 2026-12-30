// Menünün arkasındaki yarış için iyi tohumları arar: kamera (oyuncunun sol arkası) kimsenin içine girmesin, çevrede çok ekip görünsün, kaza olmasın.
// node tools/afis.mjs [kaç tohum]   → src/afis.js'teki AFIS tablosu: dörtlü başına [tohum, başlangıç sn, bitiş sn]
import { Yaris } from '../src/yaris.js';
import { AFIS_KAM, afisYaris } from '../src/afis.js';
const kac = +(process.argv[2] || 300), dt = 1 / 60;
const kutu = (px, pz, cx, cz, th, hl, hw) => { const s = Math.sin(th), c = Math.cos(th), dx = px - cx, dz = pz - cz, on = dx * s + dz * c, yan = dx * c - dz * s; return Math.hypot(Math.max(0, Math.abs(on) - hl), Math.max(0, Math.abs(yan) - hw)); };
for (let d = 0; d < 6; d++) {
  const L = [];
  for (let th = 1; th <= kac; th++) {
    const y = afisYaris(Yaris, th, 0, d), b = y.B[0]; let t = 0, bas = 0, son = 0, puan = 0, n = 0, yakin = 99, kaza = false, kth = null;
    while (t < 60) {
      y.adim(dt / 2, null); y.adim(dt / 2, null); t += dt; for (const q of y.B) { if (q.durum === 'kaza') kaza = true; q.olay.length = 0; q.vurus.length = 0; } if (kaza) break;
      if (b.z > -42 && b.x < 0 && !bas) bas = t; if (!bas) continue; if (b.z > 150) { son = t; break; }
      kth = kth === null ? b.th : kth + (b.th - kth) * (1 - Math.exp(-dt * 1.6)); const s = Math.sin(kth), c = Math.cos(kth), K = AFIS_KAM, kx = b.x + s * K.k[0] + c * K.k[1], kz = b.z + c * K.k[0] - s * K.k[1], bx = b.x + s * K.b[0] + c * K.b[1] - kx, bz = b.z + c * K.b[0] - s * K.b[1] - kz, bl = Math.hypot(bx, bz);
      let g = 0; for (const q of y.B) { if (q === b) continue; yakin = Math.min(yakin, kutu(kx, kz, q.x, q.z, q.th, 1.7, 1.75), kutu(kx, kz, q.ax, q.az, q.psi, 0.9, 1.0)); const dx = q.x - kx, dz = q.z - kz, on = (dx * bx + dz * bz) / bl, yan = (dx * bz - dz * bx) / bl; if (on > 2 && on < 26 && Math.abs(yan) < on * 0.78 + 1.5) g += on < 14 ? 1 : 0.6; }
      puan += Math.min(4.5, g); n++;
    }
    if (!kaza && son && yakin > 1.7) L.push([th, +bas.toFixed(1), +son.toFixed(1), puan / n, yakin]);
  }
  L.sort((a, b) => b[3] - a[3]); console.log(`  [${L.slice(0, 4).map(q => `[${q[0]}, ${q[1]}, ${q[2]}]`).join(', ')}],      // ${d}: puan ${L.slice(0, 4).map(q => q[3].toFixed(1)).join(' ')}, en yakın ${L.slice(0, 4).map(q => q[4].toFixed(1)).join(' ')} m, uygun ${L.length}/${kac}`);
}
