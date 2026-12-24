// Arka plandaki model kurucusunu başlatır (fleetworker.ts). Tarayıcı desteklemiyorsa null döner; modeller o zaman oyunun içinde kurulur.
import type { Remote } from './fleet';
import { LITE } from './carmodel';

export function fleetRemote(figures: string): Remote | null {
  try {
    const w = new Worker(new URL('./fleetworker.ts', import.meta.url), { type: 'module' }), r: Remote = { ask: (id, l) => w.postMessage({ id, l }), done: null, fail: null };
    w.onmessage = (e) => (e.data.error ? r.fail?.(e.data.error) : r.done?.(e.data)); w.onerror = (e) => r.fail?.(e.message || 'worker');
    w.postMessage({ url: new URL(figures, location.href).href, lite: LITE.on }); return r;
  } catch { return null; }
}
