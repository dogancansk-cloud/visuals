#!/bin/bash
# Kıyı, köprü, yol, bina, zemin ve ağaç araçlarını doğru sırayla çalıştırır (hepsi yinelenebilir). Ağaç adımı uzun sürer:  hepsi.sh --agacsiz  ile atlanır.
set -e; cd "$(dirname "$0")"
python3 kiyi_patch.py; node ../models/pisir.mjs | tail -1; python3 foto_patch.py | grep -v "taban içi"; python3 yol_patch.py | tail -1; python3 bina_patch.py; python3 yol_patch.py | tail -1; python3 gercek_patch.py
if [ "$1" != "--agacsiz" ]; then node agac_modeller.mjs /tmp/agac_modeller.bin; python3 trees_patch.py --modeller /tmp/agac_modeller.bin; fi
