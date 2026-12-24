# Kariye iç mekân modeli — kaynak ve notlar (24 Aralık 2026)

Yayındaki sayfa: `kariye_3d_serbest.html`. Model: `kariye-ic/kariye_telefon.glb` (≈ 6 MB) ve `kariye-ic/kariye_masaustu.glb` (≈ 13,5 MB).

## Ne yapıldı
- Doğancan Işık'ın 14.05.2024 Polycam taraması temizlendi (insan silueti, cam korkuluk, erimiş kenarlar), eksik duvar / zemin / sütun / kapı yüzeyleri eklendi, iki kubbe gerçek yüksekliğine çıkarıldı.
- 23 fotoğrafın çekildiği yer taramayla eşleştirildi (`kamera/*.npz`); doku tarama ile fotoğraflardan yeniden pişirildi. Fotoğrafların kendisi depoda yok.

## Yaklaşık ya da tahminî yerler
- İç narteksin alt mermer levhaları ve zemininin çoğu, batı bölümünün duvarları, kapı kanatları, küçük kapının mermer çerçevesi, sütunların görünmeyen yüzleri: gerçek taş ve mermer örnekleriyle dolduruldu.
- İç narteks güney kubbesinde kuzeydeki dilimlerin bir bölümü görünen dilimlerden tekrarlandı.
- İç narteks kuzey kubbesi ve parekklesion girişindeki kemerlerin batı yüzü taramadaki gibi (eksik / bulanık). Naos yalın kabuk.

## Ölçüler
- Eksenler: +X doğu, +Y yukarı, +Z güney, metre. Zemin y ≈ −3,7…−3,9; göz 1,6 m.
- Parekklesion kubbesinin tepesi zeminden ≈ 10,9 m, iç narteks güney kubbesi ≈ 11,4 m (fotoğraflardan ölçüldü).

## Yeniden üretmek
Betikler `D` sabitindeki çalışma klasörünü kullanır; önce o yolu değiştirin. Girdiler: tarama (`14.05.2024.glb`), Mac'te `~/Developer/kariye_foto/tam/` içindeki fotoğraf kopyaları, `kamera/`.
1. `sahne.py` (geometri) → `hazirla.py` (yüzeyleri örnekle)
2. `tasduvar.py`, `pano.py`, `dado.py`, `mermer.py`, `mermer2.py`, `kucuk2.py`, `zemin2.py`, `zemin3.py`, `kub5.py` (güney kubbe), `kub7.py` (parekklesion kubbesi), `ek1.py`, `dikis.py`
3. `son1.py` → `son2b.py` (yerleşim) → `son3.py e 0,1` (telefon), `son3.py d 0`, `son3.py d 1` (bilgisayar; ayrı ayrı, bellek yetmiyor) → `arka4.py` → `son5.py e|d` → `node yap.mjs e|d çıktı.glb 88 90`
4. `zemin2.py` yeniden çalıştırılırsa ardından `zemin3.py` ve `ek1.py` de çalışmalı.

Model değişince `kariye_3d_serbest.html` içindeki `KMODEL` satırında `?v=` ve `n` (bayt) güncellenir. `sayfa.py`, sayfayı 24 Aralık'taki eski hâlinden bu hâle getiren betiktir; yeniden gerekmez. `yuruyus.json` yürünebilen alanın ızgarasıdır (`yuru2.py`).
