// Keşif: görev yok, ama yapılacak bir şey var. Anıtlara yaklaşınca "keşfedildi" olur ve kısa bir bilgi kartı çıkar;
// gezilen sokakların yüzdesi ve toplam yol sayılır. Hepsi tarayıcıda saklanır (aynı cihazda kaldığın yerden devam).
import type { Roads } from '../world/roads';

/** keşif noktası (önemli yapı): yeri, yarıçapı, kısa bilgi */
export interface LM { id: string; name: string; x: number; z: number; r?: number; fact?: string }

// kısa, bilinen bilgiler (anıt kimliği -> metin)
const FACTS: Record<string, string> = {
  ayasofya: '537’de İmparator I. Justinianus döneminde tamamlandı.',
  sultanahmet: '1609–1617 arasında yapıldı; altı minarelidir. Mimarı Sedefkâr Mehmed Ağa.',
  yenicami: 'Yapımına 1597’de başlandı, 1665’te tamamlandı.',
  galata: '1348’de Cenevizliler tarafından yapıldı.',
  rustempasa: 'Mimar Sinan’ın eseri (1560’lar); İznik çinileriyle ünlüdür.',
  nusretiye: 'II. Mahmud yaptırdı, 1826’da tamamlandı. Mimarı Krikor Balyan.',
  ayatriada: 'Taksim’deki Rum Ortodoks kilisesi; 1880’de ibadete açıldı.',
  stantoine: 'İstiklal Caddesi’ndeki Katolik kilisesi; 1912’de tamamlandı. Mimarı Giulio Mongeri.',
  topkapi: 'Fatih Sultan Mehmed 1460’larda yaptırdı; yaklaşık 400 yıl Osmanlı sarayı oldu.',
  dikilitas: 'MÖ 15. yüzyılda Mısır’da III. Thutmose için yapıldı; 390’da I. Theodosius buraya diktirdi.',
  ormedikilitas: 'Yapım tarihi kesin bilinmiyor; 10. yüzyılda VII. Konstantinos onarttı.',
  yilanlisutun: 'MÖ 479’daki Plataia zaferi anısına Delfi’de dikildi; 4. yüzyılda buraya getirildi.',
  almancesmesi: 'Alman İmparatoru II. Wilhelm’in hediyesi; 1901’de açıldı.',
};
const RADIUS: Record<string, number> = { topkapi: 170, ayasofya: 110, sultanahmet: 110, yenicami: 90, stantoine: 70 };

interface UI { chip: HTMLElement; card: HTMLElement; cardTitle: HTMLElement; cardText: HTMLElement; chime: () => void }
export interface Marker { x: number; z: number; found: boolean; name: string }

