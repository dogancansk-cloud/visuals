#!/bin/zsh
# Doğu şeridi (Kandilli, Anadolu Hisarı, Çamlıca, Fikirtepe: İstanbul 3D haritasının kapsamadığı x > 6400 m) için Overture ham verisini indirir.
# Mac'te çalışır: Overture CLI ~/Developer/ist3d_osm/venv içinde. Çıktı: ~/Developer/ist3d_osm/east/*.geojsonl (yalnız o klasöre yazar).
cd /Users/dogancansk/Developer/ist3d_osm/east
OM=/Users/dogancansk/Developer/ist3d_osm/venv/bin/overturemaps
BB=29.0540,40.9700,29.0795,41.0960
REL=${1:-2026-11-18.0}
for t in land water building building_part; do
  echo "== $t $(date +%T)"
  $OM download --bbox=$BB -f geojsonseq -t $t -r $REL -o $t.geojsonl 2>&1 | tail -2
  ls -la $t.geojsonl 2>/dev/null
done
echo "== BITTI $(date +%T)"
