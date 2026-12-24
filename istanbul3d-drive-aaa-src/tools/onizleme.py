#!/usr/bin/env python3
"""Site dışında tek başına çalışan önizleme paketi (claude.ai sayfası için).
Kullanım: npm run build && python3 tools/onizleme.py <çıktı klasörü>
Harita verisi pakete kopyalanır; yüzlerce küçük dosya birkaç pakette toplanır (sayfa başına dosya sınırı var), yukle.js içindeki dizinden okunur."""
import json, os, re, shutil, sys
from pathlib import Path
K = Path(__file__).resolve().parents[2]; D = K / 'istanbul3d-drive-aaa/data'; A = K / 'istanbul3d-drive-aaa'; C = Path(sys.argv[1])
if C.exists(): shutil.rmtree(C)
(C / 'veri/people').mkdir(parents=True); (C / 'veri/lm').mkdir(); dizin = {}
def paket(ad, dosyalar):
    b = bytearray()
    for f in dosyalar:
        d = f.read_bytes(); dizin[str(f.relative_to(D))] = [ad, len(b), len(d)]; b += d
        while len(b) % 8: b += b'\0'
    (C / 'veri' / ad).write_bytes(b); print(ad, len(dosyalar), 'dosya', round(len(b) / 1e6, 1), 'MB')
