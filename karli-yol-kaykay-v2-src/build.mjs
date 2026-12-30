// node build.mjs            → out/karli-yol-2.html (tek dosyalık sürüm), out/parcali/ (claude.ai sayfası: veriler iki ayrı dosyada)
// node build.mjs site <dir> → <dir> (site sürümü: index.html, game.js, assets/)
import { build } from 'esbuild';
import fs from 'fs';
import path from 'path';
import { createHash } from 'crypto';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
process.chdir(here);
fs.mkdirSync('out', { recursive: true });
// the leaderboard and the live races are open (their rules stand in the database: kural-ky.json); ONLINE=0 builds the site without them
const OPEN = process.env.ONLINE !== '0';
const SITE = process.argv[2] === 'site' ? path.resolve(process.argv[3] || '../karli-yol-kaykay-v2') : null,
  AS = fs.existsSync('assets') ? 'assets' : '../karli-yol-kaykay-v2/assets';
await build({ entryPoints: ['src/main.js'], bundle: true, minify: !process.env.DEV, format: 'iife', outfile: 'out/game.js', target: 'es2022', legalComments: 'none' });
// the sign-in for the leaderboard: fetched only when a time is written
if (SITE && OPEN) await build({ entryPoints: ['src/signin.js'], bundle: true, minify: true, format: 'esm', outfile: 'out/giris.js', target: 'es2022', legalComments: 'eof' });
const js = fs.readFileSync('out/game.js', 'utf8').replaceAll('</script', '<\\/script'),
  page = fs.readFileSync('page.html', 'utf8'),
  ver = (b) => createHash('sha1').update(b).digest('hex').slice(0, 8);
// every file, the maps' own folders included (no/…, iz/…)
const files = fs
    .readdirSync(AS, { recursive: true })
    .map((f) => String(f).replaceAll('\\', '/'))
    .filter((f) => !f.split('/').some((p) => p.startsWith('.')) && fs.statSync(`${AS}/${f}`).isFile()),
  real = (f) => f.replace(/sk\.bin$/, 'sk.gz'); // sk.gz is published as sk.bin so no server unpacks it on the way
const fill = (o) =>
  page
    .replaceAll('<!--BACK-->', o.back || '')
    .replace('<!--GO-->', o.go || '')
    .replace('<!--GOIZ-->', o.goiz || '')
    .replace('<!--GONO-->', o.gono || '')
    .replace('<!--GOH3-->', o.goh3 || '')
    .replace(/<!--KAPALI.*?KAPALI-->/s, '') // a map being rebuilt: its card stays out (page.html), its address leads to the map choice (src/maps.js CLOSED)
    .replace('<!--GOFV-->', o.gofv || '')
    .replace('<!--LIC-->', o.lic || '')
    .replace('<!--TAB-->', o.tab || '')
    .replace('<!--SHARE-->', o.share || '')
    .replace('<!--LIVE-->', o.live || '')
    .replace('<!--SCRIPTS-->', () => o.scripts);
