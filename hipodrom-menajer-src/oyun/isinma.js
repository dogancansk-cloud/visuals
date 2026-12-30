// Isınma: ekran kartı, her malzemenin programını ilk çizimde derler. Hepsi birden istenirse telefonda ilk açılışta uzun bir donma olur; tarayıcı bunu takılma sanıp ekran kartını kesebilir.
// Bu yüzden sahne parça parça çizilir ve her parçanın bitmesi beklenir. Hızlı cihazda parçalar hemen büyür, yavaşta küçülür.
import { Vector4 } from 'three';
const KAT = 30, bekle = (ms) => new Promise((r) => setTimeout(r, ms));
// ekran kartı verilen işi bitirene kadar bekler (sayfayı dondurmadan)
async function bitsin(gl) { const s = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0), t = performance.now(); gl.flush(); if (!s) return; do await bekle(0); while (!gl.isContextLost() && gl.clientWaitSync(s, 0, 0) === gl.TIMEOUT_EXPIRED && performance.now() - t < 9000); gl.deleteSync(s); }
// hedef: çizilecek resim (null: tuval, yalnız bir noktasına), n: ilk parçada kaç malzeme, ara: parçalar arasında dinlenme (ms), dur(): kesilsin mi
export async function isit({ r, sahne, cam, hedef = null, n = 3, enCok = 40, ara = 0, ilerle, dur }) {
  const gl = r.getContext(), L = [], G = new Set(), I = []; sahne.traverse((o) => { if (o.isLight) I.push(o); else if (o.material && (o.isMesh || o.isPoints || o.isLine)) { const k = [].concat(o.material).map((m) => m.uuid).join() + (o.isInstancedMesh ? 'i' : '') + (o.receiveShadow ? 'g' : '') + (o.castShadow ? 'd' + (o.customDepthMaterial?.uuid || '') : ''); if (!G.has(k)) { G.add(k); L.push(o); } } });
  let i = 0; const g0 = I.filter((l) => l.castShadow && l.shadow);
  while (i < L.length) {
    if (gl.isContextLost() || (dur && dur())) return false; const P = L.slice(i, i + n), t = performance.now(), geri = [], lm = cam.layers.mask, ac = r.autoClear, st = r.getScissorTest(), sc = r.getScissor(new Vector4()), gn = g0.map((l) => [l.shadow.autoUpdate, l.shadow.needsUpdate]), rt = r.getRenderTarget();
    for (const l of I) { geri.push([l.layers, 'mask', l.layers.mask]); l.layers.enable(KAT); } for (const o of P) { geri.push([o.layers, 'mask', o.layers.mask], [o, 'frustumCulled', o.frustumCulled]); o.layers.enable(KAT); o.frustumCulled = false; for (let a = o; a; a = a.parent) if (!a.visible) { geri.push([a, 'visible', false]); a.visible = true; } } for (const l of g0) l.shadow.needsUpdate = true; cam.layers.set(KAT);
    try { r.setRenderTarget(hedef); if (!hedef) { r.autoClear = false; r.setScissorTest(true); r.setScissor(0, 0, 1, 1); } r.render(sahne, cam); } finally { if (!hedef) { r.setScissor(sc); r.setScissorTest(st); r.autoClear = ac; } r.setRenderTarget(rt); cam.layers.mask = lm; for (const [o, k, v] of geri.reverse()) o[k] = v; g0.forEach((l, j) => { [l.shadow.autoUpdate, l.shadow.needsUpdate] = gn[j]; l.shadow.needsUpdate = true; }); }
    await bitsin(gl); const g = performance.now() - t; i += P.length; if (g < 45) n = Math.min(enCok, n * 2); else if (g > 600) n = Math.max(1, n >> 1); ilerle?.(i / L.length); if (ara) await bekle(ara);
  }
  return true;
}
