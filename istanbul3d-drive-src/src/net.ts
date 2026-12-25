// Dosya indirme. Telefonda bağlantı bir an kopunca oyun eksik kalmasın diye yeniden denenir.
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
/** f'yi dener; hata alırsa artan aralıkla n kez daha. Dosya hiç yoksa (404) hemen vazgeçer */
export async function retry<T>(f: () => Promise<T>, n = 2, ms = 900): Promise<T> {
  for (let i = 0; ; i++) { try { return await f(); } catch (e) { if (i >= n || (e as { gone?: boolean }).gone) throw e; await wait(ms * (i + 1)); } }
}
/** harita verisinin sürümü: veri değişince artırılır; tarayıcıda kalmış eski dosya yenisiyle karışmasın (bina parçalarının yeri meta.json'da) */
const VERI = '20261225b';
async function get(url: string) { const r = await fetch(url.includes('/data/') && !url.includes('/people/') ? `${url}?v=${VERI}` : url); if (!r.ok) throw Object.assign(new Error(`${url.split('/').pop()}: ${r.status}`), { gone: r.status < 500 }); return r; }
export const getJson = <T>(url: string): Promise<T> => retry(async () => (await get(url)).json() as Promise<T>);
export const getBin = (url: string): Promise<ArrayBuffer> => retry(async () => (await get(url)).arrayBuffer());
