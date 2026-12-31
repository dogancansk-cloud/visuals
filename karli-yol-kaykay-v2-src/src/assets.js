// Three ways to get the files: inlined as base64 (window.__A, the single-file page), listed with sizes and version tags (window.__F, the website), or plain ./assets while developing.
import { M } from './maps.js';
import { PHONE } from './device.js';
// phones: the same skater with fewer points, and pictures no finer than their screen can show (assets/tel/, half the download)
const SMALL = /^(sk\.json|sk\.gz|A_(alb|nor)\.jpg|(no|h3)\/bitki\.webp|h3\/(yol|yan|rnk)\d\d\.webp|fv\/(uz|yer)\/\d+\.avif)$/,
  LATER = /^(tel\/)?fv\/(uz|yer)\//, // fetched while riding (fv.js)
  small = (n) => PHONE && SMALL.test(n),
  pick = (n) => (small(n) ? 'tel/' + n : n),
  inl = () => window.__A,
  got = new Map();
// not wanted: a file of the map that is not played, and of two sizes the other one
function other(n) {
  const tel = n.startsWith('tel/'),
    q = tel ? n.slice(4) : n;
  return (q.includes('/') && !q.startsWith('ses/') && !q.startsWith(M.dir)) || tel !== small(q);
}
const mime = (n) => ({ jpg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif' })[n.split('.').pop()] || 'application/octet-stream';
function b64(s) {
  const b = atob(s),
    n = b.length,
    a = new Uint8Array(n);
  for (let i = 0; i < n; i++) a[i] = b.charCodeAt(i);
  return a;
}
async function get(n, onBytes) {
  const f = window.__F?.[n];
  const r = await fetch('assets/' + (f ? `${f.file}?v=${f.v}` : n));
  if (!r.ok) throw new Error(n + ' ' + r.status);
  if (!onBytes || !r.body) return r.arrayBuffer();
  const rd = r.body.getReader(),
    parts = [];
  let len = 0;
  for (;;) {
    const { done, value } = await rd.read();
    if (done) break;
    parts.push(value);
    len += value.length;
    onBytes(value.length);
  }
  const a = new Uint8Array(len);
  let o = 0;
  for (const p of parts) {
    a.set(p, o);
    o += p.length;
  }
  return a.buffer;
}
// website only: download everything first, a dropped connection is tried again twice
export async function preload(cb) {
  const F = window.__F;
  if (!F) return;
  const names = Object.keys(F).filter((n) => !other(n) && !LATER.test(n)),
    all = names.reduce((s, n) => s + F[n].size, 0);
  let have = 0;
  const q = names.sort((a, b) => F[b].size - F[a].size);
  const work = async () => {
    for (let n; (n = q.shift()); )
      for (let t = 0; ; t++) {
        let mine = 0;
        try {
          got.set(
            n,
            await get(n, (b) => {
              mine += b;
              have += b;
              cb(Math.min(1, have / all));
            }),
          );
          break;
        } catch (e) {
          have -= mine;
          if (t > 1) throw e;
          await new Promise((r) => setTimeout(r, 800 * (t + 1)));
        }
      }
  };
  await Promise.all([1, 2, 3, 4, 5, 6].map(work));
  return true;
}
export async function buf(name) {
  if (inl()) return b64(inl()[name]).buffer; // the single-file page only has the large ones
  const n = pick(name);
  if (got.has(n)) {
    const b = got.get(n);
    got.delete(n);
    return b;
  }
  return get(n);
}
export async function json(n) {
  return JSON.parse(new TextDecoder().decode(await buf(n)));
}
export async function bitmap(n) {
  const b = new Blob([await buf(n)], { type: mime(n) });
  return createImageBitmap(b, { imageOrientation: 'none', premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
}
