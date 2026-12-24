// Hata notları: oyun içinde "Not al" (📝, kısayol N). Her not o anın ekran görüntüsünü, konumu, bakış yönünü,
// oyun saatini, havayı ve gerçek tarihi saklar. Notlar bu cihazda (IndexedDB) birikir; "Paylaş" hepsini tek bir
// .html dosyasında toplar (resimler gömülü). Doğancan bu dosyayı sohbete ekler; dosyanın içindeki JSON'u okuyup
// her noktaya ?at=x,z,yaw ile gidilir.
export interface NoteInfo { x: number; /** köprüdeyken doğru kata konsun diye */ y?: number; z: number; yaw: number; hour: number; hourText: string; weather: string; quality: string; street: string; speed: number; spawn: string }
export interface Note extends NoteInfo { id: number; text: string; when: string; img: string; screen: string; device: string }

const DB = 'drv2_notes', ST = 'notes';
let conn: Promise<IDBDatabase> | null = null; // tek bağlantı: her işlemde yenisi açılmaz
function db(): Promise<IDBDatabase> {
  return (conn ??= new Promise<IDBDatabase>((res, rej) => { const r = indexedDB.open(DB, 1); r.onupgradeneeded = () => r.result.createObjectStore(ST, { keyPath: 'id' }); r.onsuccess = () => { r.result.onclose = () => (conn = null); res(r.result); }; r.onerror = () => rej(r.error); }).catch((e) => { conn = null; throw e; }));
}
async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await db(); return new Promise((res, rej) => { const t = d.transaction(ST, mode), q = fn(t.objectStore(ST)); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
}
/** 24 Aralık 2026'daki kısa görüntü denemesinde alınan notlar (ayrı veritabanı) bir kez buraya taşınır */
async function eskiNotlar() {
  try {
    if (!(await indexedDB.databases?.())?.some((d) => d.name === 'drva_notes')) return;
    const e = await new Promise<IDBDatabase>((res, rej) => { const r = indexedDB.open('drva_notes'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
    const L = e.objectStoreNames.contains(ST) ? await new Promise<Note[]>((res, rej) => { const q = e.transaction(ST).objectStore(ST).getAll(); q.onsuccess = () => res(q.result as Note[]); q.onerror = () => rej(q.error); }) : [];
    for (const n of L) await tx('readwrite', (s) => s.put(n)); e.close(); indexedDB.deleteDatabase('drva_notes');
  } catch { /* eski not yok ya da okunamadı */ }
}
const all = () => tx<Note[]>('readonly', (s) => s.getAll() as IDBRequest<Note[]>).catch(() => [] as Note[]);
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const pad = (n: number) => String(n).padStart(2, '0');
const stamp = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;

export class Notes {
  private el: HTMLDivElement; private btn: HTMLButtonElement; private count = 0; private pending: { img: string; info: NoteInfo; screen: string } | null = null;
  open = false;
  /** pencere açıldı / kapandı: oyun durur, sesler susar */
  onOpen: ((open: boolean) => void) | null = null;
  private show(on: boolean) { this.el.hidden = !on; if (this.open === on) return; this.open = on; this.onOpen?.(on); }
  constructor(private grab: () => string, private info: () => NoteInfo, private toast: (s: string, ms?: number) => void) {
    const top = document.getElementById('top')!;
    this.btn = document.createElement('button'); this.btn.id = 'b-note'; this.btn.type = 'button'; this.btn.title = 'Not al: o anın ekran görüntüsü + konum (N). Basılı tut: notlar'; this.btn.innerHTML = '📝<span id="note-n"></span>';
    top.insertBefore(this.btn, top.firstChild!.nextSibling);
    let hold = 0; // basılı tutunca not listesi açılır
    this.btn.addEventListener('pointerdown', () => { hold = window.setTimeout(() => { hold = -1; this.showList(); }, 550); });
    this.btn.addEventListener('pointerup', () => { if (hold > 0) { clearTimeout(hold); this.take(); } hold = 0; });
    this.btn.addEventListener('pointerleave', () => { if (hold > 0) clearTimeout(hold); hold = 0; });
    this.btn.addEventListener('contextmenu', (e) => { e.preventDefault(); });
    this.el = document.createElement('div'); this.el.id = 'notes'; this.el.hidden = true; document.body.appendChild(this.el);
    for (const ev of ['keydown', 'keyup', 'pointerdown', 'touchstart'] as const) this.el.addEventListener(ev, (e) => e.stopPropagation());
    void eskiNotlar().then(() => this.refresh());
  }
  private async refresh() { this.count = (await all()).length; const n = document.getElementById('note-n')!; n.textContent = this.count ? String(this.count) : ''; }

  /** ekranı yakala ve not penceresini aç */
  take() {
    if (this.open) return;
    let img = ''; try { img = this.grab(); } catch { /* yakalanamadı */ }
    this.pending = { img, info: this.info(), screen: `${innerWidth}×${innerHeight}` };
    const i = this.pending.info; this.show(true);
    this.el.innerHTML = `<div class="nbox"><div class="nhead">Not <small>${esc(i.street || '')} · ${i.hourText}</small></div>
      ${img ? `<img class="nshot" src="${img}" alt="">` : '<div class="nshot none">Ekran görüntüsü alınamadı</div>'}
      <textarea id="ntext" rows="3" placeholder="Ne yanlış? (örn. bina yolun ortasında, tabela ters, araba takıldı)"></textarea>
      <div class="nrow"><button id="nsave" class="pri">Kaydet</button><button id="ncancel">Vazgeç</button><button id="nlist">Notlar (${this.count})</button></div></div>`;
    const ta = this.el.querySelector<HTMLTextAreaElement>('#ntext')!; setTimeout(() => ta.focus(), 50);
    this.el.querySelector<HTMLButtonElement>('#nsave')!.onclick = () => void this.save(ta.value);
    this.el.querySelector<HTMLButtonElement>('#ncancel')!.onclick = () => this.close();
    this.el.querySelector<HTMLButtonElement>('#nlist')!.onclick = () => void this.showList();
    ta.onkeydown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void this.save(ta.value); } if (e.key === 'Escape') this.close(); };
  }
  private async save(text: string) {
    if (!this.pending) return; const p = this.pending;
    const n: Note = { id: Date.now(), text: text.trim() || '(yazı yok)', when: stamp(), img: p.img, screen: p.screen, device: navigator.userAgent.replace(/\s*\(.*?\)\s*/g, ' ').slice(0, 80), ...p.info };
    try { await tx('readwrite', (s) => s.put(n)); } catch { this.toast('Not kaydedilemedi'); return; }
    this.close(); await this.refresh(); this.toast(`Not kaydedildi (${this.count})`, 1100);
  }
  close() { this.show(false); this.el.innerHTML = ''; this.pending = null; }

  async showList() {
    const list = (await all()).sort((a, b) => a.id - b.id); this.show(true);
    this.el.innerHTML = `<div class="nbox wide"><div class="nhead">Notlar <small>${list.length} not · bu cihazda saklı</small></div>
      <div class="nlist">${list.length ? list.map((n, i) => `<div class="nitem"><b>${i + 1}</b>${n.img ? `<img src="${n.img}" alt="">` : ''}<div><div>${esc(n.text)}</div><small>${esc(n.street || '—')} · saat ${n.hourText} · ${n.when}</small></div><button data-del="${n.id}" title="Sil">✕</button></div>`).join('') : '<p class="nempty">Henüz not yok. Oynarken 📝 düğmesine bas.</p>'}</div>
      <div class="nrow"><button id="nshare" class="pri" ${list.length ? '' : 'disabled'}>Paylaş / indir</button><button id="nclear" ${list.length ? '' : 'disabled'}>Hepsini sil</button><button id="nclose">Kapat</button></div>
      <p class="nhint">“Paylaş / indir” bütün notları resimleriyle tek bir dosyada toplar. O dosyayı sohbete ekle.</p></div>`;
    this.el.querySelectorAll<HTMLButtonElement>('[data-del]').forEach((b) => (b.onclick = async () => { await tx('readwrite', (s) => s.delete(Number(b.dataset.del))); await this.refresh(); void this.showList(); }));
    this.el.querySelector<HTMLButtonElement>('#nclose')!.onclick = () => this.close();
    this.el.querySelector<HTMLButtonElement>('#nshare')!.onclick = () => void this.share(list);
    this.el.querySelector<HTMLButtonElement>('#nclear')!.onclick = async () => {
      const b = this.el.querySelector<HTMLButtonElement>('#nclear')!; if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = 'Emin misin? Tekrar bas'; return; }
      await tx('readwrite', (s) => s.clear()); await this.refresh(); void this.showList();
    };
  }
  /** tek .html dosyası: başta okunur liste, sonda makinenin okuyacağı JSON */
  private async share(list: Note[]) {
    const base = location.origin + location.pathname, d = new Date(), name = `surus-notlari-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}.html`;
    const items = list.map((n, i) => { const link = `${base}?at=${n.x.toFixed(1)},${n.z.toFixed(1)},${n.yaw.toFixed(2)}${n.y === undefined ? '' : ',' + n.y.toFixed(1)}&hour=${n.hour.toFixed(1)}&weather=${n.weather}`;
      return `<section><h2>${i + 1}. ${esc(n.text)}</h2>${n.img ? `<img src="${n.img}" alt="">` : ''}<p>${esc(n.street || '—')} · oyun saati ${n.hourText} · hava ${esc(n.weather)} · kalite ${esc(n.quality)} · ${Math.round(n.speed * 3.6)} km/sa<br>konum x ${n.x.toFixed(1)}, z ${n.z.toFixed(1)}, yön ${n.yaw.toFixed(2)} · ${n.when} · ekran ${n.screen}<br><a href="${esc(link)}">Bu noktaya git</a></p></section>`; }).join('\n');
    const data = JSON.stringify(list.map(({ img, ...r }) => ({ ...r, hasImg: !!img })));
    const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sürüş notları · ${stamp(d)}</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:900px;padding:16px;background:#f4f2ee;color:#1d1d1f}section{background:#fff;border-radius:10px;padding:12px;margin:0 0 14px;box-shadow:0 1px 3px #0002}h2{font-size:17px;margin:0 0 8px}img{width:100%;border-radius:6px;display:block}p{margin:8px 0 0;color:#555;font-size:13px}</style></head>
<body><h1>İstanbul 3D Sürüş · ${list.length} not · ${stamp(d)}</h1>\n${items}\n<script type="application/json" id="notes-data">${data.replace(/</g, '\\u003c')}</script></body></html>`;
    const file = new File([html], name, { type: 'text/html' });
    try { if (navigator.canShare?.({ files: [file] })) { await navigator.share({ files: [file], title: 'Sürüş notları' }); this.afterShare(); return; } } catch (e) { if ((e as Error).name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    this.afterShare();
  }
  private afterShare() { const h = this.el.querySelector('.nhint'); if (h) h.textContent = 'Dosya hazır. Sohbete ekledikten sonra notları “Hepsini sil” ile temizleyebilirsin.'; }
}
