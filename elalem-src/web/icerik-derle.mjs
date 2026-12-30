// icerik/*.txt -> src/davalar.json  (biçim hataları burada yakalanır)
import fs from 'fs';import {KATS,JURI} from './src/kat.js';import {NESNELER,sahne} from './src/sahne.js';import {YUZLER} from './src/yuz.js';
const D=[],hata=[];
for(const n of NESNELER)for(let i=0;i<24;i++)try{if(/undefined|NaN/.test(sahne('dene'+i,n)))throw Error('undefined/NaN');}catch(e){hata.push('çizim bozuk: '+n+' '+e.message);break;}
let k='',d=null;
for(const f of fs.readdirSync('icerik').filter(x=>x.endsWith('.txt')).sort())for(const s0 of fs.readFileSync('icerik/'+f,'utf8').split('\n')){
  const s=s0.trim();if(!s)continue;
  if(s.startsWith('# ')){k=s.slice(2).trim();if(!KATS[k])hata.push('yer yok: '+k);continue;}
  const b=s.split(' | ');if(b.length===3){d={i:b[0].trim(),k,n:b[1].trim(),t:b[2].trim()};D.push(d);if(!NESNELER.includes(d.n))hata.push(d.i+': nesne yok '+d.n);continue;}
  const m=/^([ABY]) ([^:]+): (.+)$/.exec(s);if(!m||!d){hata.push('satır anlaşılmadı: '+s.slice(0,60));continue;}
  if(m[1]==='Y'){if(!JURI[m[2]])hata.push(d.i+': jüri yok '+m[2]);d.Y=[m[2],m[3]];}
  else{const [y,ad]=m[2].split(';');if(!YUZLER.includes(y))hata.push(d.i+': yüz yok '+y);d[m[1]]=[y,ad||'',m[3]];}
}
const g=new Set();for(const x of D){if(g.has(x.i))hata.push('iki kere: '+x.i);g.add(x.i);if(!/^[a-z0-9-]{3,40}$/.test(x.i))hata.push('kimlik: '+x.i);if(!x.A||!x.Y)hata.push('eksik: '+x.i);if(x.B&&x.A[1].toLocaleLowerCase('tr')===x.B[1].toLocaleLowerCase('tr'))hata.push('iki tarafın adı aynı: '+x.i);if(x.t.length>62)hata.push('başlık uzun: '+x.t);}
// numara: konular karışık dağılsın diye sırayla yerlerden birer tane
const y=Object.keys(KATS).map(k=>D.filter(x=>x.k===k)),S=[];for(let j=0;j<Math.max(...y.map(a=>a.length));j++)for(const a of y)if(a[j])S.push(a[j]);
// numaralar kalıcıdır: numara.json'da olan aynı kalır, yeni dava sona eklenir
const N=fs.existsSync('numara.json')?JSON.parse(fs.readFileSync('numara.json','utf8')):{};let en=Math.max(0,...Object.values(N));for(const x of S)x.no=N[x.i]??=++en;fs.writeFileSync('numara.json',JSON.stringify(N));
// public/g/pul/<kimlik>.webp varsa kod çizimi yerine o resim kullanılır (5:6 dik)
for(const x of S)if(fs.existsSync('public/g/pul/'+x.i+'.webp'))x.r=1;
if(hata.length){console.error(hata.join('\n'));process.exit(1);}
fs.writeFileSync('src/davalar.json',JSON.stringify(S));console.log(S.length+' dava, '+S.filter(x=>x.B).length+' iki taraflı');
