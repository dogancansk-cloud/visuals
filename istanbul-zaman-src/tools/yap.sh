#!/bin/sh
# İstanbul zaman haritasının bütün verisini baştan üretir. Depo kökünden:  sh istanbul-zaman-src/tools/yap.sh
# Ön koşullar: python3 (numpy, scipy, opencv-python, pillow), node + playwright; v2 dökümü (aşağıda 0. adım) ZDUMP klasöründe.
# Ara dosyalar ZGEN klasörüne (depoya girmez), yayın dosyaları istanbul-zaman/data/ altına yazılır.
set -e
T="$(cd "$(dirname "$0")" && pwd)"; export ZGEN="${ZGEN:-/home/claude/work/gen}"; export ZDUMP="${ZDUMP:-/home/claude/work/dump}"; mkdir -p "$ZGEN"
# 0) (yalnız İstanbul 3D v2 değiştiyse) v2 sahnesinin dökümü:  python3 -m http.server 8765 &  ;  ZDUMP=... node "$T/v2_dump.mjs"
python3 "$T/zmaske.py"      # üç haritanın deniz maskeleri
python3 "$T/zkiyi.py"       # 17 kıyı anahtarı (12 benzersiz kıyı) + arazi  → kiyi.bin, arazi.bin
python3 "$T/zad.py"         # yapı adları, 1786 tablosu
python3 "$T/zmodel.py"      # v2 dökümünden hazır modeller + yıllı küçük yapılar → model_*.bin, yk.bin, yk.json, kucuk.json
python3 "$T/zmeta.py"       # meta.json (zkur.mjs model dizinini buradan okur)
node "$T/zkur.mjs"          # yapilar.js'teki her yapıyı dener; ayak izleri ve ömürler
python3 "$T/zengel.py"      # evlerin yapılamayacağı yerler
python3 "$T/zev.py"         # üç ev takımı (Bizans, Osmanlı, bugün) + yerleşim yoğunluğu → ev_*.bin, kent.bin
python3 "$T/zduzelt.py"     # elle verilen ev düzeltmeleri (Sur-ı Sultani içi, Çamlıca Kulesi) → ev_*.bin, kent.bin
python3 "$T/zyol.py"        # yollar, raylar, yüksek yollar ve yapıldıkları yıllar → yol.bin, yolust.bin (evlerin kesilmemiş hâlini okur)
python3 "$T/zyolev.py"      # evleri yollardan çeker → ev_*.bin, kent.bin
python3 "$T/zmeta.py"
python3 "$T/zagac.py"        # ağaçlar: yer, tür, boy, yaşadığı yıllar → agac.bin
python3 "$T/zpaket.py"      # .bin → .binz (gzip)
