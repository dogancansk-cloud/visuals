# Yıldızname 2027

Doğum tarihi ve beş soruyla "2027'de hangi dünya şehrinde yaşamalısın?" sayfası. Adres: dogancansk.com/visuals/yildizname/

- `src/cities.txt` 324 şehir ve cümleleri · `metin.js` bütün yazılar · `core.js` gezegen hesabı ve puan · `kure.js` küre çizimi · `ui.js` akış · `sablon.html` HTML ve stil · `denge.json` şehirlerin çıkma dengesi
- Derleme: `cd yildizname-src && npm install && node yap.mjs`, sonra depo kökünde `python3 seo-src/seo.py` (arama bilgilerini sayfaya yeniden yazar; sığ kopyada çalıştırma, site haritasındaki tarihler bozulur).
- Kapak görselleri: `resim.js` (kart 1280×720 ve paylaşım karesi).
- Yazı tipleri `yildizname/f/` içinde, SIL OFL. Kıyılar Natural Earth (world-atlas).
- **Toplu sayım** (`sayac/`): Cloudflare Worker `yildizname-sayac` + D1 `yildizname`. Gün-ay, doğum yılı, çıkan şehir ve (isteyen dokunursa) burç+cinsiyet için ayrı sayaçlar; kişi satırı, tam tarih, saat, IP ve ülke saklanmaz, istek kaydı kapalı. Yeni bir alan eklenirse sayfanın altındaki gizlilik cümlesi de değişmeli. Şehir adı değişirse önce `node yap.mjs`, sonra sayacı yeniden yayınla: Mac'te `cd sayac && npx wrangler deploy`.
- Sonuçlar dogancansk.com/stats > Yıldızname sekmesinde.
