// Garaj: araç modellerini oyunun kendi ışığı ve malzemesiyle yakından gösterir (yalnız geliştirme; yayına girmez).
// Adres: /tools/garage/?m=sedan0,bus&cam=34|yan|arka|on|ust&hour=14&col=%23f4f4f2
import * as THREE from 'three';
import { Env } from '../../src/env';
import { Post } from '../../src/post';
import { loadFigures } from '../../src/game/figures';
const Q = new URLSearchParams(location.search), W = innerWidth, H = innerHeight;
(async () => {
  await loadFigures('/data/people/figures.bin');
  const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.toneMapping = THREE.ACESFilmicToneMapping; document.body.appendChild(r.domElement);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(Number(Q.get('fov') || 32), W / H, 0.1, 5000);
  const env = new Env(scene, true, 3000, false, r, { shadowMap: 2048, shadowExt: 24 }); env.hour = Number(Q.get('hour') || 14.5); env.timeScale = 0; env.auto = false;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#5a5b5d', roughness: 0.95 })); ground.receiveShadow = true; scene.add(ground);
  const lib = await import('./fleetlib').then((f) => f.lib(Q));
  const names = (Q.get('m') || lib.names.join(',')).split(',').filter((n) => lib.names.includes(n)), cols = (Q.get('col') || '#f4f4f2,#8a1c1c,#1f3b70,#9a9ea3,#2a2c30,#c9b48a').split(',');
  let x = 0; const gap = 0.9, info: string[] = [], yaw = Number(Q.get('yaw') || 0);
  const items = names.map((n) => { const o = lib.make(n) as { geom: THREE.BufferGeometry; mat: THREE.Material; glass?: THREE.BufferGeometry | null; gmat?: THREE.Material; dyn?: number[]; body?: number[]; dent?: number[]; dent2?: number[] }; o.geom.computeBoundingBox(); return { n, ...o, b: o.geom.boundingBox! }; });
  const row = Q.get('row') || 'x'; let maxH = 0, maxL = 0;
  const objs = items.map((it, i) => {
    const w = row === 'z' ? it.b.max.z - it.b.min.z : it.b.max.x - it.b.min.x; const m = new THREE.InstancedMesh(it.geom, it.mat, 1), M = new THREE.Matrix4().makeRotationY(yaw); const c = x + w / 2; x += w + gap; if (row === 'z') M.setPosition(0, 0, c - (it.b.max.z + it.b.min.z) / 2); else M.setPosition(c - (it.b.max.x + it.b.min.x) / 2, 0, 0);
    m.setMatrixAt(0, M); m.setColorAt(0, new THREE.Color(cols[i % cols.length])); const at = (k: string, v: number[]) => it.geom.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(v), 4));
    at('aDyn', it.dyn || [Number(Q.get('brk') || 0), 0.4, Number(Q.get('st') || 0), Number(Q.get('id') || 0.2)]); at('aBody', it.body || [0, 0, 0, 0]); at('aDent', it.dent || [0, 0, 0, 0]); at('aDent2', it.dent2 || [0, 0, 0, 0]);
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); if (it.glass) { for (const k of ['aDyn', 'aBody', 'aDent', 'aDent2']) it.glass.setAttribute(k, it.geom.getAttribute(k)); const q = new THREE.InstancedMesh(it.glass, it.gmat!, 1); q.setMatrixAt(0, M); q.frustumCulled = false; q.renderOrder = 6; scene.add(q); } maxH = Math.max(maxH, it.b.max.y); maxL = Math.max(maxL, it.b.max.z - it.b.min.z); info.push(`${it.n}: ${Math.round(it.geom.attributes.position.count / 3)} üçgen, ${(it.b.max.z - it.b.min.z).toFixed(2)}×${(it.b.max.x - it.b.min.x).toFixed(2)}×${it.b.max.y.toFixed(2)} m`); return m;
  }); void objs;
  const wide = x - gap, ctr = new THREE.Vector3(row === 'z' ? 0 : wide / 2, maxH * 0.42, row === 'z' ? wide / 2 : 0), span = Math.max(wide, row === 'z' ? 0 : maxL * 0.8);
  const A: Record<string, [number, number]> = { '34': [0.62, 0.2], a34: [Math.PI - 0.62, 0.2], yan: [Math.PI / 2, 0.08], on: [0, 0.07], arka: [Math.PI, 0.07], ust: [0.5, 0.75], y34: [0.95, 0.13], ya34: [Math.PI - 0.95, 0.13] };
  const [az, el] = A[Q.get('cam') || '34'], dist = Number(Q.get('d') || 0) || (span * 0.62) / Math.tan((cam.fov * Math.PI) / 360) / Math.min(cam.aspect, 2.4) + maxL * 0.45;
  if (Q.get('cx')) ctr.x += Number(Q.get('cx')); if (Q.get('cy')) ctr.y = Number(Q.get('cy')); if (Q.get('cz')) ctr.z += Number(Q.get('cz'));
  cam.position.set(ctr.x + Math.sin(az) * Math.cos(el) * dist, ctr.y + Math.sin(el) * dist, ctr.z + Math.cos(az) * Math.cos(el) * dist); cam.lookAt(ctr);
  for (let i = 0; i < 40; i++) env.update(0.5, cam.position, ctr); scene.environmentIntensity = 1 + 1.5 * env.night;
  const post = Q.get('post') === '0' ? null : new Post(r, 4); if (post) { post.bloomThreshold = 1.3 - 0.8 * env.night; post.bloomStrength = 0.05 + 0.05 * env.night; }
  const draw = () => (post ? post.render(scene, cam) : r.render(scene, cam)); draw(); draw();
  Object.assign(window, { __info: info, __ready: true, __draw: draw });
})().catch((e) => { console.error(e); Object.assign(window, { __info: [String(e?.stack || e)], __ready: true }); });
