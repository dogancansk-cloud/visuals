#!/bin/sh
# canli surumu derle ve sunucu klasorune koy
cd "$(dirname "$0")" && sh web/yap.sh && rm -rf worker/dist && mkdir -p worker/dist/agac && cp -r web/public/* worker/dist/agac/ && du -sh worker/dist
