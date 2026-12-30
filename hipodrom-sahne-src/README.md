# Tarih boyunca Hipodrom — kaynak

Adres: `https://dogancansk.com/visuals/hipodrom-zaman/` (sayfa `../hipodrom-zaman/index.html`). Kod ve veri: `../hipodrom-sahne/src` ve `data`. `src/` altındaki JS dosyaları elle yazılır (derleme yok); `data/` dosyaları buradaki araçlarla üretilir. Bir dosya değişince bütün `?v=` işaretleri birlikte artırılır (şimdi `?v=2`).

> **Adres ile klasör çaprazdır (30.12.2026).** Doğancan: *"Linkler aynı kalsın ama projeler yer değiştirsin."* İki Hipodrom sayfasının adresleri yer değiştirdi, klasörler yerinde kaldı: yalnız iki `index.html` öteki projenin klasörüne bakar.
>
> | Adres | Açılan proje | Kod ve veri | Notlar |
> |---|---|---|---|
> | `/visuals/hipodrom-sahne/` | Hipodrom yıl yıl | `hipodrom-zaman/src`, `data` | `hipodrom-zaman-src/` |
> | `/visuals/hipodrom-zaman/` | Tarih boyunca Hipodrom (21 sahne) | `hipodrom-sahne/src`, `data` | `hipodrom-sahne-src/` |
>
> Sayaç adları (`/visuals/<klasör>/`, `kart-<klasör>`, `hakkinda-<klasör>`) ve `og/k`, `og/kart` görselleri projeyle kalır. `seo-src/seo.py: SAYAC` bunu bilir. Veri yolu koda bağlıdır (`VERI`), sayfanın adresine değil.

"Tarih boyunca İstanbul" haritasındaki bağlantı artık "Hipodrom yıl yıl"ı açar. `?yil=<yıl>&zaman=<yıl>` bu sayfada da çalışmaya devam eder (geri düğmesi o haritaya o yılda döner).

## Ne yapar

Sultanahmet Meydanı'nın 203'ten bugüne 21 durağı. Her durakta o yılın meydanı ve orada yaşanmış bir olay, yüzlerce kişilik canlandırmayla oynar: 203, 330, 390, 500'ler, 532, 706, 1162, 1204, 1453, 1524, 1530, 1582, 1612, 1656, 1660, 1826, 1863, 1901, 1912, 1919, 2026.
"İzle" aynı sahneyi kamera çekimleri ve alt yazıyla gezdirir; serbest dolaşma, yürüyüş, yer kartları, TR / EN, "Hata bildir". Ses kapalı başlar ve tarayıcıda üretilir.

## Eksen

Köken Dikilitaş; **+x kuzeydoğu** (başlangıç kapıları), **+z güneydoğu** (saray / Sultanahmet Camii), **y = 0 Roma yarış alanının zemini**. Bugünkü meydan y = 4,4; deniz y = −29. İstanbul 3D v2 / zaman haritası koordinatından çeviri: `tools/cevre.py: yerel`.

## Dosyalar (`../hipodrom-sahne/src/`)

| Dosya | İşi |
|---|---|
| `main.js` | durak değiştirme, film, yürüyüş, etiketler, arayüz, döngü |
| `donem.js` | her yılın fiziksel hâli: zemin dolgusu, Hipodrom'un kesimi, anıtlar, hava |
| `veri.js` | bütün metinler, yer kartları, kaynaklar (TR + EN) |
| `sahne/s<yıl>.js` | o yılın sahnesi: kişiler, eşya, olay akışı, çekimler |
| `iskelet.js`, `klip.js`, `insan.js`, `kiyafet.js`, `hayvan.js` | figür motoru: kemikli, dokusuz, ekran kartında oynayan insanlar ve hayvanlar; 80 kadar kıyafet, 60 kadar hareket |
| `tribun.js` | oturan seyirciler (`kur`) ve yeri değişmeyen büyük meydan kalabalığı (`kalabalik`): binlerce kişi, işlemciye yük olmadan |
| `yardim.js`, `ortam.js`, `esya.js`, `yaris.js` | sahne kurma yardımcıları: alay, kalabalık, park, tramvay, çadır, vinç, araba yarışı |
| `hipodrom.js`, `anit.js`, `yapilar.js`, `cevre.js`, `zemin.js` | Hipodrom'un kendisi, üç anıt, büyük yapılar, arazi + evler + ağaçlar, boyanan zemin |
| `efekt.js`, `malzeme.js`, `ses.js` | ateş, duman, toz, havai fişek, bayrak, kuş, kan izi; ışık ve hava; ses |

