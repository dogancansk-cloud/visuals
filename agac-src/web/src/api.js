// gercek sunucu ya da (onizlemede) tarayici ici deneme sunucusu
import {SORU} from './metin.js';
import {SUSLER,icineCek} from './sahne.js';
export class Hata extends Error{constructor(kod){super(kod);this.kod=kod;}}
export const CANLI=location.pathname.startsWith('/agac');
const TABAN='/agac/api/';
async function ist(yol,o={}){
  let r;try{r=await fetch(TABAN+yol,{method:o.m||'GET',headers:{...(o.b?{'content-type':'application/json'}:{}),...(o.k?{'x-anahtar':o.k}:{})},body:o.b?JSON.stringify(o.b):undefined,cache:'no-store'});}catch(_){throw new Hata('ag');}
  if(r.status===204)return null;if(r.status===404)throw new Hata('yok');if(r.status===429)throw new Hata('cok');if(r.status===422){const j=await r.json().catch(()=>({}));throw Object.assign(new Hata('kufur'),{yer:j.yer,i:j.i});}if(!r.ok)throw new Hata('gen');return r.json();
}
const gercek={
  kur:b=>ist('agac',{m:'POST',b}),
  getir:(id,k,n)=>ist('agac/'+id+(n!=null?'?n='+n:''),{k}),
  coz:(id,c)=>ist('agac/'+id+'/coz',{m:'POST',b:{c}}),
  as:(id,b)=>ist('agac/'+id+'/sus',{m:'POST',b}),
  kaldir:(id,i,k)=>ist('agac/'+id+'/sus/'+i,{m:'DELETE',k}),
  guncelle:(id,b,k)=>ist('agac/'+id,{m:'PATCH',b,k}),
  sil:(id,k)=>ist('agac/'+id,{m:'DELETE',k})
};
// --- deneme (onizleme): her sey bu tarayicida kalir
let D=null;const oku=()=>{if(D)return D;try{D=JSON.parse(localStorage.getItem('agac-deneme')||'null');}catch(_){}if(!D||D.v!==6)D={v:6,a:{}};if(!D.a.ornek)D.a.ornek=ornek();return D;};
const yaz=()=>{try{localStorage.setItem('agac-deneme',JSON.stringify(D));}catch(_){}};
const ADLAR=['Mert','Zeynep','Can','Ayşe','Deniz','Burak','Selin','Ege','Ece','Kerem','Naz','Arda'],YER=[[-1.1,1.55],[1.15,2.75],[.55,1.35],[-.95,3.55],[.15,4.55],[2.0,1.25],[-2.05,1.15],[.05,3.0],[-1.7,2.5],[1.0,3.95],[-.3,2.1],[-.3,5.4]],NOTLAR=['Yeni yılın kutlu olsun!','','Nice yıllara, hep böyle gül','','Bu yıl o tatile gidiyoruz','','','İyi ki varsın'];
const arkadas=(i,sus)=>{const [x,y]=icineCek(...YER[i%YER.length]);return {ad:ADLAR[i%ADLAR.length],sus,x,y,puan:[9,8,7,4,6,5,10,3,8,7,2,6][i%12],not:NOTLAR[i%NOTLAR.length]};};
function ornek(){ // 4 suslu ornek: 5. susu ziyaretci asar, isiklar yanar
  return {ad:'Elif',isik:'renkli',yandi:false,q:['gece','film','hayvan','bulusma','tatil','sarj','hediye','kar','mesaj','dilek'],c:[1,0,0,3,1,3,3,1,2,0],k:'x',s:['noelbaba','kartanesi','penguen','kurabiyeadam'].map((n,i)=>({i:i+1,...arkadas(i,n)})),n:4};
}
const bekle=ms=>new Promise(r=>setTimeout(r,ms));const rid=()=>Math.random().toString(36).slice(2,9);
const deneme={
  async kur(b){oku();await bekle(350);const id=rid(),k=rid()+rid();D.a[id]={ad:b.ad,isik:'renkli',yandi:false,q:b.s.map(x=>x[0]),c:b.s.map(x=>x[1]),k,s:[],n:0};yaz();return {id,k};},
  async getir(id,k,n){oku();const a=D.a[id];if(!a)throw new Hata('yok');if(n!=null&&n===a.n)return null;const sahip=!!k&&k===a.k;return {ad:a.ad,isik:a.isik,yandi:a.yandi,q:a.q,n:a.n,sahip,s:a.s.map(s=>({...s,not:sahip?s.not:undefined,c:sahip?s.c:undefined})),cv:sahip?a.c:undefined};},
  async coz(id,c){oku();await bekle(250);const a=D.a[id];if(!a)throw new Hata('yok');const d=a.c.map((v,i)=>v===c[i]?1:0);const p=d.reduce((x,y)=>x+y,0);return {p,d,c:a.c,j:'d.'+p+'.'+c.join('')};},
  async as(id,b){oku();await bekle(300);const a=D.a[id];if(!a)throw new Hata('yok');const s={i:++a.n,ad:b.ad,sus:b.sus,x:b.x,y:b.y,puan:+b.j.split('.')[1],c:[...b.j.split('.')[2]].map(Number),not:b.not||''};a.s.push(s);const yak=!a.yandi&&a.s.length>=5;if(yak)a.yandi=true;yaz();return {i:s.i,n:a.n,yandi:a.yandi};},
  async kaldir(id,i){oku();const a=D.a[id];a.s=a.s.filter(s=>s.i!==i);a.n++;yaz();return {n:a.n};},
  async guncelle(id,b){oku();Object.assign(D.a[id],b);D.a[id].n++;yaz();return {n:D.a[id].n};},
  async sil(id){oku();delete D.a[id];yaz();return {};},
  async denemeSusu(id){oku();const a=D.a[id],i=a.s.length,f=arkadas(i,SUSLER[(i*7+3)%SUSLER.length]);a.s.push({i:++a.n,...f,c:a.c.map((v,q)=>(q*7+i)%10<f.puan?v:(v+1)%4)});if(a.s.length>=5)a.yandi=true;yaz();}
};
export const API=CANLI?gercek:deneme;
const YIL=['gece','sofra','oyun','hediye','ikramiye','dilek','kar','karar','sayim','cam']; // yilbasi sorulari: her agacta en az 3 tane cikar
const karis=A=>{for(let i=A.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[A[i],A[j]]=[A[j],A[i]];}return A;};
export const soruSec=(haric=[],n=10)=>{const A=karis(Object.keys(SORU).filter(k=>!haric.includes(k+':6')));if(n<10)return A.slice(0,n).map(k=>k+':6');const y=A.filter(k=>YIL.includes(k)).slice(0,3);return karis(y.concat(A.filter(k=>!y.includes(k)).slice(0,n-y.length))).map(k=>k+':6');};
export {SUSLER};
