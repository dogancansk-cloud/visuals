#!/bin/bash
# hud_denet.sh: yarış ekranının yazı ve düğmelerini altı ekran boyunda, iki dilde denetler
cd "$(dirname "$0")/.."
D="$(cat tools/denet_hud.js)"
for q in "1440 900 1 0" "1100 700 1 0" "390 844 2 1" "360 640 2 1" "844 390 2 1" "820 1180 1 1"; do set -- $q; for dl in tr en; do EK=""; [ "$4" = 1 ] && EK="&tel"; echo "== $1x$2 $dl"; node tools/dene.mjs sayfa=dist/index.html "q=dene$EK" en=$1 boy=$2 dpr=$3 tel=$4 "js=localStorage.setItem('hm-dil','$dl');0" "js=if('$dl'==='en'&&document.documentElement.lang!=='en')ui.komut('dil',[]);ver(Z.yeniOyun('kirmizi',4242));hafta(3);AKIS.yarisBasla();0" bekle=2600 "js=dur_(1);for(let i=0;i<30*24;i++)adim(1/30);K.sec_('yayin');HUD.dugme();for(let i=0;i<20;i++)adim(1/30);ciz();0" "js=$D" cek=hd_$1_${dl}_y "js=K.sec_('aksiyon');HUD.dugme();for(let i=0;i<40;i++)adim(1/30);ciz();0" bekle=500 "js=$D" cek=hd_$1_${dl}_a 2>&1 | grep -v 404 | grep -v "js> 0" | grep -v "js> undefined" | grep -v hazir | cut -c1-700; done; done
