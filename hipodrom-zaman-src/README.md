# Hipodrom yıl yıl — kaynak

Adres: `https://dogancansk.com/visuals/hipodrom-sahne/` (sayfa `../hipodrom-sahne/index.html`). Kod ve veri: `../hipodrom-zaman/src` ve `data`. `src/` altındaki JS dosyaları elle yazılır (derleme yok; bir dosya değişince bütün `?v=` işaretleri birlikte artırılır, şimdi `?v=3`); `data/` dosyaları ilk sürümünkinin aynısıdır (`../hipodrom-sahne-src/tools/` üretir); yalnız `cevre.binz` ve `cevre.json` `tools/kiyi_ek.py` ile değişir: 1786 kıyı çizgisi eklenir, taş döşemeli alanlarda (forum, Mese, ilk Ayasofya'nın avlusu) arazi döşemenin altına oturtulur (`tools/doseme.json`), büyük yapıların ve avluların içine düşen evler ile ağaçlar listelenir (`tools/cakisma.json` → `cak`; o yapı ayaktayken çizilmezler).

> **Adres ile klasör çaprazdır (30.12.2026).** Doğancan: *"Linkler aynı kalsın ama projeler yer değiştirsin."* İki Hipodrom sayfasının adresleri yer değiştirdi, klasörler yerinde kaldı: yalnız iki `index.html` öteki projenin klasörüne bakar.
>
> | Adres | Açılan proje | Kod ve veri | Notlar |
> |---|---|---|---|
> | `/visuals/hipodrom-sahne/` | Hipodrom yıl yıl | `hipodrom-zaman/src`, `data` | `hipodrom-zaman-src/` |
> | `/visuals/hipodrom-zaman/` | Tarih boyunca Hipodrom (21 sahne) | `hipodrom-sahne/src`, `data` | `hipodrom-sahne-src/` |
>
> Sayaç adları (`/visuals/<klasör>/`, `kart-<klasör>`, `hakkinda-<klasör>`) ve `og/k`, `og/kart` görselleri projeyle kalır. `seo-src/seo.py: SAYAC` bunu bilir. Veri yolu koda bağlıdır (`VERI`), sayfanın adresine değil.

"Tarih boyunca İstanbul" haritasında Hipodrom'a tıklayınca bu sayfa `?yil=<yıl>&zaman=<yıl>&dil=<dil>` ile o yılda açılır; `zaman` varsa geri düğmesi o haritaya aynı yılda döner (`arayuz.js: geriYaz`).

**İki ayrı sayfa:** "Tarih boyunca Hipodrom" = 21 durak ve kısa filmler (klasörü `hipodrom-sahne/`). Bu sayfa = serbest zaman çubuğu, timelapse (klasörü `hipodrom-zaman/`). Doğancan'ın isteği: *"ikisi ayrı ayrı olsun gerekirse. karışmasın. farklı stiller çünkü."* Birinde yapılan değişiklik ötekine taşınmaz; ortak dosya yoktur (three.js dışında).

## Ne yapar

196'dan bugüne tek akış: Hipodrom göz göz yükselir, yanar, çöker, sökülür, onarılır; çevresindeki Ayasofya (üçü), Büyük Saray, Zeuksippos, İbrahim Paşa Sarayı, Sultanahmet Camii, mahalleler, zeminin yükselişi ve kıyı aynı çubuğa bağlıdır. Kartta "ayakta kalan bölümü" yüzdesi ve 137 gözlük küçük plan; çubuğun altında aynı yüzdenin grafiği. Etikete tıklayınca o yapının "Ömrü".
**Kamera kendi kendine oynamaz**, ▶ sırasında da (İstanbul haritasındaki karar).

## Zaman

Çubuk yıl değil **saniyedir (τ)**: `zaman.js` içindeki `AK` tablosu "[yıl, önceki düğümden bu yana saniye]" verir. Olaysız yüzyıl hızlı, yangın ve yapım yılları yavaş akar. `yilOf(τ)`, `tOf(yıl)`. 1× hız baştan sona 5,5 dakikadır (`main.js: TABAN`).
**Her şeyin hâli yalnız τ'nun işlevidir**; çubuk ileri geri çekilince aynı yılda aynı görüntü çıkar. İnsanların, alevlerin, bayrakların kıpırtısı gerçek saatle akar (`S.saat`).

## Dosyalar

| Dosya | İşi |
|---|---|
| `olay.js` | **zaman çizelgesi**: Hipodrom'un her gözünün (`GOZ`) ve her yapının (`YAPI`) yapım, yangın, çöküş, söküm, onarım aralıkları; dolgu, kıyı; `ayakta(τ)` |
| `serit.js` | tek bir yapının ömrü: art arda işler, aradaki hâl |
| `veri.js` | bütün metinler: olaylar (`OLAY`), dönemler, yerler, `OMUR`, kaynaklar, yöntem (TR + EN) |
| `arayuz.js` | çubuk, grafik, çipler, kart, plan, "Şu an", etiketler, bilgi kartı, dil |
| `insaat.js` | iskele, vinç, işçi, kağnı, taş yığını, toz, alevler: hepsi `olay.js`'ten türer |
| `yasam.js` | dönem dönem insanlar, yarışlar, şenlikler, miting, park, tramvay |
| `cevre.js`, `zemin.js` | arazi, evler (yanan mahalleler dahil), ağaçlar, boyanan zemin |
| `hipodrom.js`, `anit.js`, `yapilar.js`, `ekyapi.js` | yapıların kendisi; kesim yüksekliği ekran kartında |
| `onarim.js` | hazır ağlardaki eksiklerin onarımı: Sultanahmet Camii'nin iç avlusu (revak, döşeme, şadırvan), Alman Çeşmesi'nin kemerleri, Haseki Hamamı'nın başlıkları, Firuz Ağa Camii'nin subasmanı |
| `sahil.js` | Marmara kıyısı: 1872 demiryolu, 1957–59 sahil yolu (surların önünden, deniz tarafından geçer) |
| `iz.js` | 1611'den sonra Hipodrom'un eski yerini gösteren kesik çizgi (işaret, gerçek değil; karttan kapanır) |
| `sescizelge.js`, `havacizelge.js` | hangi yılda hangi ses, hangi gökyüzü |

Bir yapının yılı değişecekse **yalnız** `olay.js`'teki satırı değiştirilir; iskele, işçi, alev, yüzde, "Şu an" listesi ve grafik kendiliğinden uyar. Metni ayrıca `veri.js`'te düzeltilir.

## Neyin dayanağı var, ne değil

- **Belgeye dayanan:** `veri.js`'teki yıllar; her kartın altında kaynağı yazar, emin olunmayan nokta sarı kutudadır.
- **Tahmin:** hangi gözün hangi yıl yandığı / söküldüğü, ara yükseklikler, yıl içindeki sıra; "ayakta" yüzdesi bunlardan hesaplanır (330'da 100, 1453'te ≈ 45, 1524'te ≈ 33, 1617'den sonra ≈ 14: kavisli ucun altyapısı).
- **Temsilî:** sıradan evler ve yanan evlerin yeri, bağ ve bostanlar, vezir konaklarının görünüşü, Darülfünun ve imaret (şematik), işçi ve seyirci sayısı.
- Örme Dikilitaş'ın yapıldığı yıl bilinmez; 391–394'e konması seçimdir. Atların gelişi (420) bir anlatıya dayanır.
- 1656 Çınar Vakası bu sayfada gösterilmez (ilk sürümde var).

## Deneme

`?dene` döngüyü durdurup denetim işlevlerini açar: `kos(yıl, {n, dt, tau})`, `bak(px,py,pz,tx,ty,tz,fov)`, `ev()`. `?yil=1524.42` o ana açılır; `?cam=…`, `?tel`, `?dil=en`.

## Görüntü hataları için öğrenilenler (30.12.2026, telefonda görülenler)

- **Üst üste iki yüzey** arasında en az 10 cm bırakılır; yakın kesme düzlemi kameranın uzaklığıyla büyür (`main.js`), yoksa telefonda çatılar tırtıklanır.
- Çift yüzlü malzemede üçgenin sarımı verilen normale uymuyorsa yüzey yanlış aydınlanır (yarısı kararan çatılar). `Tasci` bunu kendisi düzeltir; elle yazılan kalıplarda dikkat.
- Parça başına sabit olması gereken değer (evin tohumu, eni) gölgelendiricide **basamağa yuvarlanır** ya da sınır değerden kaydırılır; yoksa ara değerleme gürültüsü pencereleri benek benek yapar.
- Taş örgüsünün yönü tam 45° duran yüzde kararsızdır (`malzeme.js`, 1.083).
- Çözünürlük `KADEME` basamaklarıyla iner; işe yaramazsa geri alınır (30 kare sınırı, pil tasarrufu).
