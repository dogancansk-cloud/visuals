#!/bin/sh
# derlenmis sayfayi (web/public) sunucunun dosya klasorune kopyala
cd "$(dirname "$0")" && rm -rf worker/dist && mkdir -p worker/dist/agac && cp -R web/public/. worker/dist/agac/ && cp worker/_headers worker/dist/_headers && du -sh worker/dist
