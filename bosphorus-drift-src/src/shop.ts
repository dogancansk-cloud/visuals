// Garaj ve simit cüzdanı: cihazda saklanır. Görünüm ürünleri yarışı etkilemez.
import { CHARS, PAINTS, HATS, TRAILS, type Look } from './characters';

const K = 'bd.shop';
interface State { simit: number; owned: string[]; looks: Record<string, Look>; noAds: boolean; races: number; giftDay: string }
const def = (): State => ({ simit: 0, owned: [], looks: {}, noAds: false, races: 0, giftDay: '' });
let st: State = (() => { try { return { ...def(), ...JSON.parse(localStorage.getItem(K) || '{}') }; } catch { return def(); } })();
const save = () => { try { localStorage.setItem(K, JSON.stringify(st)); } catch { /* gizli sekme */ } };

export const shop = {
  get simit() { return st.simit; },
  get noAds() { return st.noAds; },
  set noAds(v: boolean) { st.noAds = v; save(); },
  add(n: number) { st.simit = Math.max(0, Math.round(st.simit + n)); save(); },
  /** ürün kimliği: 'char:hamal', 'paint:marti:altin', 'hat:fes', 'trail:lale' (şapka ve iz bütün karakterlerde geçerli) */
  owns(id: string) { if (id.startsWith('char:')) { const c = CHARS.find((x) => 'char:' + x.id === id); return !c?.price || st.owned.includes(id); } return st.owned.includes(id); },
  buy(id: string, price: number) { if (this.owns(id) || st.simit < price) return false; st.simit -= price; st.owned.push(id); save(); return true; },
  look(ch: string): Look { return { ...(st.looks[ch] || {}) }; },
  setLook(ch: string, l: Look) { st.looks[ch] = l; save(); },
  charOpen(i: number) { return this.owns('char:' + CHARS[i].id); },
  /** bitirilen yarış sayısı (ara reklam sıklığı için) */
  raceDone() { st.races++; save(); return st.races; },
  giftReady() { return st.giftDay !== new Date().toDateString(); },
  takeGift(n: number) { st.giftDay = new Date().toDateString(); this.add(n); },
};
export const PRICES = { paint: (id: string) => PAINTS.find((p) => p.id === id)!.price, hat: (id: string) => HATS.find((h) => h.id === id)!.price, trail: (id: string) => TRAILS.find((t) => t.id === id)!.price };
/** yarış sonu ödülü: toplanan simitler + sıra bonusu */
export const PLACE_BONUS = [50, 35, 25, 18, 14, 10, 8, 6];
