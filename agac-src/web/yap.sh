#!/bin/sh
# derle: src -> public (canli) ; "sh yap.sh onizleme" -> onizleme/ (tarayici ici deneme)
cd "$(dirname "$0")"; mkdir -p public/f public/g
V=$(date +%y%m%d%H%M); [ "$1" = onizleme ] && V=""
E="npx esbuild src/uygulama.js --bundle --minify --target=es2021 --format=iife --loader:.json=json --log-level=warning --define:SURUM=\"$V\""
if [ "$1" = onizleme ]; then
  rm -rf onizleme; mkdir -p onizleme; cp -r public/f public/g onizleme/; rm -f onizleme/g/paylas*.jpg onizleme/g/ikon.png
  $E --outfile=onizleme/app.js; npx esbuild --loader=css --minify < stil.css > onizleme/stil.css
  python3 - <<'PY'
import re
h=open('index.html').read(); g=h[h.index('<body>')+6:h.index('</body>')]
open('onizleme/index.html','w').write('<title>Yılbaşı ağacım</title>\n<meta name="claude:search" content="Yılbaşı ağacı oyunu önizlemesi. Kişi 10 soruyu yanıtlayıp ağacını kurar, arkadaşları cevapları tahmin edip süs asar. Karlı bir akşam sahnesinde büyüyen ağaç, tren, mühürlü kartpostal ve 42 süs vardır. New Year tree friend quiz game preview.">\n<link rel="stylesheet" href="stil.css">\n'+g.strip()+'\n')
PY
else
  $E --outfile=public/app.js
  sed "s/app\.js\"/app.js?v=$V\"/;s/stil\.css\"/stil.css?v=$V\"/" index.html > public/index.html
  sed "s#g/sus\.webp#g/sus.webp?v=$V#" stil.css | npx esbuild --loader=css --minify > public/stil.css
fi
