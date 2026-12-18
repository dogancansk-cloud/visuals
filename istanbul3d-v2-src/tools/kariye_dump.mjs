import { chromium } from '/opt/npm-tools/node_modules/playwright/index.mjs';
import fs from 'fs';
const mode = process.argv[2] || 'info';
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--disable-background-networking', '--disable-sync'] });
const page = await browser.newPage({ viewport: { width: 900, height: 700 } });
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
await page.goto('http://localhost:8765/test/kariye_3d.html', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.K && window.K.scene, null, { timeout: 60000 }).catch((e) => { console.log('ERR', errs.join(' | ')); throw e; });
await page.evaluate(() => window.K.go(window.K.PHASES.length - 1)); await page.waitForTimeout(4000);
const out = await page.evaluate((mode) => {
  const K = window.K, res = { phases: K.PHASES.map((p) => p.key + ' ' + p.yr.tr + ' ' + p.title.tr), meshes: [] };
  K.scene.updateMatrixWorld(true);
  const vis = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  K.scene.traverse((o) => {
    if (!o.isMesh || !vis(o)) return;
    const g = o.geometry, pa = g.attributes.position; if (!pa) return;
    const m = Array.isArray(o.material) ? o.material[0] : o.material, v = new THREE.Vector3(), bb = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
    const P = new Float32Array(pa.count * 3);
    for (let i = 0; i < pa.count; i++) { v.fromBufferAttribute(pa, i).applyMatrix4(o.matrixWorld); P[i * 3] = v.x; P[i * 3 + 1] = v.y; P[i * 3 + 2] = v.z; bb[0] = Math.min(bb[0], v.x); bb[1] = Math.min(bb[1], v.y); bb[2] = Math.min(bb[2], v.z); bb[3] = Math.max(bb[3], v.x); bb[4] = Math.max(bb[4], v.y); bb[5] = Math.max(bb[5], v.z); }
    const info = { name: o.name || (o.parent && o.parent.name) || '', type: g.type, n: pa.count, idx: g.index ? g.index.count : 0, bb: bb.map((x) => +x.toFixed(1)), mat: m.type, col: m.color ? m.color.getHexString() : '', map: !!m.map, vc: !!m.vertexColors, tr: m.transparent, op: m.opacity, side: m.side, uni: m.uniforms ? Object.keys(m.uniforms).join(',') : '' };
    if (m.map && m.map.image) { try { const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d'); x.drawImage(m.map.image, 0, 0, 16, 16); const d = x.getImageData(0, 0, 16, 16).data; let r = 0, g2 = 0, b2 = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g2 += d[i + 1]; b2 += d[i + 2]; } const n = d.length / 4; info.mapcol = [Math.round(r / n), Math.round(g2 / n), Math.round(b2 / n)]; } catch (e) { info.mapcol = 'err ' + e.message; } }
    if (mode === 'dump') { info.pos = Array.from(P, (x) => +x.toFixed(3)); info.index = g.index ? Array.from(g.index.array) : null; if (g.attributes.color) info.vcol = Array.from(g.attributes.color.array, (x) => +x.toFixed(3)); if (g.attributes.uv) info.uv = Array.from(g.attributes.uv.array, (x) => +x.toFixed(3)); }
    res.meshes.push(info);
  });
  return res;
}, mode);
if (mode === 'dump') { fs.writeFileSync(new URL('./kariye_dump.json', import.meta.url), JSON.stringify(out)); console.log('dumped', out.meshes.length); }
else { console.log(out.phases.join('\n')); const by = {}; for (const m of out.meshes) { const k = [m.mat, m.col, m.map ? 'map' : '', m.vc ? 'vc' : '', m.tr ? 'tr' + m.op : '', 'side' + m.side].join(' '); (by[k] = by[k] || { n: 0, tris: 0, bb: [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], types: new Set() }); const b = by[k]; b.n++; b.tris += (m.idx || m.n) / 3; b.types.add(m.type); for (let i = 0; i < 3; i++) { b.bb[i] = Math.min(b.bb[i], m.bb[i]); b.bb[i + 3] = Math.max(b.bb[i + 3], m.bb[i + 3]); } }
  for (const [k, b] of Object.entries(by)) console.log(k, '| meshes', b.n, 'tris', Math.round(b.tris), 'bb', b.bb.join(','), [...b.types].join('/')); console.log('total meshes', out.meshes.length); }
await browser.close();
