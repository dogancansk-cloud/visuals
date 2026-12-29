# Yılbaşı ağacım (dogancansk.com/agac)

Kişi 10 soruyu yanıtlayıp ağacını kurar, linkini gönderir; arkadaşları cevapları tahmin eder ve ağaca süs asar. 5. süste ağacın ışıkları yanar. Türkçe ve İngilizce.

- `web/`: arayüz. `src/uygulama.js` ekranlar, `src/sahne.js` ve `src/gl.js` hareketli sahne (WebGL2), `src/alan.js` süs dizilişleri, `src/metin.js` bütün yazılar ve 27 soruluk havuz, `src/api.js` sunucuyla konuşma, `src/ses.js` ses efektleri, `src/muzik.js` müzik (Boğaz Taksi'nin yılbaşı modu şarkısının aynısı; dosya yok, kodla üretilir; ilk dokunuşta başlar, hoparlör düğmesi ikisini birden kapatır). `sh yap.sh` canlı sürümü `public/` içine, `sh yap.sh onizleme` sunucusuz denemeyi `onizleme/` içine derler (önce `npm i`).
- `worker/`: sunucu. Cloudflare Worker `yilbasi-agaci`, D1 veritabanı `yilbasi-agaci` (`schema.sql`). Sayfa ve kayıtlar aynı Worker'dan çıkar; ana sitenin (Cloudflare Pages) ayarına dokunmaz.
- `art/`: çizimler. Blender (`pip install bpy`) ile üretilir; `out/` hazır çizimler, `pack.py` bunları `web/public/g/` ve `web/src/meta.json` yapar. Süs eklemek: `orn.py` içine çiz, `sira.txt` ve `web/src/metin.js` (ad ve tür) listelerine ekle, `python3 pack.py out`, sonra derle ve yayınla.

**Yayın:** `sh yayin.sh` (derler, `worker/dist` klasörünü hazırlar; derlemeden yalnız kopyalamak için `sh hazirla.sh`), sonra `cd worker && npm ci && npx wrangler deploy` (Mac'te wrangler oturumu açık). Siteye yapılan normal commit bu sayfayı değiştirmez.

**Kayıt:** ad, 10 cevap, süs, puan ve not saklanır; tahmin edenlerin 10 cevabı da (`sus.cevap`). Adları ve puanları linki açan herkes görür; notları ve cevapları yalnız ağacın sahibi. Bir ağaca en çok 500 süs asılır, sahnede 150'ye kadarı çizilir. Sahibin anahtarı veritabanında özet olarak durur; "Özel linkini kopyala" ile başka cihazdan yönetilir. Puan sunucuda hesaplanır, imzalı ve tek kullanımlıktır.

Yazı tipleri DynaPuff, Albert Sans, Caveat (SIL OFL 1.1, `web/public/f/OFL.txt`); 2027 süsündeki rakamlar Caprasimo. Çizimler ve kod bu proje için yapıldı.
