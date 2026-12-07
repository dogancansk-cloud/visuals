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
[ -f _home/robots.txt ] && cp _home/robots.txt _site/robots.txt
[ -f _home/app-ads.txt ] && cp _home/app-ads.txt _site/app-ads.txt
[ -f _home/404.html ] && cp _home/404.html _site/404.html
[ -f _home/_redirects ] && cp _home/_redirects _site/_redirects
[ -f _home/_headers ] && cp _home/_headers _site/_headers
echo "built: $(find _site -type f | wc -l) files"
