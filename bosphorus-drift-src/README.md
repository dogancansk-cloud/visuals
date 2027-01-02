# Bosphorus Drift — kaynak

İstanbul'da geçen kart yarışı; dört pist: Galata Kulesi, Kapalıçarşı, Boğaz, Sultanahmet. 25.12.2026'dan beri elle boyanmış görünüm (çizgisiz, boyalı doku, köşelere pişirilmiş gölge).

- `npm install` · `npm run dev` (geliştirme) · `npm run build` → çıktı `../bosphorus-drift/` (`data`, `models`, simgeler ve `og.jpg` orada durur, derleme onlara dokunmaz)
- Test parametreleri: `?pist=kc|bg|sa` · `?skip` (menüyü atla) · `?auto` (oyuncu kendi sürer) · `?at=METRE` (başlangıç noktası) · `?tod=0|1|2` (gündüz, gün batımı, gece) · `?rain` · `?noq` (kare hızı ayarı kapalı) · `?net=local` (sekmeler arası online) · `?sel=1` (karakter seçimi)

## Oyun kuralları (görüntü değişince dokunulmaz)
`kart.ts` fizik, drift ve turbo · `ai.ts` rakipler · `trackpath.ts`, `kc/kcpath.ts`, `bg/bgpath.ts`, `sa/sapath.ts` pist çizgileri · `items.ts` kutu, simit, eşya · `input.ts` · `net.ts`, `online.ts` · `shop.ts`

## Online veritabanı kuralı
`kural-bd.json`, ortak Firebase projesinin Realtime Database kurallarındaki `bd` bölümünün aynısıdır (2 Ocak 2027'de yayınlandı). Dosyayı değiştirmek yetmez: Firebase konsolu → Realtime Database → Rules'ta yalnız `bd` bölümü yenilenir, `ky` (Karlı Yol) bölümüne dokunulmaz. `online.ts` yeni bir alan ya da yol yazmaya başlarsa kural önce genişletilmeli, yoksa yazma reddedilir; mağazadaki eski sürümler de aynı kuralı kullanır.

## Görüntü
- `look.ts` boyalı malzeme (üç eksenli doku), köşe gölgesi, pahlı kutu, doku listesi · `post2.ts` son renk katmanı · `cells.ts` uzaklığa ve bakışa göre ayıklama, uzak sade örgüler
- `track.ts` yol, bordür, duvar, kapı (pist başına `SKINS`) · `models.ts` kedi, martı, simitçi, vapur · `characters.ts` karakter ve kartlar · `icons.ts` simgeler (hazır basılmışları `assets/icons`)
- `world/kit.ts` ortak parça takımı: gök, deniz, arazi, ağaç, ev, parça birleştirici (`Batch`) · `world/arch.ts` kubbe, minare, cami, saray, kule, bayrak · `world/buildings.worker.ts` ev cepheleri (arka planda)
- Pist dünyaları: `world/world.ts` ve `street.ts` (Galata), `kc/bazaar.ts`, `bg/bosphorus.ts`, `sa/sultanahmet.ts` + `sa/meydan.ts`
- `theme.css` ahşap menüler, `style.css` temel düzen

## Dokular
`tools/paint` altındaki Python betikleri çizer, çıktı `assets/tex`. `icons.py` eşya simgelerini, `kapak.py` kart görselini, paylaşım görselini ve uygulama simgesini oyunun içinden çeker. Yazı tipleri: Titan One (İ eklenip "BD Display" adı verildi) ve Nunito, ikisi de OFL.
