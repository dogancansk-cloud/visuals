// ortak parçalar: adres, sunucu, tarayıcı deposu, pul resmi, simgeler
import D from './davalar.json';
import {sahne} from './sahne.js';
export const KOK=new URL(document.baseURI).pathname.replace(/\/$/,'');
export const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
export const x=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const bekle=ms=>new Promise(r=>setTimeout(r,ms));
export const az=matchMedia('(prefers-reduced-motion: reduce)');
export async function cagir(yol,govde,ek={}){
  try{const r=await fetch(KOK+'/api/'+yol,{method:govde===undefined?'GET':'POST',headers:{...(govde===undefined?{}:{'content-type':'application/json'}),...ek},body:govde===undefined?undefined:JSON.stringify(govde)});
    return {s:r.status,ok:r.ok,v:await r.json().catch(()=>({}))};}catch(_){return {s:0,ok:false,v:{}};}
}
export const depo={al(a,v){try{const t=localStorage.getItem('enk.'+a);return t===null?v:JSON.parse(t);}catch(_){return v;}},koy(a,v){try{localStorage.setItem('enk.'+a,JSON.stringify(v));}catch(_){}}};
// davalar: bizim yazdıklarımız + ziyaretçilerin açtıkları
export const DAVA=new Map(D.map(d=>[d.i,d]));export const BIZIM=D;export let ZIYARET=[];
export const SAY=new Map();export const OZET={toplam:0,geldi:false};
export function ekle(l){for(const d of l){d.z=1;if(!DAVA.has(d.i))DAVA.set(d.i,d);}}
export async function ozetAl(){const r=await cagir('ozet');if(!r.ok)return;for(const [i,a,b] of r.v.s||[])SAY.set(i,[a,b]);ekle(r.v.y||[]);ZIYARET=(r.v.y||[]).map(d=>DAVA.get(d.i));OZET.toplam=[...SAY.values()].reduce((t,[a,b])=>t+a+b,0);OZET.geldi=true;}
export const oyN=i=>{const s=SAY.get(i);return s?s[0]+s[1]:0;};
// oylar (bu cihazda)
export const OY=depo.al('oy',{});
export const oyYaz=(i,t)=>{OY[i]=[t,Date.now()];depo.koy('oy',OY);};
// pul resmi: bir kere çizilir, adresi saklanır
const RES=new Map();export const tohum=d=>d.g||d.i;
export function resim(d){const t=tohum(d),k=d.r?d.i:t+'|'+d.n;let u=RES.get(k);if(!u){u=d.r?KOK+'/g/pul/'+d.i+'.webp':URL.createObjectURL(new Blob([sahne(t,d.n,d.p)],{type:'image/svg+xml'}));RES.set(k,u);}return u;}
export const pulAd=d=>d.no?`<b>${x(KISA[d.k])}</b><i>${d.no}</i>`:`<b>${x(KISA[d.k])}</b><i>yeni</i>`;
import {KATS} from './kat.js';
const KISA=Object.fromEntries(Object.values(KATS).map(k=>[k.k,k.kisa]));
export const pul=(d,ek='',st='')=>`<span class="pul ${ek}"${st?` style="${st}"`:''}><img src="${resim(d)}" alt="" draggable="false">${pulAd(d)}</span>`;
const S=(d,k=2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const IK={
 ev:S('<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z"/>'),harita:S('<path d="M9 4L3 6.5V20l6-2.5 6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'),
 defter:S('<rect x="4" y="3.5" width="16" height="17" rx="2"/><path d="M9 3.5v17M13 8h3.5M13 12h3.5"/>'),arti:S('<path d="M12 5v14M5 12h14"/>',2.4),geri:S('<path d="M15 5l-7 7 7 7"/>',2.4),ileri:S('<path d="M5 12h14M13 6l6 6-6 6"/>',2.2),
 paylas:S('<path d="M12 15V4M8 7.5L12 3.5l4 4M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>'),kapat:S('<path d="M6 6l12 12M18 6L6 18"/>',2.4),igne:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2zm0 10.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z"/></svg>',
 muhur:S('<path d="M9.5 13.5c0-2.5-1.8-3.3-1.8-5.8a4.3 4.3 0 0 1 8.6 0c0 2.5-1.8 3.3-1.8 5.8M5 17v-1.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2V17zM5 20.5h14"/>'),bag:S('<path d="M10 14a4 4 0 0 0 5.7 0l3-3A4 4 0 0 0 13 5.3l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'),
 resim:S('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M4.5 17.5l5-4.5 3.5 3 3-2.5 4 3.5"/>'),bayrak:S('<path d="M6 21V4M6 5h11l-2.5 4L17 13H6"/>'),telefon:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.6 21.4l4.7-1.2A9.5 9.5 0 1 0 12 2.5zm-3.6 5c.3 0 .5 0 .7.5l.8 1.9c.1.2 0 .5-.1.7l-.7.9c.7 1.3 1.7 2.2 3.1 2.9l.9-1.1c.2-.2.4-.3.7-.2l1.9.9c.300.1.400.3.400.5 0 1.5-1.2 2.3-2.4 2.2-3.4-.4-6.5-3.5-7-6.8-.1-1.3.7-2.4 1.7-2.4z"/></svg>'
};
// marka: perdeyi aralayıp bakan komşu
export const LOGO=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="9" fill="#14171F"/><rect x="8" y="8" width="32" height="32" rx="4" fill="#F2A93B"/><g class="goz"><ellipse cx="19.5" cy="25" rx="4.6" ry="5.6" fill="#fff"/><ellipse cx="29" cy="25" rx="4.6" ry="5.6" fill="#fff"/><circle class="bebek" cx="20.5" cy="25.5" r="2.4" fill="#14171F"/><circle class="bebek" cx="30" cy="25.5" r="2.4" fill="#14171F"/></g><path d="M8 8h9q2 15-5 32H8z" fill="#CF2436"/><path d="M40 8h-9q-2 15 5 32h4z" fill="#CF2436"/><path d="M11.5 8q1 15-1.5 32M36.5 8q-1 15 1.5 32" stroke="#A11528" stroke-width="1.6" fill="none"/><rect x="6" y="6" width="36" height="4" rx="2" fill="#F4B63A"/></svg>`;
export const MUHUR=`<svg viewBox="0 0 160 190" aria-hidden="true"><defs><radialGradient id="mk" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#FF7A80"/><stop offset=".3" stop-color="#DB2338"/><stop offset="1" stop-color="#7E0B1D"/></radialGradient><linearGradient id="mt" x1="0" x2="1"><stop offset="0" stop-color="#8E0F23"/><stop offset=".35" stop-color="#E63A4B"/><stop offset="1" stop-color="#770A1B"/></linearGradient><linearGradient id="ma" x1="0" x2="1"><stop offset="0" stop-color="#B77814"/><stop offset=".4" stop-color="#FFDF8C"/><stop offset="1" stop-color="#A86A0E"/></linearGradient></defs><path d="M62 78Q70 104 50 122H110Q90 104 98 78Z" fill="url(#mt)"/><ellipse cx="80" cy="46" rx="40" ry="42" fill="url(#mk)"/><ellipse cx="66" cy="28" rx="13" ry="9" fill="#fff" opacity=".55" transform="rotate(-28 66 28)"/><path d="M22 146Q22 118 80 116T138 146V158Q138 178 80 180T22 158Z" fill="url(#mt)"/><ellipse cx="80" cy="140" rx="52" ry="19" fill="#E63A4B" opacity=".55"/><path d="M22 156Q24 172 80 174T138 156V164Q136 182 80 184T22 164Z" fill="url(#ma)"/></svg>`;
export const iz=(yazi,ters=0)=>{const g=new Date().toLocaleDateString('tr-TR',{day:'2-digit',month:'2-digit',year:'numeric'});return `<svg class="iz${ters?' ters':''}" viewBox="0 0 220 120" aria-hidden="true"><defs><path id="ust" d="M16 60a44 44 0 0 1 88 0"/><path id="altt" d="M12 60a48 48 0 0 0 96 0"/></defs><g fill="none" stroke="currentColor"><circle cx="60" cy="60" r="55" stroke-width="3.5"/><circle cx="60" cy="60" r="35" stroke-width="2"/><path d="M118 38q12-9 24 0t24 0 24 0 24 0M118 52q12-9 24 0t24 0 24 0 24 0M118 66q12-9 24 0t24 0 24 0 24 0M118 80q12-9 24 0t24 0 24 0 24 0" stroke-width="3" opacity=".75"/></g><g fill="currentColor" font-family="Onest,sans-serif" font-weight="800" text-anchor="middle"><text font-size="10.5" letter-spacing="1.5"><textPath href="#ust" startOffset="50%">ELÂLEM NE DER</textPath></text><text font-size="9.5" letter-spacing="1"><textPath href="#altt" startOffset="50%">${g}</textPath></text><text x="60" y="${yazi.length>5?65:66}" font-size="${yazi.length>5?15.5:19}">${yazi}</text></g></svg>`;};
export const sayiYaz=n=>n.toLocaleString('tr-TR');
export const yuzde=(a,b)=>{const t=a+b;return t?Math.round(a/t*100):50;};
let bz;export function bildir(m){const b=$('#bildir');b.textContent=m;b.classList.add('ac');clearTimeout(bz);bz=setTimeout(()=>b.classList.remove('ac'),3200);}
