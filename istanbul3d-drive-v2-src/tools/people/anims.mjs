// Hareketler: Rocketbox FBX → indirgenmiş iskelette yerel dönüşler (int16) + kalça yeri. Çıktı: anims.bin (gzip) + anims.json
// Kullanım: SRC=<klasör> OUT=<çıktı> node anims.mjs
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import * as THREE from 'three'; import { loadFbx } from './fbx.mjs'; import { BONES, SRCB, PARENT } from './bones.mjs';
const SRC = process.env.SRC, OUT = process.env.OUT;
// [oyundaki ad, kaynak, saniyede kare, başlangıç sn, süre sn (0: hepsi), döngü dikişi sn]
const WALK = (k, s) => [k, s, 30, 0, 0, 0];
const L = {
  m: [WALK('walk0', 'm_walk_neutral'), WALK('walk1', 'm_walk_neutral_02'), WALK('walk2', 'm_walk_cool_02'), WALK('walk3', 'm_walk_neutral_01'), WALK('brisk', 'm_walk_fast_02'), WALK('slow', 'm_walk_slow_01'), WALK('stroll', 'm_walk_stroll_01'), WALK('jog', 'm_run_slow_01'), WALK('run', 'm_run_neutral'),
    ['idle0', 'm_idle_neutral_01', 10, 0, 0, 0], ['idle1', 'm_idle_waiting_02', 10, 0, 0, 0], ['idle2', 'm_idle_neutral_09', 10, 0, 0, 0], ['look', 'm_idle_look_around_03', 12, 0, 0, 0], ['talk0', 'm_gestic_talk_neutral_01', 12, 0, 22, 1], ['talk1', 'm_gestic_talk_excited_01', 12, 0, 0, 0], ['talk2', 'm_gestic_talk_relaxed_02', 12, 0, 20, 1],
    ['listen0', 'm_gestic_listen_neutral_02', 10, 0, 0, 0], ['listen1', 'm_gestic_listen_relaxed_01', 10, 0, 20, 1], ['laugh', 'm_gestic_laugh_low', 12, 0, 0, 0], ['angry', 'm_gestic_talk_angry_01', 14, 0, 22, 1], ['phone', 'm_cell_phone_talk_01', 10, 0, 0, 0], ['text', 'm_cell_phone_textmessage', 10, 0, 0, 0], ['photo', 'm_take_picture', 12, 0, 0, 0],
    ['sit0', 'm_sit_chair_idle_neutral_01', 8, 0, 24, 1], ['sit1', 'm_sit_chair_idle_relaxed_01', 8, 0, 24, 1], ['sitT', 'm_sit_table_idle_neutral_01', 8, 0, 24, 1], ['rise', 'm_crouch_out', 15, 0, 0, 0], ['umb', 'm_umbrella_idle_01', 6, 2, 4, 1], ['wave', 'm_wave_02', 14, 0, 0, 0], ['work', 'm_work_table', 10, 0, 0, 0]],
  f: [WALK('walk0', 'f_walk_neutral'), WALK('walk1', 'f_walk_neutral_02'), WALK('walk2', 'f_walk_self-assured'), WALK('walk3', 'f_walk_neutral_01'), WALK('brisk', 'f_walk_fast_02'), WALK('slow', 'f_walk_slow_01'), WALK('stroll', 'f_walk_stroll_01'), WALK('jog', 'f_run_slow_01'), WALK('run', 'f_run_neutral'),
    ['idle0', 'f_idle_neutral_01', 10, 0, 0, 0], ['idle1', 'f_idle_neutral_04', 10, 0, 0, 0], ['idle2', 'f_idle_move_leg_01', 10, 0, 0, 0], ['look', 'f_idle_look_around_01', 12, 0, 0, 0], ['talk0', 'f_gestic_talk_neutral_01', 12, 0, 22, 1], ['talk1', 'f_gestic_talk_excited_01', 12, 0, 0, 0], ['talk2', 'f_gestic_talk_relaxed_02', 12, 0, 20, 1],
    ['listen0', 'f_gestic_listen_neutral_02', 10, 0, 0, 0], ['listen1', 'f_gestic_listen_relaxed_01', 10, 0, 20, 1], ['laugh', 'f_gestic_laugh_low', 12, 0, 0, 0], ['angry', 'f_gestic_talk_angry_01', 14, 0, 22, 1], ['phone', 'f_cell_phone_talk_01', 10, 0, 0, 0], ['text', 'f_cell_phone_textmessage', 10, 0, 0, 0], ['photo', 'f_take_picture', 12, 0, 0, 0],
    ['sit0', 'f_sit_chair_idle_neutral_01', 8, 0, 24, 1], ['sit1', 'f_sit_chair_idle_relaxed_01', 8, 0, 24, 1], ['sitT', 'f_sit_table_idle_neutral_01', 8, 0, 24, 1], ['rise', 'f_crouch_out', 15, 0, 0, 0], ['umb', 'f_umbrella_idle_01', 6, 2, 4, 1], ['wave', 'f_wave_02', 14, 0, 0, 0], ['work', 'f_work_table', 10, 0, 0, 0]],
};
const NB = BONES.length, src0 = BONES.map((_, i) => [...SRCB].find(([, v]) => v === i)[0]);
const clips = {}, blobs = []; let off = 0; const hipRef = {};
for (const sex of ['m', 'f']) for (const [name, file, fps, t0, len, seam] of L[sex]) {
  const g = loadFbx(path.join(SRC, 'anim', file + '.fbx')), clip = g.animations[0], mx = new THREE.AnimationMixer(g); mx.clipAction(clip).play();
  const by = new Map(); g.traverse((o) => { const k = o.name.replace(/^Bip\d+_?/, ''); if (!by.has(k)) by.set(k, o); }); const nodes = src0.map((k) => by.get(k));
  const D = clip.duration, dur = len ? Math.min(len, D - t0) : D - t0, N = Math.round(dur * fps), q = new THREE.Quaternion(), s = new THREE.Vector3(), W = [], Pp = [];
  const samp = (t) => { mx.setTime(Math.min(Math.max(0, t), D - 1e-5)); g.updateMatrixWorld(true); const R = nodes.map((n) => { const p = new THREE.Vector3(), r = new THREE.Quaternion(); n.matrixWorld.decompose(p, r, s); return { p: p.multiplyScalar(0.01), r }; }); return { q: R.map((x, i) => (PARENT[i] < 0 ? x.r.clone() : R[PARENT[i]].r.clone().invert().multiply(x.r))), p: R[0].p, th: R[20].p, fl: R[22].p, fr: R[26].p }; };
  const isW = seam === 0 && fps === 30; const F = []; for (let i = 0; i < N; i++) F.push(samp(t0 + i / fps));
  if (seam) { const M = Math.round(seam * fps); for (let i = 0; i < M; i++) { const a = samp(t0 + dur - 1e-3 - 0 + (i - M) / fps), k = 0.5 - 0.5 * Math.cos(((i + 0.5) / M) * Math.PI), tgt = F[0]; const f = F[N - M + i]; f.q.forEach((x, j) => x.slerp(tgt.q[j], k)); f.p.lerp(tgt.p, k); void a; } }
  // yürüyüş: yatay ilerleme çıkarılır (sabit hız), salınım kalır
  let v = 0; if (isW) { const e = samp(D - 1e-4); v = (e.p.z - F[0].p.z) / D; F.forEach((f, i) => { f.p.z -= (v * i) / fps; }); const mz = F.reduce((a, f) => a + f.p.z, 0) / N, mxx = F.reduce((a, f) => a + f.p.x, 0) / N; F.forEach((f) => { f.p.z -= mz; f.p.x -= mxx; });
    // evre: sol ayağın en önde olduğu an sıfır kabul edilir (yürüyüşler arasında geçerken adımlar uyuşsun)
    let bi = 0, bz = -9; F.forEach((f, i) => { const z = f.fl.z - (v * i) / fps - (f.fr.z - (v * i) / fps); if (z > bz) { bz = z; bi = i; } }); F.push(...F.splice(0, bi)); }
  hipRef[sex] ??= 0; if (name === 'idle0') hipRef[sex] = F[0].p.y;
  const buf = new Int16Array(N * (3 + NB * 3)); F.forEach((f, i) => { let o = i * (3 + NB * 3); buf[o++] = Math.round(f.p.x * 8000); buf[o++] = Math.round(f.p.y * 8000); buf[o++] = Math.round(f.p.z * 8000); for (const r of f.q) { const sg = r.w < 0 ? -1 : 1; buf[o++] = Math.round(r.x * sg * 32000); buf[o++] = Math.round(r.y * sg * 32000); buf[o++] = Math.round(r.z * sg * 32000); } });
  clips[`${sex}_${name}`] = { o: off, n: N, fps, v: +v.toFixed(3) }; off += buf.length; blobs.push({ buf, N });
  console.log(`${sex}_${name}`.padEnd(12), file.padEnd(32), 'kare', N, 'hız', v.toFixed(2), 'kalça', F[0].p.y.toFixed(3));
}
// kanal kanal fark + bayt düzlemi → gzip
const C = 3 + NB * 3, all = Buffer.alloc(off * 2); let w = 0; const lo = [], hi = [];
for (const { buf, N } of blobs) for (let c = 0; c < C; c++) { let p = 0; for (let i = 0; i < N; i++) { const x = buf[i * C + c], d = (x - p) & 65535; p = x; lo.push(d & 255); hi.push(d >> 8); } }
for (const b of lo) all[w++] = b; for (const b of hi) all[w++] = b;
const gz = zlib.gzipSync(all, { level: 9 }); fs.writeFileSync(path.join(OUT, 'anims.bin'), gz); fs.writeFileSync(path.join(OUT, 'anims.json'), JSON.stringify({ hip: hipRef, clips }));
console.log('toplam', (all.length / 1024) | 0, 'KB →', (gz.length / 1024) | 0, 'KB', hipRef);
