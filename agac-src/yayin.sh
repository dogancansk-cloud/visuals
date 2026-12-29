#!/bin/sh
# canli surumu derle ve sunucu klasorune koy; sonra: cd worker && npx wrangler deploy
cd "$(dirname "$0")" && sh web/yap.sh && sh hazirla.sh
