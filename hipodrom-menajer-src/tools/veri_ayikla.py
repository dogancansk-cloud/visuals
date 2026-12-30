#!/usr/bin/env python3
# Haritanın çevre verisinden yalnız 500 yılında ayakta olan evleri ve ağaçları alır; bugünün binaları, yolları ve parkları (OpenStreetMap / Overture) oyuna girmez.
# Kullanım: python3 tools/veri_ayikla.py   (harita/ham/cevre.* → data/cevre.*)
import json, gzip, os, numpy as np
K = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); YIL = 500; J = json.load(open(K + '/harita/ham/cevre.json')); ham = gzip.open(K + '/harita/ham/cevre.bin').read(); N = J['NU'] * J['NV']; o = N * 6; parca = [ham[:o]]
def oku(tur, n):
    global o; L = []
    for t in tur: L.append(np.frombuffer(ham, t, n, o)); o += n * np.dtype(t).itemsize
    return L
ev = oku(['<i2', '<i2', '<u2', '<u2', '<u2'] + ['<i2'] * 6 + ['u1'] * 4, J['ev']); ag = oku(['<i2'] * 6 + ['u1'] * 2, J['agac']); assert o == len(ham)
var_ = lambda L: np.any([(L[2 * j] <= YIL) & (YIL < L[2 * j + 1]) for j in range(len(L) // 2)], axis=0); e, a = var_(ev[5:11]), var_(ag[2:6]); assert set(ev[12][e]) == {0}, 'Bizans dışı ev kaldı'
for L, m in ((ev, e), (ag, a)): parca += [k[m].tobytes() for k in L]
J.update(ev=int(e.sum()), agac=int(a.sum()), bugun={'park': [], 'yol': [], 'ray': []}); gzip.GzipFile(K + '/data/cevre.bin', 'wb', 9, mtime=0).write(b''.join(parca)); json.dump(J, open(K + '/data/cevre.json', 'w'), separators=(',', ':'))
print('ev', J['ev'], 'ağaç', J['agac'], 'cevre.bin', os.path.getsize(K + '/data/cevre.bin') // 1024, 'KB', 'cevre.json', os.path.getsize(K + '/data/cevre.json') // 1024, 'KB')
