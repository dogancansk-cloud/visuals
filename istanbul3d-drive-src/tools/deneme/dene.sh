#!/bin/zsh
# yeni kodu ac, kareleri cek, paketle: ./dene.sh <views.json> <ek>
cd ~/Developer/istanbul-surus-deneme || exit 1
export PATH=/opt/homebrew/bin:$PATH
K=$(ls -t aktar/kod*.tgz | head -1); echo $K; rm -rf site/istanbul3d-drive/assets && tar xzf $K -C site/istanbul3d-drive
curl -sI http://localhost:8766/istanbul3d-drive/ | head -1 | grep -q 200 || { (cd site && nohup python3 -m http.server 8766 >/dev/null 2>&1 &); sleep 1; }
caffeinate -is node kare.cjs "$1" oyun "$2" http://localhost:8766/istanbul3d-drive/ 2>&1 | cut -c1-900
cd kare && COPYFILE_DISABLE=1 tar cf ../ham/k.tar *_"$2".jpg && ls -la ../ham/k.tar | awk '{print $5}'
echo TAMAM
