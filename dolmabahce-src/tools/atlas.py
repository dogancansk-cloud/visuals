# Doku atlası: hücre klasöründeki kırpılmış yüzey dokularını tek resme dizer, yerlerini ve ortalama renklerini src/hucre.js'e yazar.
# python atlas.py <hücre klasörü>   (hücreler depoya konmaz; kaynak fotoğraflar Doğancan'ın ve README'deki CC BY / CC0 Commons karelerinin)
import sys, os, json, numpy as np
from PIL import Image
K = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); G = sys.argv[1]; T = Image.open(K + '/topkapi/doku/atlas.jpg').convert('RGB')
top = lambda k: T.crop(((k % 4) * 512, (k // 4) * 512, (k % 4) * 512 + 512, (k // 4) * 512 + 512))
# sıra = malzeme numarası; [ad, en, boy, tekrar(1: yatay, 2: iki yön), topkapı hücresi]
DIS = [('kemerli',820,820,0),('palmet',640,120,1),('girlant',900,136,1),('serit',800,100,1),('akantus',960,136,0),('alinlik',960,240,0),('pano',240,202,0),('ustalin',720,300,0),('konsollu',720,240,1),('paye',240,270,0),('kosk',720,150,0),('kompozit',240,300,0),('korint',300,273,0),('iyon',240,150,0),
  ('k_htepe',760,576,0),('k_hkule',300,550,0),('k_stepe',720,557,0),('k_spin',300,304,0),('k_spin2',220,181,0),('k_tepelik',330,128,0),('kitabe',420,81,0),('hfriz',640,143,1),('sfriz',640,124,0),('hkemer',760,448,0),('skemer',760,622,0),('soval',300,568,0),('skapi',360,572,0),('hnis',340,711,0),('hkork',480,201,0),('hduvar',480,333,0),('hkalkan',240,233,0),('k_skule',400,600,0),('k_tac',640,266,0),('k_kapak',200,792,0),('dbant',560,81,0),
  ('t_moloz',330,330,2,9),('t_kesme',330,330,2,10),('t_kaldirim',360,360,2,11),('t_mzemin',256,256,2,12),('t_arnavut',330,330,2,13),('t_cit',256,256,2,14),('t_cim',330,330,2,15),('t_mermer',330,330,2,19)]
IC = [('kubbe',1024,1024,0),('pandantif',1100,470,0),('luneta',512,512,0),('nis',384,900,0),('yarim',512,300,0),('mkemer',900,410,1),('sacak',900,150,1),('korkuluk',300,110,1),('tonoz',760,400,0),('tonoz2',440,190,0),('silme',240,140,1),('altinsac',360,480,1),
  ('sutavan',560,888,0),('sukubbe',1000,360,0),('superde',220,900,0),('sukapi',240,900,0),('suayna',448,600,0),('suhali',300,380,0),('sufriz',480,156,1),('sukap',160,142,0),('sualin',200,240,0),('sukumas',128,190,0),
  ('attavan',588,528,0),('atduvar',192,252,2),('atfriz',384,154,1),('atbordur',320,180,1),('atkornis',360,166,1),('atperde',200,640,0),('athali',256,150,0),('athali2',300,170,0),
  ('krfriz',440,540,0),('krtac',340,443,0),('krsutun',160,560,0),('krparke',300,300,2),('krbordur',220,110,1),('mermer2',256,256,2,19)]
# iki yerleşim denenir, alçak olan seçilir: raflı (parça ilk uygun rafa) ve ufuk çizgisi (parça sığdığı en alçak yere)
def raf(B, s, W):
    y = 0; R = []; yer = {}
    for i in s:
        w, h = B[i]
        for r in R:
            if r[2] >= h and W - r[0] >= w: yer[i] = (r[0], r[1]); r[0] += w; break
        else: yer[i] = (0, y); R.append([w, y, h]); y += h
    return yer, y
def ufuk(B, s, W):
    yer = {}; U = [(0, 0, W)]
    for i in s:
        w, h = B[i]; en = None
        for x, _, _ in U:
            if x + w > W: continue
            y = max(q[1] for q in U if q[0] < x + w and q[0] + q[2] > x)
            if en is None or (y, x) < (en[1], en[0]): en = (x, y)
        x, y = en; yer[i] = en; V = []
        for q in U:
            if q[0] + q[2] <= x or q[0] >= x + w: V.append(q); continue
            if q[0] < x: V.append((q[0], q[1], x - q[0]))
            if q[0] + q[2] > x + w: V.append((x + w, q[1], q[0] + q[2] - x - w))
        U = sorted(V + [(x, y + h, w)])
    return yer, max(q[1] for q in U)
AD = {'yarim': 'yarim2', 'mkemer': 'kemerli2', 'sacak': 'sacak2', 'korkuluk': 'korkuluk2'}      # iç mekân hücrelerinin dosya adı
def diz(L, W, ad, eski):
    I = []; P = 6
    for i, h in enumerate(L):
        n, w, hh, tek = h[:4]; f = f'{G}/{n}.png'; f = f if os.path.exists(f) else f'{G}/../icd/{AD.get(n, n)}.png'
        im = top(h[4]) if len(h) > 4 else Image.open(f).convert('RGB') if os.path.exists(f) else None
        var = im is not None; im = (im or Image.new('RGB', (64, 64), (150, 142, 128))).resize((w, hh), Image.LANCZOS) if var else Image.new('RGB', (32, 32), (150, 142, 128)); I.append((n, im, tek, var))
    s = sorted(range(len(I)), key=lambda i: (-I[i][1].height, -I[i][1].width)); B = [(I[i][1].width + 2 * P, I[i][1].height + 2 * P) for i in range(len(I))]; yer, y = min((raf(B, s, W), ufuk(B, s, W)), key=lambda t: t[1])
    H = (y + 3) // 4 * 4; O = Image.new('RGB', (W, H), (150, 142, 128)); S = []
    for i, (n, im, tek, var) in enumerate(I):
        a = np.asarray(im); a = np.pad(a, ((P, P), (P, P), (0, 0)), mode='edge') if not tek else np.pad(np.pad(a, ((0, 0), (P, P), (0, 0)), mode='wrap'), ((P, P), (0, 0), (0, 0)), mode='wrap' if tek == 2 else 'edge'); O.paste(Image.fromarray(a), yer[i]); b = np.asarray(im, float)
        if n == 'alinlik': yy, xx = np.mgrid[0:im.height, 0:im.width]; m = (np.abs(xx / im.width - .5) < .5 * (yy / im.height - .16) / .84) & (np.abs(xx / im.width - .5) > .08); b = b[m]
        o = ((np.asarray(b).reshape(-1, 3) / 255) ** 2.2).mean(0) ** (1 / 2.2) * 255; S.append([n, round((yer[i][0] + P) / W, 5), round((yer[i][1] + P) / H, 5), round(im.width / W, 5), round(im.height / H, 5), *[int(round(v)) for v in o], tek])
    O.save(f'{K}/dolmabahce/doku/{ad}.jpg', quality=84); O.resize((W // 2, H // 2), Image.LANCZOS).save(f'{K}/dolmabahce/doku/{ad}_s.jpg', quality=80); print(ad, O.size, os.path.getsize(f'{K}/dolmabahce/doku/{ad}.jpg'), os.path.getsize(f'{K}/dolmabahce/doku/{ad}_s.jpg'), 'eksik:', [n for n, _, _, v in I if not v]); return S
a, b = diz(DIS, 2048, 'dis', 0), diz(IC, 4096 if False else 2048, 'ic', 0)
j = lambda S: '[\n' + ',\n'.join('  ' + json.dumps(s, separators=(',', ':')) for s in S) + ']'
open(K + '/dolmabahce/src/hucre.js', 'w').write('// Kendiliğinden yazılır: dolmabahce-src/tools/atlas.py. [ad, x, y, en, boy (0..1), ortalama r, g, b, tekrar]\nexport const DIS = ' + j(a) + ';\nexport const IC = ' + j(b) + ';\nexport const HN = Object.fromEntries(DIS.map((h, i) => [h[0], i])), HI = Object.fromEntries(IC.map((h, i) => [h[0], i]));\n')
