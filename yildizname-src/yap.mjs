// Yıldızname sayfasını derler: src/ -> ../yildizname/index.html   (npm install && node yap.mjs, sonra depo kökünde python3 seo-src/seo.py)
import fs from 'fs'; import {build} from 'esbuild'; import {geoOrthographic,geoPath} from 'd3-geo'; import {feature} from 'topojson-client'; import CT from './src/data.mjs';
const KARA='node_modules/world-atlas/land-110m.json', U='https://dogancansk.com/visuals/yildizname/', O='https://dogancansk.com/visuals/og/k/yildizname.jpg';
const veri={name:'veri',setup(b){b.onResolve({filter:/^(kara|sehirler)$/},a=>({path:a.path,namespace:'v'}));b.onLoad({filter:/.*/,namespace:'v'},a=>({contents:a.path==='kara'?fs.readFileSync(KARA,'utf8'):JSON.stringify(CT),loader:'json'}))}};
fs.writeFileSync('sayac/src/sehirler.json',JSON.stringify(CT.map(c=>c[0]))); // sayaç yalnız bu adları kabul eder
const r=await build({entryPoints:['src/ui.js'],bundle:true,minify:true,format:'iife',target:'es2021',charset:'utf8',write:false,plugins:[veri]}), js=r.outputFiles[0].text.replace(/<\/script/g,'<\\/script');
const TP=JSON.parse(fs.readFileSync(KARA)), yer=geoPath(geoOrthographic().scale(130).translate([260,222]).rotate([-30,-28]).clipAngle(90).precision(.5)).digits(1)(feature(TP,TP.objects.land));
const s=fs.readFileSync('src/sablon.html','utf8').replace('%N%',CT.length).replace('%KARA%',yer).replace('%JS%',()=>js), stil=s.match(/<style>([\s\S]*?)<\/style>/)[1], govde=s.slice(s.indexOf('</style>')+8).trim();
const yazi=[['Marcellus','marcellus','400'],['Albert Sans','albert-sans','100 900']].flatMap(([n,f,w])=>[['-ext','U+0100-0130,U+0132-02FF,U+1E00-1EFF,U+20A0-20CF'],['','U+0000-00FF,U+0131,U+2000-206F,U+2122']].map(([e,u])=>`@font-face{font-family:'${n}';font-weight:${w};font-display:swap;src:url(f/${f}${e}.woff2) format('woff2');unicode-range:${u}}`)).join('\n');
const ad='Yıldızname 2027', acik="Doğum gününü seç, beş soruyu yanıtla: gerçek gezegen konumlarıyla 2027'de yaşaman gereken şehri, uzak durman gerekeni ve üç yedeğini gör. 324 dünya şehri.";
const simge="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%231b2b94'/%3E%3Cpath transform='translate(5 5) scale(.917)' fill='%23ff6b47' d='M12 0l2.600 5.700L20.500 3.500l-2.200 5.900L24 12l-5.700 2.600 2.200 5.900-5.900-2.200L12 24l-2.600-5.700-5.900 2.200 2.200-5.900L0 12l5.700-2.600L3.500 3.500l5.900 2.200z'/%3E%3C/svg%3E";
fs.writeFileSync('../yildizname/index.html',`<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${ad}</title>
<meta name="description" content="${acik}">
<meta property="og:title" content="${ad}"><meta property="og:description" content="Yıldızlar 2027'de seni hangi şehre çağırıyor?"><meta property="og:type" content="website"><meta property="og:url" content="${U}"><meta property="og:image" content="${O}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1b2b94">
<link rel="icon" type="image/svg+xml" href="${simge}"><link rel="apple-touch-icon" href="simge-180.png">
<link rel="preload" href="f/marcellus.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="f/albert-sans.woff2" as="font" type="font/woff2" crossorigin>
<script data-goatcounter="https://dogancansk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<style>
${yazi}
:root{box-sizing:border-box;padding-top:env(safe-area-inset-top,0px)}[hidden]{display:none!important}
${stil.trim()}
</style>
</head>
<body>
${govde}
</body>
</html>
`);
console.log((fs.statSync('../yildizname/index.html').size/1024).toFixed(0)+' KB');
