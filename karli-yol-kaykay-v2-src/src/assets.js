// Three ways to get the files: inlined as base64 (window.__A, the single-file page), listed with sizes and version tags (window.__F, the website), or plain ./assets while developing.
import { M } from './maps.js';
const inl = () => window.__A,
  other = (n) => n.includes('/') && !n.startsWith(M.dir), // a file of the map that is not played

  got = new Map();
const mime = (n) => ({ jpg: 'image/jpeg', webp: 'image/webp' })[n.split('.').pop()] || 'application/octet-stream';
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
  const names = Object.keys(F).filter((n) => !other(n)),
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
export async function buf(n) {
  if (inl()) return b64(inl()[n]).buffer;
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
