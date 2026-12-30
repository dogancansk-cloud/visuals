// yol gösterici + meydan (ana sayfa)
import {$,$$,x,KOK,IK,LOGO,DAVA,BIZIM,ZIYARET,SAY,OY,OZET,ozetAl,oyN,pul,resim,az,sayiYaz} from './temel.js';
import {KAT,KATS,JURI} from './kat.js';import {yuz} from './yuz.js';import {karma,renk} from './sahne.js';import {kure} from './kure.js';
import {davaSayfa,gitAyarla,siradaki,egil} from './davasayfa.js';import {haritaSayfa} from './harita.js';import {defterSayfa} from './defter.js';import {acSayfa} from './ac.js';import {kurallarSayfa,yonetSayfa} from './sayfalar.js';
const ek=$('#ekran');let ozet=null,nav=0;
const gunun=()=>{const l=BIZIM.filter(d=>d.B),g=Math.floor((Date.now()+108e5)/864e5);return l[(g*37+11)%l.length];};
const oyMetni=d=>{const n=oyN(d.i);return n?sayiYaz(n)+' oy':'İlk oy senin';};
const kart=d=>`<a class="kart" href="${KOK}/d/${d.i}"><span class="kr"><img src="${resim(d)}" alt="" loading="lazy"></span><h3>${x(d.t)}</h3><p><span>${IK.igne}${x(KATS[d.k].kisa)}</span><span>${OY[d.i]?'Baktın':oyMetni(d)}</span></p></a>`;
const raf=(bas,l,git)=>l.length?`<section class="raf"><header><h2>${bas}</h2>${git?`<a href="${KOK}/${git}">Hepsi</a>`:''}</header><div class="kay">${l.map(kart).join('')}</div></section>`:'';
function meydan(){
  const G=gunun(),P=renk(G.i),bak=Object.keys(OY).length,say=[...SAY].filter(([i,[a,b]])=>DAVA.has(i)&&a+b>=10),iki=say.map(([i,[a,b]])=>[Math.abs(a-b)/(a+b),i]).sort((p,q)=>p[0]-q[0]).filter(q=>q[0]<.24).slice(0,8).map(q=>DAVA.get(q[1]));
  const cok=[...SAY].filter(([i])=>DAVA.has(i)).sort((p,q)=>q[1][0]+q[1][1]-p[1][0]-p[1][1]).slice(0,4).map(([i])=>DAVA.get(i)),g=Math.floor(Date.now()/864e5),kar=[...BIZIM].sort((a,b)=>karma(a.i+g)-karma(b.i+g)).filter(d=>!cok.includes(d)&&d!==G),kon=[...cok,...kar.filter(d=>!OY[d.i])].slice(0,10);
  ek.innerHTML=`<div class="meydan"><section class="acilis"><div class="sozler"><h1>Her evin bir davası var</h1><p>Düğün, ofis, kardeş, komşu, hesap. İki tarafı da oku, haklıya mührü bas, elâlem ne demiş gör.</p><div class="ikidg"><a class="dg koyu basla" href="${KOK}/d/${(siradaki(null)||G).i}">${bak?'Kaldığın yerden devam et':'Oy vermeye başla'}</a><a class="dg acik" href="${KOK}/ac">Kendi davanı aç</a></div><p class="toplam"></p></div><div class="kure" aria-hidden="true"></div></section>
  <a class="gunun" style="--g1:${P.g[0]};--g2:${P.g[1]}" href="${KOK}/d/${G.i}"><img src="${resim(G)}" alt=""><span class="yelpaze" aria-hidden="true">${pul(kar[0])}${pul(kar[1])}${pul(G)}</span><div><h2>Günün davası</h2><p>${x(G.t)}</p><span class="ok">${IK.ileri}</span></div></a>
  <div class="raflar"></div>
  <section class="juri"><header><h2>Mahallenin jürisi</h2></header><p>Oy verdikten sonra bir de onlar konuşur.</p><div>${Object.values(JURI).map(j=>`<figure><span class="yuz">${yuz(j[0],1)}</span><figcaption><b>${j[1]}</b>${j[2]}</figcaption></figure>`).join('')}</div></section>
  <footer><p>Numaralı davalar kurgudur, gerçek kişilerle ilgisi yoktur.</p><a href="${KOK}/kurallar">Kurallar ve gizlilik</a></footer></div>`;
  const dol=()=>{const r=$('.raflar',ek);if(!r)return;r.innerHTML=raf('Mahallede konuşulanlar',kon,'mahalle')+raf('Yeni açılan davalar',ZIYARET.slice(0,10))+raf('Elâlem ikiye bölündü',iki)+`<section class="raf"><header><h2>Yerine göre</h2></header><div class="yerler">${KAT.map(k=>`<a href="${KOK}/mahalle/${k.k}"><img src="${resim({i:'yer-'+k.k,n:k.n})}" alt="" loading="lazy"><b>${x(k.ad)}</b></a>`).join('')}</div></section>`;$('.toplam',ek).textContent=OZET.toplam>49?`Bugüne kadar ${sayiYaz(OZET.toplam)} mühür basıldı`:'';};
  dol();kure($('.kure',ek),[G,...kar],i=>git('d/'+i));return '';
}
const YOL={'':meydan,d:(e,a)=>davaSayfa(e,a,new URLSearchParams(location.search).get('yer')),mahalle:haritaSayfa,defter:defterSayfa,ac:acSayfa,kurallar:kurallarSayfa,yonet:yonetSayfa};
const parca=()=>location.pathname.slice(KOK.length).split('/').filter(Boolean).map(decodeURIComponent);
async function ciz(geri){
  const [s='',a]=parca(),f=YOL[s]||meydan,n=++nav;document.body.className='s-'+(s||'meydan');document.body.style.removeProperty('--ton');
  $$('[data-s]').forEach(e=>{const o=e.dataset.s===(s==='d'?'':s);e.classList.toggle('on',o);o?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current');});
  if(s==='yonet'||s==='mahalle'||s==='defter')await Promise.race([ozet,new Promise(r=>setTimeout(r,1200))]);if(n!==nav)return;
  if(!geri)scrollTo(0,0);const ad=await f(ek,a,git);if(n!==nav)return;document.title=ad?ad+' | Elâlem Ne Der':'Elâlem Ne Der: Her evin bir davası var';if(!geri)scrollTo(0,0);
}
let ilk=true;const sayac=()=>{if(ilk){ilk=false;return;}if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:location.pathname});};
export function git(y){history.pushState({},'',KOK+'/'+y);gec();}
function gec(){const c=()=>ciz(false);sayac();if(document.startViewTransition&&!az.matches)document.startViewTransition(c);else c();}
gitAyarla(git);
addEventListener('popstate',()=>ciz(true));
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.button||a.target)return;const u=new URL(a.href);if(u.origin!==location.origin||!(u.pathname+'/').startsWith(KOK+'/')||/\.\w+$/.test(u.pathname))return;e.preventDefault();git(u.pathname.slice(KOK.length+1)+u.search);});
$$('.logo').forEach(l=>{l.innerHTML=LOGO+'<span>Elâlem Ne Der</span>';});$$('[data-ik]').forEach(b=>b.insertAdjacentHTML('afterbegin',IK[b.dataset.ik]));
addEventListener('pointermove',e=>{const g=$('.ust .logo svg');if(!g||az.matches)return;const k=g.getBoundingClientRect(),a=Math.atan2(e.clientY-k.top-k.height/2,e.clientX-k.left-k.width/2);g.style.setProperty('--gx',(Math.cos(a)*2.2).toFixed(2)+'px');g.style.setProperty('--gy',(Math.sin(a)*2.6).toFixed(2)+'px');},{passive:true});
ozet=ozetAl().then(()=>{if(OZET.geldi&&!parca().length&&scrollY<40)meydan();});
ciz(true);
