// Araç modellerini arka planda (ayrı iş parçacığında) kurar: oyun akarken takılma olmaz.
import { fleetModels, modelById, packArrays, type Packed } from './fleet';
import { loadFigures } from './figures';
import { LITE } from './carmodel';
import type { Lod } from './carkit';

const W = self as unknown as { onmessage: ((e: MessageEvent) => void) | null; postMessage: (m: unknown, t?: Transferable[]) => void };
let ready: Promise<void> = Promise.resolve();
W.onmessage = (e) => {
  const d = e.data as { url?: string; lite?: boolean; id: string; l: Lod };
  if (d.url) { LITE.on = !!d.lite; ready = loadFigures(d.url).then(() => { fleetModels(); }); return; }
  void ready.then(() => { const g = modelById(d.id).make(d.l), a = packArrays(g.body), b = g.glass ? packArrays(g.glass) : null, t = (p: Packed | null) => (p ? [p.pos.buffer, p.nor.buffer, p.col.buffer, p.mat.buffer] : []); W.postMessage({ id: d.id, l: d.l, body: a, glass: b }, [...t(a), ...t(b)] as Transferable[]); }).catch((x) => W.postMessage({ id: d.id, l: d.l, error: String(x) }));
};
