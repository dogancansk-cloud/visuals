#!/bin/bash
# derle.sh SURUM : yayin klasorunu (../yayin) olusturur
cd "$(dirname "$0")"; v=${1:-dev}; o=../yayin; rm -rf $o; mkdir -p $o/tex $o/medusa
npx esbuild src/main.js --bundle --minify --format=iife --define:__SURUM__="\"$v\"" --outfile=$o/main.js --log-level=warning || exit 1
sed "s/__V__/$v/" index.html > $o/index.html; for n in tonoz kemer zemin puruzlu mermer duvar tas; do cp ../tex/$n.jpg ../tex/${n}_n.jpg $o/tex/; done; cp ../tex/siva.jpg $o/tex/; cp ../medusa/{pos,uv,nrm,idx,core_pos,core_idx}.bin ../medusa/tex.webp ../medusa/meta.json $o/medusa/; du -sh $o | cut -f1
