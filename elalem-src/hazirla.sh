#!/bin/sh
# derlenmis sayfayi (web/public) sunucunun dosya klasorune kopyala
cd "$(dirname "$0")" && node -e "import('./web/src/sahne.js').then(s=>import('./web/src/yuz.js').then(y=>{const f=require('fs');f.writeFileSync('worker/src/nesneler.json',JSON.stringify(s.NESNELER));f.writeFileSync('worker/src/yuzler.json',JSON.stringify(y.YUZLER));}))" && rm -rf worker/dist && mkdir -p worker/dist/elalem && cp -R web/public/. worker/dist/elalem/ && cp worker/_headers worker/dist/_headers && du -sh worker/dist
