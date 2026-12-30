// app.js ve stil.css'i iceriginden cikan adla kopyalar (app.1a2b3c4d.js). Yeni sayfa hicbir zaman eski dosyayi acmaz.
import {readFileSync as o,writeFileSync as y} from 'fs';import {createHash} from 'crypto';
const D='worker/dist/elalem/';let h=o(D+'index.html','utf8'),b=o('worker/_headers','utf8').trimEnd()+'\n';
for(const [ad,uz] of [['app','js'],['stil','css']]){
  const v=o(D+ad+'.'+uz),yeni=`${ad}.${createHash('sha256').update(v).digest('hex').slice(0,8)}.${uz}`,ara=new RegExp(`${ad}\\.${uz}(\\?v=\\d+)?"`);
  if(!ara.test(h))throw Error(ad+' sayfada yok');
  y(D+yeni,v);h=h.replace(ara,yeni+'"');b+=`/elalem/${yeni}\n  Cache-Control: public, max-age=31536000, immutable\n`;
}
y(D+'index.html',h);y('worker/dist/_headers',b);