if (!SITE) {
  fs.writeFileSync(
    'dev.html',
    '<!doctype html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width">' +
      fill({ scripts: `<script>window.__dbgMode=+new URLSearchParams(location.search).get('dbg')</script><script src="out/game.js"></script>` }),
  );
  const A = {};
  for (const f of files) if (!f.startsWith('tel/')) A[real(f)] = fs.readFileSync(`${AS}/${f}`).toString('base64');
  const inner = fill({ scripts: `<script>window.__A=${JSON.stringify(A)}</script>\n<script>${js}</script>` });
  fs.mkdirSync('out/parcali', { recursive: true });
  const parts = [{}, {}],
    size = [0, 0];
  for (const f of Object.keys(A).sort((a, b) => A[b].length - A[a].length)) {
    const i = size[0] <= size[1] ? 0 : 1; // two halves of about the same size
    parts[i][f] = A[f];
    size[i] += A[f].length;
  }
  parts.forEach((p, i) => fs.writeFileSync(`out/parcali/veri-${i + 1}.js`, `window.__A=Object.assign(window.__A||{},${JSON.stringify(p)})`));
  fs.writeFileSync('out/parcali/oyun.js', js);
  fs.writeFileSync('out/parcali/sayfa.html', fill({ scripts: ['veri-1', 'veri-2', 'oyun'].map((n) => `<script src="${n}.js"></script>`).join('\n') }));
  fs.writeFileSync(
    'out/karli-yol-2.html',
    '<!doctype html>\n<html lang="tr">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n' + inner,
  );
  console.log('page MB', (inner.length / 1e6).toFixed(2), 'js KB', (js.length / 1e3) | 0);
} else {
  fs.mkdirSync(SITE + '/assets', { recursive: true });
  const F = {};
  for (const f of files) {
    const b = fs.readFileSync(`${AS}/${f}`),
      out = f.replace(/sk\.gz$/, 'sk.bin');
    if (path.resolve(AS, f) !== path.resolve(SITE, 'assets', out)) {
      fs.mkdirSync(path.dirname(`${SITE}/assets/${out}`), { recursive: true });
      fs.writeFileSync(`${SITE}/assets/${out}`, b);
    }
    F[real(f)] = { file: out, size: b.length, v: ver(b) };
  }
  fs.writeFileSync(SITE + '/game.js', js);
  if (OPEN) fs.copyFileSync('out/giris.js', SITE + '/giris.js');
  const url = 'https://dogancansk.com/visuals/karli-yol-kaykay-v2/',
    d =
      'Karlı dağ yollarında 3B kaykay oyunu: bilgisayarda klavyeyle, telefonda dokunarak. Üç harita: Norveç Hemsedal, alçak güneşli İzlanda Vatnaleið ve deniz kıyısındaki Batı Fiyortları. Asfalt tutar, kar kaydırır. Türkçe ve İngilizce.',
    t = 'Karlı Yol 2 · Snow Road 2';
  const head = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#7f9cba">
<meta name="description" content="${d}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="https://dogancansk.com/visuals/og/k/karli-yol-2-2.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%238fb4da'/%3E%3Cpath d='M0 24 11 8l7 9 4-5 10 12v1a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7z' fill='%23f4f8fc'/%3E%3Cpath d='M14 32l1.4-11h1.2L18 32z' fill='%23c4212d'/%3E%3C/svg%3E">
<link rel="apple-touch-icon" href="simge-180.png">
<link rel="manifest" href="manifest.webmanifest">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Karlı Yol 2">
<script data-goatcounter="https://dogancansk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script>document.documentElement.dataset.h=(q=>q.get("h")==="fv"&&!q.has("yapim")?"":q.get("h")||"")(new URLSearchParams(location.search))</script>
`;
  const kv = (n) => `${n}?v=${ver(fs.readFileSync(`${SITE}/${n}`))}`,
    poster = `<style>:root{--kapak:url(${kv('kapak-no.jpg')}) center/max(100vw,240vh) auto;--alt:linear-gradient(transparent 45%,rgba(22,34,46,.55))}html[data-h=iz]{--kapak:url(${kv('kapak-iz.jpg')}) center/max(100vw,240vh) auto}html[data-h=h3]{--kapak:url(${kv('kapak-h3.jpg')}) center/max(100vw,240vh) auto}html[data-h=fv]{--kapak:url(${kv('kapak-fv.jpg')}) center/max(100vw,240vh) auto}html[data-h=""] #load{visibility:hidden}#load{color:var(--ink);background:linear-gradient(90deg,rgba(22,34,46,.62),rgba(22,34,46,.20) 46%,transparent 66%),var(--alt),var(--kapak) #8fb4da}#load.out{background:var(--alt),var(--kapak)}#load .vback{position:absolute;left:max(4vw,16px);top:max(24px,env(safe-area-inset-top,0px))}#load .track{background:rgba(244,248,252,.35)}#maps{background:linear-gradient(rgba(22,34,46,.50),rgba(22,34,46,.74)),url(${kv('kapak-iz.jpg')}) center/cover #7f9cba}.map .shot.iz{background-image:url(${kv('kapak-iz.jpg')})}.map .shot.no{background-image:url(${kv('kapak-no.jpg')})}.map .shot.h3{background-image:url(${kv('kapak-h3.jpg')})}.map .shot.fv{background-image:url(${kv('kapak-fv.jpg')})}@media(hover:none) and (pointer:coarse){:root{--kapak:url(${kv('kapak-no-tel.jpg')}) center/auto 100%}html[data-h=iz]{--kapak:url(${kv('kapak-iz-tel.jpg')}) center/auto 100%}html[data-h=h3]{--kapak:url(${kv('kapak-h3-tel.jpg')}) center/auto 100%}html[data-h=fv]{--kapak:url(${kv('kapak-fv-tel.jpg')}) center/auto 100%}#load{background-color:#16222e}#maps{background:linear-gradient(rgba(22,34,46,.50),rgba(22,34,46,.74)),url(${kv('kapak-iz-tel.jpg')}) center/cover #16222e}.map .shot.iz{background-image:url(${kv('kapak-iz-tel.jpg')})}.map .shot.no{background-image:url(${kv('kapak-no-tel.jpg')})}.map .shot.h3{background-image:url(${kv('kapak-h3-tel.jpg')})}.map .shot.fv{background-image:url(${kv('kapak-fv-tel.jpg')})}}</style>\n`; // (phones: Safari paints its bar in the colour of what lies behind the picture)
  const p2 = fill({
    back: '<a class="vback" href="../?b=oyunlar" data-t="back">← Projeler</a>',
    go: ' data-goatcounter-click="karli-yol-2-basla" data-goatcounter-title="Karlı Yol 2: Başla"',
    goiz: ' data-goatcounter-click="karli-yol-2-izlanda" data-goatcounter-title="Karlı Yol 2: İzlanda"',
    gono: ' data-goatcounter-click="karli-yol-2-norvec" data-goatcounter-title="Karlı Yol 2: Norveç"',
    goh3: ' data-goatcounter-click="karli-yol-2-bati-fiyortlari" data-goatcounter-title="Karlı Yol 2: Batı Fiyortları"',
    gofv: ' data-goatcounter-click="karli-yol-2-aurland" data-goatcounter-title="Karlı Yol 2: Aurland Fv50"',
    lic: ' <a href="lisanslar.txt" style="color:inherit" data-t="lic">Lisanslar</a>',
    tab: ' data-goatcounter-click="karli-yol-2-tablo" data-goatcounter-title="Karlı Yol 2: Süre tablosu"',
    live: ' data-goatcounter-click="karli-yol-2-canli" data-goatcounter-title="Karlı Yol 2: Canlı yarış"',
    share: ' data-goatcounter-click="karli-yol-2-paylas" data-goatcounter-title="Karlı Yol 2: Arkadaşına gönder"',
    scripts: `<script>window.__F=${JSON.stringify(F)};${OPEN ? `window.__N="${kv('giris.js')}"` : ''}</script>\n<script src="game.js?v=${ver(js)}"></script>`,
  })
    .replace(/<title>.*?<\/title>/, `<title>${t}</title>`)
    .replace(/<meta name="claude:[^>]*>\n/g, '')
    .replace('<canvas id="c"', () => poster + '</head>\n<body>\n<canvas id="c"');
  fs.writeFileSync(SITE + '/index.html', head + p2 + '</body>\n</html>\n');
  // opened from a phone's home screen: no address bar, lying on its side
  fs.writeFileSync(
    SITE + '/manifest.webmanifest',
    JSON.stringify(
      {
        name: t,
        short_name: 'Karlı Yol 2',
        description: d,
        start_url: './',
        scope: './',
        display: 'fullscreen',
        orientation: 'landscape',
        background_color: '#16222e',
        theme_color: '#7f9cba',
        icons: [192, 512].map((n) => ({ src: `simge-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })),
      },
      null,
      2,
    ) + '\n',
  );
  console.log('site', SITE, 'MB', (Object.values(F).reduce((s, f) => s + f.size, 0) / 1e6).toFixed(1));
}
