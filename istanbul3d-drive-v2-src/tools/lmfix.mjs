// Anıt karolarındaki başıboş parçaları siler (grand.mjs / historic.mjs yeniden çalışırsa ardından bir kez daha çalıştır):
//   node tools/lmfix.mjs
// Kayıt: dosya, renk, kutu (x0, z0, x1, z1) ve en az yükseklik; kutunun içinde kalan, o renkteki üçgenler kaldırılır.
import fs from 'fs';
const FIX = [['lm_5_4.bin', [209, 54, 17], [-534.5, 737, -516, 784], 5], ['lm_5_4.bin', [147, 33, 18], [-534.5, 737, -516, 784], -5]]; // Yeni Cami'nin arkasında yarısı kesilmiş binadan artan çatı ve duvarlar
for (const [f, c, [x0, z0, x1, z1], y0] of FIX) {
  const p = new URL('../../istanbul3d-drive-v2/data/lm/' + f, import.meta.url).pathname, b = fs.readFileSync(p), nv = b.readUInt32LE(0), ni = b.readUInt32LE(4), ox = b.readFloatLE(8), oz = b.readFloatLE(12);
  const P = 16, C = P + nv * 6; let I = C + nv * 3; I += (4 - (I % 4)) % 4; const w = nv < 65536 ? 2 : 4, rd = (k) => (w === 2 ? b.readUInt16LE(I + k * 2) : b.readUInt32LE(I + k * 4)), wr = (k, v) => (w === 2 ? b.writeUInt16LE(v, I + k * 2) : b.writeUInt32LE(v, I + k * 4));
  let n = 0;
  for (let t = 0; t < ni; t += 3) {
    let ok = true; for (let k = 0; k < 3 && ok; k++) { const v = rd(t + k), x = b.readUInt16LE(P + v * 6) * 0.05 + ox, y = b.readUInt16LE(P + v * 6 + 2) * 0.05 - 60, z = b.readUInt16LE(P + v * 6 + 4) * 0.05 + oz; ok = x > x0 && x < x1 && z > z0 && z < z1 && y > y0 && Math.abs(b[C + v * 3] - c[0]) < 3 && Math.abs(b[C + v * 3 + 1] - c[1]) < 3; }
    if (ok) { wr(t + 1, rd(t)); wr(t + 2, rd(t)); n++; }
  }
  fs.writeFileSync(p, b); console.log(f, n, 'üçgen silindi');
}
