#!/bin/bash
# derler ve Mac'e gidecek paketi hazırlar (yalnız oyun dosyası değiştiyse küçük paket)
N=$(cat /tmp/mno 2>/dev/null || echo 0); N=$((N+1)); echo $N > /tmp/mno; rm -f /mnt/user-data/outputs/m*.tgz; echo "paket m$N"; cd "$(dirname "$0")/.." && NODE_PATH=/home/claude/atolye/node_modules node tools/derle.mjs && mkdir -p /mnt/user-data/outputs && if [ "$1" = "tam" ]; then tar czf /mnt/user-data/outputs/m$N.tgz dist tools; else tar czf /mnt/user-data/outputs/m$N.tgz dist/oyun.js dist/index.html dist/sayfa.html tools; fi; ls -la /mnt/user-data/outputs/m$N.tgz | awk '{print $5}'
