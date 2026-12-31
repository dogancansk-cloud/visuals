#!/bin/sh
# Cloudflare Pages build for dogancansk.com
#   dogancansk.com/          -> _home/ (main page)
#   dogancansk.com/visuals/  -> everything else in this repo, unchanged
# GitHub Pages keeps serving the repo as-is at dogancansk-cloud.github.io/visuals/.
set -e
rm -rf _site
mkdir -p _site/visuals
tar --exclude=./.git --exclude=./_site --exclude=./_home -cf - . | tar -C _site/visuals -xf -
cp _home/index.html _site/index.html
# İngilizce ana sayfa, Türkçesinden üretilir
mkdir -p _site/en && { node _home/en.mjs _home/index.html > _site/en/index.html || { echo "UYARI: /en/ üretilemedi"; rm -rf _site/en; }; }
cp _home/3ac041d6cce8aa8d96cfed71099558c3.txt _site/   # IndexNow (Bing, Yandex) anahtarı, gizli değildir
cp _home/favicon.ico _home/favicon.svg _home/favicon-192.png _home/apple-touch-icon.png _site/
[ -f _home/robots.txt ] && cp _home/robots.txt _site/robots.txt
[ -f _home/app-ads.txt ] && cp _home/app-ads.txt _site/app-ads.txt
[ -f _home/404.html ] && cp _home/404.html _site/404.html
[ -f _home/_redirects ] && cp _home/_redirects _site/_redirects
[ -f _home/_headers ] && cp _home/_headers _site/_headers
[ -d _home/yol ] && cp -R _home/yol _site/yol
echo "built: $(find _site -type f | wc -l) files"