lm = sorted((D / 'lm').glob('lm_*.bin'), key=lambda f: (lambda i, j: (i // 2, j // 2, i, j))(*map(int, f.stem.split('_')[1:])))
g, boy, n = [], 0, 1
for f in lm:
    if g and boy + f.stat().st_size > 3.6e6: paket(f'yapi_{n}.bin', g); g, boy, n = [], 0, n + 1
    g.append(f); boy += f.stat().st_size
paket(f'yapi_{n}.bin', g); paket('duvar.bin', sorted((D / 'lm').glob('lmc_*.bin')))
P = D / 'people'; kucuk = sorted(P.glob('*_s.ktx2')); buyuk = [f for f in sorted(P.glob('*.ktx2')) if f not in kucuk]
paket('insan_doku_kucuk.bin', kucuk); paket('insan_doku.bin', buyuk); paket('insan.bin', [f for f in sorted(P.iterdir()) if f.suffix in ('.bin', '.json') and f.name != 'figures.bin'])
for f in ['people/figures.bin', 'people/LICENSE.txt', 'lm/index.json'] + [x.name for x in D.iterdir() if x.is_file()]: shutil.copy(D / f, C / 'veri' / f)
shutil.copytree(A / 'doku', C / 'doku'); shutil.copytree(K / 'istanbul3d/basis', C / 'harita/basis'); (C / 'assets').mkdir()
h = (A / 'index.html').read_text(); js, css = re.search(r'src="\./(assets/[^"]+\.js)"', h)[1], re.search(r'href="\./(assets/[^"]+\.css)"', h)[1]
s = (A / js).read_text()
def r(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a); s = s.replace(a, b)
r('new URL("./data/",location.href)', 'new URL("./veri/",document.baseURI)'); r('new URL("./doku/",location.href)', 'new URL("./doku/",document.baseURI)'); r('new URL("../istanbul3d/",location.href)', 'new URL("./harita/",document.baseURI)')
r('location.origin+location.pathname', '"https://dogancansk-cloud.github.io/visuals/istanbul3d-drive-v2/"')  # not dosyasındaki "bu noktaya git"
(C / 'assets/oyun.js').write_text(s); isci = {}
for f in (A / 'assets').glob('*worker*.js'): shutil.copy(f, C / 'assets' / (f.name.split('-')[0] + '.js')); isci[f.name] = 'assets/' + f.name.split('-')[0] + '.js'
(C / 'yukle.js').write_text('''(async () => {
  const D = %s, I = %s, kok = new URL('./', document.baseURI).href, P = new Map(), F = window.fetch.bind(window), W = window.Worker, B = {};
  const paket = (ad) => { let p = P.get(ad); if (!p) { p = F(kok + 'veri/' + ad).then((r) => { if (!r.ok) throw new Error(ad + ': ' + r.status); return r.blob(); }); p.catch(() => P.delete(ad)); P.set(ad, p); } return p; };
  window.fetch = async (q, o) => { const u = typeof q === 'string' ? q : q.url || String(q), k = u.startsWith(kok + 'veri/') && D[decodeURIComponent(u.slice(kok.length + 5).split('?')[0])]; if (!k) return F(q, o); const b = await paket(k[0]); return new Response(b.slice(k[1], k[1] + k[2]), { status: 200, headers: { 'content-type': 'application/octet-stream' } }); };
  // iki arka plan işçisi, adresi yerine içeriğiyle açılır
  await Promise.all(Object.entries(I).map(async ([ad, yol]) => { B[ad] = URL.createObjectURL(new Blob([await (await F(kok + yol)).text()], { type: 'text/javascript' })); }));
  window.Worker = class extends W { constructor(u, o) { super(B[String(u).split('/').pop()] || u, o); } };
  // "Paylaş / indir": bu sayfada dosya, sayfanın kendi kaydetme penceresiyle verilir
  const ind = window.claude?.use ? window.claude.use('downloads').catch(() => null) : Promise.resolve(null), dos = new Map(), uo = URL.createObjectURL.bind(URL), kl = HTMLAnchorElement.prototype.click;
  URL.createObjectURL = (x) => { const u = uo(x); if (x instanceof File) dos.set(u, x); return u; };
  HTMLAnchorElement.prototype.click = function () { const f = this.download && dos.get(this.href); if (!f) return kl.call(this); void ind.then((d) => (d ? d.save({ filename: f.name, data: f }).catch(() => {}) : kl.call(this))); };
  try { Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true }); } catch { /* */ }
  const s = document.createElement('script'); s.type = 'module'; s.src = kok + 'assets/oyun.js'; s.onerror = () => { document.getElementById('ltext').textContent = 'Oyun açılamadı, sayfayı yenile'; }; document.body.appendChild(s);
})().catch((e) => { document.getElementById('ltext').textContent = 'Dosyalar inmedi, sayfayı yenile (' + e.message + ')'; });
''' % (json.dumps(dizin, separators=(',', ':')), json.dumps(isci)))
# doku çözücü (basis) çalışırken metinden işlev üretiyor; bazı sayfalar buna izin vermez, aynı işi yapan düz işlevlerle değiştirilir
t = (C / 'harita/basis/basis_transcoder.js').read_text(); i = t.index('var closureArgs=[humanName'); j = t.index('return createNamedFunction(humanName,invokerFn)}', i)
t = t[:i] + """var n=argCount-2;var invokerFn=function(...a){if(a.length!==n)throwBindingError('function '+humanName+' called with '+a.length+' arguments, expected '+n);var ds=needsDestructorStack?[]:null,w=[],k=[];if(isClassMethodFunc){w.push(argTypes[1].toWireType(ds,this));k.push(argTypes[1])}for(var q=0;q<n;++q){w.push(argTypes[q+2].toWireType(ds,a[q]));k.push(argTypes[q+2])}var rv=cppInvokerFunc(cppTargetFunc,...w);if(ds)runDestructors(ds);else for(var q=0;q<w.length;++q)if(k[q].destructorFunction!==null)k[q].destructorFunction(w[q]);if(returns)return argTypes[0].fromWireType(rv)};""" + t[j:]
i = t.index('var functionBody=`return function (obj, func, destructorsRef, args)'); j = t.index('var functionName=`methodCaller<', i)
t = t[:i] + """var invokerFunction=(obj,func,destructorsRef,args)=>{var o=0,v=[];for(var q=0;q<argCount;++q){v.push(types[q].readValueFromPointer(args+o));o+=types[q].argPackAdvance}var rv=kind===1?new func(...v):kind===0?func.call(obj,...v):func.call(...v);if(!retType.isVoid)return emval_returnValue(retType,destructorsRef,rv)};""" + t[j:]
(C / 'harita/basis/basis_transcoder.js').write_text(t)
govde = re.search(r'<body>(.*)</body>', h, re.S)[1].strip()
(C / 'index.html').write_text(f'''<title>İstanbul sürüş denemesi</title>
<meta name="claude:search" content="İstanbul sokaklarında serbest araba sürülen 3B tarayıcı oyununun görüntü denemesi. Klavye ya da dokunmatik direksiyon ve pedallarla mavi bir otomobil kullanılır; saat, hava, kamera ve kalite düğmeleri vardır. Gerçekçi ışık, ıslak yol yansımaları, gece lambaları. Driving game, open world, Istanbul.">
<style>
{(A / css).read_text()}
:root {{ padding: 0 !important; color-scheme: dark; }} body {{ margin: 0; font-size: 16px; }} #app {{ position: fixed; inset: 0; }}
</style>
{govde}
<script src="yukle.js"></script>
''')
T = [f for f in C.rglob('*') if f.is_file()]; print(len(T), 'dosya', round(sum(f.stat().st_size for f in T) / 1e6, 1), 'MB')
