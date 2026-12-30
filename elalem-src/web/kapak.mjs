// paylaşım kapakları (o/*.jpg) ve simgeler: Playwright ile çizilir. Yalnız içerik ya da çizim değişince çalıştır.
import fs from 'fs';import {createRequire} from 'module';const {chromium}=createRequire('/')(process.env.PW||'playwright');
import {sahne,karma,PALET} from './src/sahne.js';import {yuz} from './src/yuz.js';import {KAT,KATS} from './src/kat.js';
const D=JSON.parse(fs.readFileSync('src/davalar.json','utf8')),f=n=>'data:font/woff2;base64,'+fs.readFileSync('public/f/'+n).toString('base64'),kac=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const css=fs.readFileSync('stil.css','utf8').replace(/url\(f\/([\w-]+\.woff2)\)/g,(_,n)=>`url(${f(n)})`);
const LOGO=(await import('fs')).readFileSync('src/temel.js','utf8').match(/export const LOGO=`(.*?)`;/s)[1];
const res=(i,n)=>'data:image/svg+xml;base64,'+Buffer.from(sahne(i,n)).toString('base64');
const pul=(i,n,b,no,st)=>`<span class="pul" style="${st}"><img src="${res(i,n)}"><b>${b}</b><i>${no}</i></span>`;
const ek=`body{background:linear-gradient(150deg,#CFE3EE,#F3F1EE 48%,#F9D5C6)!important;min-height:0;width:1000px;height:525px;overflow:hidden;position:relative}.pul{position:absolute!important;filter:drop-shadow(0 18px 22px rgba(20,30,50,.28))}.k{position:absolute;left:452px;right:44px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:24px}.k h1{font-size:var(--b);letter-spacing:-.045em;line-height:1.02}.t{display:flex;gap:12px;align-items:center;font-weight:600;font-size:24px;color:#4B5261;letter-spacing:-.02em}.t .yuz{width:66px;height:66px;margin-right:-26px;box-shadow:0 0 0 4px #F3EEEB}.t span:last-child{margin-left:30px}.m{display:flex;align-items:center;gap:12px;font-weight:800;font-size:25px;letter-spacing:-.04em}.m svg{width:44px;height:44px}`;
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1000,height:525}});
const cek=async(ad,ic)=>{await p.setContent(`<style>${css}${ek}</style>${ic}`);await p.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode())]));await p.screenshot({path:'public/o/'+ad+'.jpg',type:'jpeg',quality:80});};
const M=`<div class="m">${LOGO}Elâlem Ne Der</div>`;
const yalniz=process.argv[2];
for(const d of D){if(yalniz&&d.i!==yalniz)continue;const u=d.t.length;await cek(d.i,`${pul(d.i,d.n,KATS[d.k].kisa,d.no,`width:340px;left:58px;top:46px;transform:rotate(${(karma(d.i)%7-3)*.9}deg)`)}<div class="k" style="--b:${u<26?66:u<40?56:48}px"><h1>${kac(d.t)}</h1><div class="t"><span class="yuz">${yuz(d.A[0],0)}</span>${d.B?`<span class="yuz">${yuz(d.B[0],1)}</span>`:''}<span>Sence kim haklı?</span></div>${M}</div>`);}
if(!yalniz){
 for(const k of KAT)await cek('_'+k.k,`${pul('yer-'+k.k,k.n,k.kisa,'yeni','width:340px;left:58px;top:46px;transform:rotate(-2deg)')}<div class="k" style="--b:60px"><h1>${k.ad}: yeni bir dava var</h1><div class="t"><span style="margin:0">Oku, haklıya mührü bas</span></div>${M}</div>`);
 const Y=[[-40,-60,-8],[196,-96,5],[430,-70,-4],[668,-100,7],[880,-40,-6],[-70,290,6],[860,300,8],[640,360,-5],[200,372,-7],[424,392,4]];const S=['ayni-hali','matkap-pazar','beyaz-elbise','kedi-besleme','ceyrek-gram','anahtar','musait-bir-yerde','gelin-arabasi','kahve-fali','tencere'].map(i=>D.find(d=>d.i===i)||D[7]);
 await cek('ana',Y.map(([x,y,a],i)=>pul(S[i].i,S[i].n,KATS[S[i].k].kisa,S[i].no,`width:200px;left:${x}px;top:${y}px;transform:rotate(${a}deg)`)).join('')+`<div style="position:absolute;inset:0;background:radial-gradient(ellipse 52% 40% at 50% 50%,#F6F3F0 62%,#F6F3F000)"></div><div style="position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:18px;text-align:center"><h1 style="font-size:74px;letter-spacing:-.055em;line-height:.95;width:560px">Her evin bir davası var</h1>${M}</div>`);
 fs.writeFileSync('public/g/ikon.svg',LOGO.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));
 const q=await b.newPage({viewport:{width:512,height:512}});await q.setContent(`<style>*{margin:0}svg{width:512px;height:512px;display:block}</style>${LOGO.replace('x="3" y="3" width="42" height="42" rx="9"','x="0" y="0" width="48" height="48"')}`);await q.screenshot({path:'public/g/ikon.png'});
}
await b.close();
