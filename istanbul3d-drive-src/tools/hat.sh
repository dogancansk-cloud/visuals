#!/bin/bash
# Bütün veri adımları sırayla. Kullanım (istanbul3d-drive-src içinden):
#   npm run prep && tools/hat.sh        -> prep'ten sonraki 23 adım (~12 dk)
#   tools/hat.sh 16                     -> yalnız 16. adımdan sonrası (harita yapıları, köprüler, ışık haritaları)
# Adımların ne yaptığı: README, "Harita verisi". Ayrıntılı çıktı: ../adimlar.log (repoya girmez). Bir adım hata verirse durur.
cd "$(dirname "$0")/.." || exit 1; from=${1:-1}; L=${LOG:-../adimlar.log}; [ "$from" = 1 ] && : > "$L"
adim() { n=$1; shift; [ "$n" -lt "$from" ] && return; s=$(date +%s); echo "=== $n $*" >> "$L"; if ! "$@" >> "$L" 2>&1; then echo "HATA adım $n: $*" | tee -a "$L"; exit 1; fi; echo "adım $n: $* → $(( $(date +%s) - s )) sn"; }
N="node --max-old-space-size=5000"; D=../istanbul3d-drive/data; K=../istanbul3d-drive/doku
adim 1 $N tools/tramnet.mjs
adim 2 $N tools/bridgefix.mjs
adim 3 $N tools/ends.mjs
adim 4 $N tools/roadsteps.mjs
adim 5 $N tools/forks.mjs
adim 6 $N tools/ponds.mjs
adim 7 $N tools/groundfit.mjs
adim 8 $N tools/lastfix.mjs
adim 9 $N tools/lmextra.mjs
adim 10 $N tools/lmfix.mjs
adim 11 $N tools/wallfit.mjs
adim 12 $N tools/ends.mjs
adim 13 $N tools/forks.mjs
adim 14 $N tools/wallfit.mjs
adim 15 python3 tools/yolduz.py
adim 16 python3 tools/harita.py
adim 17 python3 tools/semt.py
adim 18 python3 tools/cephe3d.py
adim 19 $N tools/kopru.mjs
adim 20 $N tools/haritaduvar.mjs
adim 21 $N tools/wallfit.mjs
adim 22 python3 tools/sehir.py $D $K
adim 23 python3 tools/patika.py
echo BITTI