export class Explore {
  private found = new Set<string>(); private ways = new Set<number>(); km = 0;
  private total = 0; private done = 0; private saveT = 0; private cardT = 0; private lastX = NaN; private lastZ = NaN; private chipT = 0;
  /** yolun kalıcı anahtarı: ortasındaki noktanın 2 m'lik ızgaradaki yeri (yol listesi yeniden kurulsa da aynı yol aynı anahtarı alır) */
  private keys: string[] = [];
  /** keşif yarıçapı: en yakın caddeden (yoksa en yakın yoldan) geçerken bulunabilecek kadar geniş */
  private rad = new Map<string, number>();
  constructor(private R: Roads, private lms: LM[], private ui: UI) {
    for (const w of R.ways) if (w.code !== 8) this.total += w.len;
    for (const l of lms) { const n = R.nearest(l.x, l.z, 160, (w) => w.code < 7 || w.code === 9) || R.nearest(l.x, l.z, 300); this.rad.set(l.id, Math.max(RADIUS[l.id] ?? l.r ?? 55, n ? n.d + 9 : 0)); }
    const byKey = new Map<string, number>();
    R.ways.forEach((w, i) => { const [x, z] = w.mid;
      const key = `${Math.round(x / 2)},${Math.round(z / 2)}`; this.keys.push(key); if (!byKey.has(key)) byKey.set(key, i); });
    try {
      const oku = (k: string) => JSON.parse(localStorage.getItem(k) || 'null') as { v?: number; lm?: string[]; wk?: string[]; km?: number } | null;
      let s = oku('drv2_explore'); const d = oku('drva_explore'); // drva: 24 Aralık 2026'daki kısa görüntü denemesinin kaydı, bir kez buraya eklenir
      if (d) s = s ? { v: 3, lm: [...(s.lm || []), ...(d.lm || [])], wk: [...(s.v === 3 ? s.wk || [] : []), ...(d.wk || [])], km: (s.km || 0) + (d.km || 0) } : d;
      if (s) {
        for (const id of s.lm || []) if (lms.some((l) => l.id === id)) this.found.add(id);
        // v3: yollar anahtarla. Daha eski kayıtlar (yol sıra numarası) yol ağı Aralık 2026'da OpenStreetMap'ten yeniden kurulduğu için
        // çevrilemez: bulunan anıtlar ve km kalır, gezilen sokaklar sıfırdan başlar.
        const ids: number[] = s.v === 3 ? (s.wk || []).map((k) => byKey.get(k)).filter((i): i is number => i !== undefined) : [];
        for (const i of ids) if (R.ways[i] && !this.ways.has(i)) { this.ways.add(i); if (R.ways[i].code !== 8) this.done += R.ways[i].len; }
        this.km = s.km || 0;
        if (s.v !== 3 || d) this.save();
        if (d) localStorage.removeItem('drva_explore');
      }
    } catch { /* kayıt yoksa sıfırdan */ }
    this.chip();
    document.addEventListener('visibilitychange', () => { if (document.hidden) this.save(); }); addEventListener('pagehide', () => this.save()); // sekme kapanırken son saniyeler de saklanır
  }
  get markers(): Marker[] { return this.lms.map((l) => ({ x: l.x, z: l.z, found: this.found.has(l.id), name: l.name })); }
  get percent() { return this.total ? (this.done / this.total) * 100 : 0; }
  private chip() { this.ui.chip.textContent = `🧭 ${this.found.size}/${this.lms.length} · %${this.percent.toFixed(1).replace('.', ',')} sokak · ${this.km.toFixed(1).replace('.', ',')} km`; }
  private save() { try { localStorage.setItem('drv2_explore', JSON.stringify({ v: 3, lm: [...this.found], wk: [...this.ways].map((i) => this.keys[i]), km: Math.round(this.km * 100) / 100 })); } catch { /* dolu ya da kapalı */ } }
  /** riding: araba vapurda (denizde gidilen yol sayılmaz) */
  update(dt: number, car: { x: number; z: number; y: number; speed: number }, riding = false) {
    // yol sayacı
    if (!riding && !Number.isNaN(this.lastX)) { const d = Math.hypot(car.x - this.lastX, car.z - this.lastZ); if (d < 20) this.km += d / 1000; }
    this.lastX = car.x; this.lastZ = car.z;
    // gezilen sokak: üstünde olduğumuz yol
    const n = this.R.nearest(car.x, car.z, 7, (w) => w.code !== 8, car.y);
    if (n && !this.ways.has(n.w.i)) { this.ways.add(n.w.i); this.done += n.w.len; }
    // anıt keşfi
    for (const l of this.lms) {
      if (this.found.has(l.id)) continue;
      if (Math.hypot(l.x - car.x, l.z - car.z) < this.rad.get(l.id)!) {
        this.found.add(l.id); this.save(); this.chip();
        this.ui.cardTitle.textContent = `Keşfedildi: ${l.name}  (${this.found.size}/${this.lms.length})`;
        this.ui.cardText.textContent = l.fact || FACTS[l.id] || ''; this.ui.card.classList.add('on'); this.cardT = 9; this.ui.chime();
      }
    }
    if (this.cardT > 0) { this.cardT -= dt; if (this.cardT <= 0) this.ui.card.classList.remove('on'); }
    this.chipT += dt; if (this.chipT > 1) { this.chipT = 0; this.chip(); }
    this.saveT += dt; if (this.saveT > 15) { this.saveT = 0; this.save(); }
  }
}
