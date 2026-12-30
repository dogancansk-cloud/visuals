#!/bin/bash
# baslik.sh: açılış ekranından belli aralıklarla kare alır
cd "$(dirname "$0")/.."
A=(); for i in 0 1 2 3 4 5 6 7 8 9 10 11; do A+=("bekle=${ARA:-2600}" "cek=bs_${ON:-d}$i"); done
node tools/dene.mjs sayfa=dist/index.html "q=dene${EK}" en=${EN:-1440} boy=${BOY:-900} dpr=${DPR:-1} tel=${TEL:-0} "${A[@]}" 2>&1 | grep -v 404
