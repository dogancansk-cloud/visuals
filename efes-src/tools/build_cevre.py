#!/usr/bin/env python3
"""Efes haritası: çevre verisi (bugünkü orman, meyve bahçesi, mezarlık, otopark, göl, giriş kapıları).
Girdi: ham/osm_efes.json (yerel koordinata çevrilmiş OSM dökümü). Çıktı: ../efes/data/cevre.json
Çalıştırma: python3 tools/build_cevre.py   (efes-src klasöründen)"""
import json, math, os
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = json.load(open(os.path.join(KOK, 'ham', 'osm_efes.json'), encoding='utf-8'))
X0, X1, Z0, Z1 = -7000, 6600, -5200, 5008

def rdp(P, eps):
    if len(P) < 3: return P
    (ax, az), (bx, bz) = P[0], P[-1]; dx, dz = bx - ax, bz - az; L = math.hypot(dx, dz) or 1e-9
    m, k = 0, 0
    for i in range(1, len(P) - 1):
        d = abs((P[i][0] - ax) * dz - (P[i][1] - az) * dx) / L
        if d > m: m, k = d, i
    if m <= eps: return [P[0], P[-1]]
    return rdp(P[:k + 1], eps)[:-1] + rdp(P[k:], eps)

def alan(P): return abs(sum(P[i][0] * P[(i + 1) % len(P)][1] - P[(i + 1) % len(P)][0] * P[i][1] for i in range(len(P)))) / 2
def sade(P, eps=6):
    if P[0] == P[-1]: P = P[:-1]
    if len(P) < 3: return None
    k = max(range(len(P)), key=lambda i: math.hypot(P[i][0] - P[0][0], P[i][1] - P[0][1]))
    Q = rdp(P[:k + 1], eps)[:-1] + rdp(P[k:] + [P[0]], eps)[:-1]
    return [[round(x, 1), round(z, 1)] for x, z in Q] if len(Q) >= 3 else None
def icinde(P): return any(X0 < x < X1 and Z0 < z < Z1 for x, z in P)

cikti = {'orman': [], 'bahce': [], 'mezar': [], 'otopark': [], 'su': [], 'nokta': []}
def poligonlar(e):
    if 'g' in e: yield e['g']
    for m in e.get('m', []):
        if m.get('r') == 'outer' and len(m.get('g', [])) > 3: yield m['g']
for tip in ('ways', 'rels'):
    for e in D[tip]:
        t = e.get('t') or {}
        if t.get('landuse') == 'forest' or t.get('natural') == 'wood': hedef = 'orman'
        elif t.get('landuse') == 'orchard': hedef = 'bahce'
        elif t.get('landuse') == 'cemetery': hedef = 'mezar'
        elif t.get('amenity') == 'parking': hedef = 'otopark'
        elif t.get('natural') == 'water' and t.get('name'): hedef = 'su'
        else: continue
        for g in poligonlar(e):
            if not icinde(g) or alan(g) < (300 if hedef == 'otopark' else 1500): continue
            p = sade(list(map(list, g)), 4 if hedef == 'otopark' else 9)
            if not p: continue
            if hedef in ('su', 'otopark'): cikti[hedef].append({'ad': t.get('name:tr') or t.get('name') or '', 'g': p})
            else: cikti[hedef].append(p)
ISIM = {'Lower Gate': ('Alt Kapı (giriş)', 'Lower Gate (entrance)'), 'Upper Gate': ('Üst Kapı (giriş)', 'Upper Gate (entrance)')}
for e in D['nodes']:
    t = e.get('t') or {}
    if t.get('barrier') == 'gate' and t.get('name') in ISIM: cikti['nokta'].append({'tr': ISIM[t['name']][0], 'en': ISIM[t['name']][1], 'p': [round(e['p'][0]), round(e['p'][1])], 'tip': 'kapi'})
for e in D['ways']:
    t = e.get('t') or {}
    if t.get('tourism') == 'museum' and 'Deneyim' in (t.get('name') or ''):
        g = e['g']; cikti['nokta'].append({'tr': 'Efes Deneyim Müzesi', 'en': 'Ephesus Experience Museum', 'p': [round(sum(q[0] for q in g) / len(g)), round(sum(q[1] for q in g) / len(g))], 'tip': 'muze'})
yol = os.path.join(os.path.dirname(KOK), 'efes', 'data', 'cevre.json')
json.dump(cikti, open(yol, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print({k: len(v) for k, v in cikti.items()}, os.path.getsize(yol), 'bayt')
for s in cikti['su']: print('göl', s['ad'], len(s['g']), round(alan(s['g'])))
for s in cikti['otopark']: print('otopark', s['ad'], round(alan(s['g'])), s['g'][0])
print(cikti['nokta'])
print('orman alan', round(sum(alan(p) for p in cikti['orman']) / 1e4), 'ha; bahçe', round(sum(alan(p) for p in cikti['bahce']) / 1e4), 'ha')
