// Yıldızname 2027 toplu sayım: dogancansk.com/visuals/yildizname/say
// Gelen gün, yıl ve şehir ayrı ayrı sayaçlara +1 yazılır. Kişi satırı, birleşik tarih, saat, IP ve ülke saklanmaz.
import SEHIR from './sehirler.json';
const BURC=['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'], sehir=new Set(SEHIR), EV='https://dogancansk.com';
const yanit=s=>new Response(null,{status:s,headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}}), tam=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b, iki=n=>String(n).padStart(2,'0');
export function oku(b){ // gövde -> artırılacak sayaçlar; geçersizse null
 if(!b||typeof b!=='object'||Array.isArray(b))return null;
 if('c' in b)return (b.c==='k'||b.c==='e')&&BURC.includes(b.b)?[['cins',b.b+'|'+b.c]]:null;
 if(!sehir.has(b.s))return null;const o=[['sehir',b.s]];
 if('g' in b||'a' in b||'y' in b){if(!tam(b.y,1930,new Date().getUTCFullYear())||!tam(b.a,1,12)||!tam(b.g,1,new Date(Date.UTC(b.y,b.a,0)).getUTCDate()))return null;o.push(['gun',iki(b.a)+'-'+iki(b.g)],['yil',String(b.y)])}
 return o}
export default {async fetch(r,env){
 if(new URL(r.url).pathname!=='/visuals/yildizname/say')return yanit(404);
 if(r.method!=='POST')return yanit(405);if(r.headers.get('origin')!==EV)return yanit(403);
 if(env.SINIR){try{if(!(await env.SINIR.limit({key:r.headers.get('cf-connecting-ip')||'yok'})).success)return yanit(429)}catch{}}
 let o=null;try{const t=await r.text();if(t.length<200)o=oku(JSON.parse(t))}catch{}if(!o)return yanit(400);
 try{await env.DB.batch(o.map(([t,a])=>env.DB.prepare('INSERT INTO toplam (tur,ad,n) VALUES (?,?,1) ON CONFLICT (tur,ad) DO UPDATE SET n=n+1').bind(t,a)))}catch{return yanit(500)}
 return yanit(204)}};
