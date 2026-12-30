#!/bin/bash
# tools/sim_par.sh <yarış> : denemeleri çekirdeklere dağıtır
cd "$(dirname "$0")/.."; N=${1:-120}; K=$(nproc); for i in $(seq 0 $((K-1))); do node tools/sim.mjs $N "${2:-tam}" $i $K & done; wait
