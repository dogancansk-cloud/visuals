#!/bin/sh
# derle: icerik + src -> public
cd "$(dirname "$0")" && node icerik-derle.mjs || exit 1
mkdir -p public/g public/o; V=$(date +%y%m%d%H%M)
npx esbuild src/app.js --bundle --minify --target=es2021 --format=iife --loader:.json=json --log-level=warning --charset=utf8 --outfile=public/app.js
npx esbuild --loader=css --minify --charset=utf8 --log-level=error < stil.css > public/stil.css
sed "s/app\.js\"/app.js?v=$V\"/;s/stil\.css\"/stil.css?v=$V\"/" index.html > public/index.html