Kamera neredeyse değecek kadar yaklaşınca (≈ 1,3 m) figür çizilmez; yürürken ekranı kapatmasın (`iskelet.js`). Film ve açılış kamerasının önüne ağaç dikilmez (`main.js: filmKam, onuAcik`; elle: sahnede `agacsiz: [[x, z, yarıçap]]`).

Bir sahne dosyası `(ctx) => ({ T, basla, acilis, acilisDik, yuru, adim(t, dt), etiket, film, … })` döndürür. **Her şey sahne zamanı `t`'nin işlevidir**; film aynı zamanda ileri geri atlayabilir. Yalnız toz, sikke ve havai fişek serbest parçacıktır.

## Veri üretimi

```
python3 hipodrom-sahne-src/tools/cevre.py hipodrom-sahne-src/ham/osm.json     # arazi, evler, ağaçlar, bugünkü yollar → data/cevre.*
node hipodrom-sahne-src/tools/pisir.mjs                                  # büyük yapılar → data/y_*.binz, data/yapi.json
```

`cevre.py` "Tarih boyunca İstanbul"un verisini (`istanbul-zaman/data`) keser ve çevirir; `pisir.mjs` onun kalıplarını, İstanbul 3D v2'nin modellerini ve `models/yeni.mjs`'i kullanır. O iki projenin verisi değişirse bu iki komut yeniden çalıştırılır.
`ham/osm.json`: OpenStreetMap'ten meydanın çevresi (ODbL). Divanyolu / T1 çizgisi (`ortak.js: RAY`) oradan alındı.

## Neyin dayanağı var, ne değil

- **Kaynaktan doğrulananlar** `veri.js`'teki metinlerdir; her kartın altında kaynağı yazar. Emin olunmayan nokta kartın sarı kutusunda (`kes`) söylenir.
- **Yeniden kurma:** oturma sıraları, galeri, imparator locası, başlangıç kapıları, orta set, Büyük Saray.
- **Temsilî:** sıradan evler, kişi sayıları, giysi renkleri, alayların sırası, 1204'teki eritme ocağı ve ordugâh, 1826'da fermanın dışarıda okunması (kaynağa göre camide, minberden okundu).
- 390: Theodosius o yıl İtalya'dadır; locadaki taht bilerek boştur. Yılanlı Sütun'un altın kazanı MÖ 354'te sökülmüştür; haritada hiçbir yıl gösterilmez.
- 1919: uçak iddiası kaynakta doğrulanamadı, konmadı.

## Doğancan'ın kararları

- Kan **soluk, mat kırmızı** olsun; koyu olmasın, ama yerde yatan ölüler de kansız durmasın (`efekt.js: kan`).
- 1656 çınarındaki bedenler yalnız uzaktan, beze sarılı karaltı olarak görünür; kamera yaklaşmaz.
- Yazılar tura davet gibi okunmamalı.

## Deneme

`?dene&yil=1919` sahneyi durdurup denetim işlevlerini açar: `kos(t, dt, n)`, `bak(px,py,pz,tx,ty,tz,fov)`, `cekim(k, u)`, `git(i)`. `?tel` telefon ayrıntısını zorlar. `?dil=en`, `?t=…`, `?cam=…` da çalışır.
