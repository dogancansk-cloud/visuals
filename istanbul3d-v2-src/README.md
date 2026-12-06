# İstanbul 3D v2
Sıfırdan yazılan harita. Yayın klasörü: `../istanbul3d-v2/` (derleme yok; düz ES modülleri).
- `tools/build_data.py <ham_veri> <çıktı>`: Overture (binalar, yollar, arazi kullanımı) + Copernicus DEM GLO-30 -> `data/`
- `../istanbul3d-v2/src/main.js`: sahne, arazi, deniz, ağaçlar, parça yöneticisi (yakın: tam ayrıntı, uzak: sade)
- `../istanbul3d-v2/src/worker.js`: bina ve yol geometrisi (işçi)
- Ham veri Mac'te: `~/Developer/ist3d_osm` ve `~/istanbul3d_osm`
Sıradaki: simge yapılar (v1'den aktarım), etiketler + bilgi sayfaları, gölge, vapurlar.
