# İstanbul 1786
Kauffer–Lechevalier'nin 1786 haritasından kurulan 3B şehir. Yayın klasörü: `../istanbul1786/` (derleme yok; düz ES modülleri).
Eski sayfa (`../istanbul_1786_3d.html`) ayrı durur; bitmiş anıt modelleri oradan aktarıldı.

## Koordinat
v2 haritasıyla aynı: x doğu, z güney (m), köken 28.979 D, 41.0235 K. Alan x −6300…8900, z −8400…5800; arazi ızgarası 25 m.

## Araçlar (`tools/`, çalışma sırası)
Betikler tek bir çalışma klasöründe çalışır (`dom.py` içindeki `S` yolu); `raw/` içindeki dosyalar oraya, `net0/kbox/bbox/sea/suri/mon_old` ise `gen/` altına konur.
1. `gcp.py`, `warp.py`: 29 sabit nokta ve bükme. `kw.png` (2 m/piksel) üretir. Sabit noktalarda hata ortancası 18 m; bir nokta dışarıda bırakılıp sınanınca ortanca 56 m.
2. `lines.py`, `snap.py`: elle izlenen kıyı ve sur hatları, haritadaki mürekkebe yapıştırılır → `traced.json`.
3. `streets.py`, `graph.py`, `net.py`: çift çizgili sokakların okunması (ortası beyaz, iki yanı çizgi ölçütü) → `net0.pkl`.
4. `bos.py`, `blobs.py`: Boğaz paftası (1819, Kauffer ölçümleri) ve tek tek çizili yapılar → `kbox.pkl`, `bbox.pkl`.
5. `sea.py`, `terr.py`: 1786 kıyısı ve arazi (Copernicus DEM; çekirdekte eski sayfanın düzeltilmiş arazisi).
6. `montab.py`: 1786'da ayakta olan yapıların tablosu; `zones.py`: elle çizilen yollar, mezarlık, bostan, tarla, sur dışı mahalleler.
7. `city.py`: yapı adaları, tahmini ara sokaklar, evler → `gen/city.pkl`, `gen/occ.npy`.
8. `bake.py` (anıt karoları, ev kayıtları, surlar, ağaçlar), `tex.py` (zemin), `places.py` (yer adları, bilgi metinleri).
`mkdump.py`, `dump.py`, `mon.py`: eski sayfadaki modelleri dışa aktarıp sadeleştirir → `mon_old.npz`.

9. `v2load.py`, `mosk.py` (`bake.py`'den önce): 13 büyük caminin modeli `../istanbul3d-v2/data/lm` karolarından ayıklanır → `gen/v2mos.npz`; `bake.py` eski sayfadaki karşılıklarını çıkarıp bunları koyar. Listeyi değiştirmek için `mosk.py` içindeki `CORE` / `SEC`.

10. Ayrıntılı yapılar (`bake.py`'den önce, bu sırayla): `ek.py` (eski sayfanın penceresiz medrese ve hanları → `yapi/ek.json`; girdisi, ek yapılar çıkarılmadan üretilmiş `gen/mon_kalan_eksiz.npz`), `kapilar.py` (sur kapıları, kara suru ve Yedikule çevresinin düzeltilmesi → `yapi/kapi.json`, `gen/surfix.json`), `yapi/run.py` (ana haritanın `istanbul3d-v2/src` kurucularını tarayıcıda 1786 arazisi üstünde çalıştırıp geometriyi alır; `yapi/yedikule.js`, `yapi/kapi.js` ve `yapi/hisar.js` buraya özgü; ana haritanın Rumeli Hisarı modeli bugünkü yalıları ve Perili Köşkü de içerdiği için kısaltıldı), `yap.py` (1786'da olanları seçer → `gen/yapi_sel.pkl`).
   `bake.py` bunları koyar, eski karşılıklarını çıkarır; `pencere.py` eski sayfadan kalan kör duvarlara pencere açar; suya ve yapı üstüne düşen evler atılır.

## Kaynak sınıfı
Her ev ve anıtta 0 belgeli / 1 kısmen / 2 tahmini. Köşe renginin alfa kanalında taşınır; "Kaynak" düğmesi buna göre boyar.

## Önbellek
Kod ya da veri değişince `?v=` (index.html, main.js'teki import'lar ve `DV`) artırılır.

## Açık kalanlar
- İskeleler ayrı modellenmedi.
- 1786'da olmayan ya da başka biçimde olan küçük camiler ayıklanmadı (hepsi "tahmini" sınıfında).
- Anadolu Hisarı, sahil sarayları ve elçilikler yalın kütle.
- Kapıların yeri Kauffer'deki açıklığa göre (sapma en çok 50 m); biçimleri tek tip.
- Yapı tarihleri Büyük İstanbul Tarihi ve TDV ile karşılaştırıldı; İhsaniye, Osmanağa, Davut Paşa, Rum Mehmet Paşa, Bebek ve Karadavut için kaynakta yıl bulunamadı.
