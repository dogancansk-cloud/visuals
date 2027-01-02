// dava ekranı: oku, mührü bas, elâlem ne demiş bak
import {$,$$,x,IK,MUHUR,iz,DAVA,BIZIM,ZIYARET,SAY,OY,oyYaz,oyN,cagir,ekle,resim,pul,bekle,az,yuzde,sayiYaz,bildir,KOK,depo,tohum} from './temel.js';
import {KATS,JURI} from './kat.js';import {yuz} from './yuz.js';import {renk,karma,rastgele} from './sahne.js';import {wa,kopyala,gorselPaylas,paylas} from './paylas.js';
export const TEPKI=['Aynen öyle','Yok artık','Dizi olur bundan','Ayıp etmiş'];
let sira=null;
const siraAl=()=>{if(!sira){let t=depo.al('tohum',0);if(!t){t=1+Math.floor(Math.random()*1e9);depo.koy('tohum',t);}const R=rastgele(t);sira=BIZIM.map(d=>[R(),d.i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);}return sira;};
export function siradaki(simdi,kat){
  const bos=i=>i!==simdi&&!OY[i],z=ZIYARET.filter(d=>bos(d.i)&&(!kat||d.k===kat)),l=siraAl().filter(i=>bos(i)&&(!kat||DAVA.get(i).k===kat));
  if(z.length&&Object.keys(OY).length%4===3)return z[0];
  const s=simdi&&DAVA.get(simdi);const i=(!kat&&s&&l.find(i=>DAVA.get(i).k!==s.k))||l[0];if(i)return DAVA.get(i);if(z[0])return z[0];return kat?siradaki(simdi):null;
}
const taraf=(d,h)=>{const t=d[h];return `<section class="taraf t${h}" data-t="${h==='A'?0:1}"><header><span class="yuz">${yuz(t[0],h==='A'?0:1)}</span><h2>${x(t[1]||'Anlatan')}</h2></header><p class="soz">${x(t[2])}</p>${d.B?`<button class="dg oyla" data-t="${h==='A'?0:1}">${IK.muhur}<span>${x(t[1])} haklı</span></button>`:''}</section>`;};
export async function davaSayfa(ek,id,kat){
  let d=DAVA.get(id);
  if(!d){const r=await cagir('dava/'+encodeURIComponent(id));if(r.ok&&r.v.i){ekle([r.v]);d=DAVA.get(id);if(r.v.say)SAY.set(id,r.v.say);}}
  if(!d){ek.innerHTML=`<div class="bos"><div class="bospul"></div><h1>Bu dava kaldırılmış</h1><p>Ya sahibi vazgeçti ya da kurallara uymadı.</p><a class="dg koyu" href="${KOK}/">Başka davaya bak</a></div>`;return 'Dava bulunamadı';}
  const P=renk(tohum(d)),K=KATS[d.k];document.body.style.setProperty('--ton',P.g[1]);document.body.style.setProperty('--ton2',P.g[0]);
  ek.innerHTML=`<article class="dava${d.B?'':' tek'}">
  <div class="gorsel"><img src="${resim(d)}" alt="">${pul(d,'buyuk')}<a class="yuv geri" href="${KOK}/${kat?'mahalle/'+kat:''}" aria-label="Geri dön">${IK.geri}</a><button class="yuv pay" aria-label="Davayı paylaş">${IK.paylas}</button></div>
  <div class="yaprak"><div class="tutamak"></div>
   <h1>${x(d.t)}</h1><p class="alt"><a href="${KOK}/mahalle/${d.k}">${IK.igne}${x(K.ad)}</a><span class="sayac"></span>${d.z?`<button class="sikayet">${IK.bayrak}Şikâyet et</button>`:''}</p>
   <div class="taraflar">${taraf(d,'A')}${d.B?taraf(d,'B'):''}</div>
   ${d.B?'':`<div class="ikili"><button class="dg koyu oyla" data-t="0">${IK.muhur}<span>Haklı</span></button><button class="dg oyla" data-t="1">${IK.muhur}<span>Haksız</span></button></div>`}
   <div class="sonuc" hidden></div>
  </div>
  <div class="altcubuk"><a class="yuv defterim" href="${KOK}/defter" aria-label="Defterim">${IK.defter}<b></b></a><button class="dg acik gec">Geç</button></div></article>`;
  const A=$('.dava',ek),say=()=>{const n=oyN(d.i);$('.sayac',ek).textContent=n?sayiYaz(n)+' oy':'İlk oyu sen ver';};say();rozet(ek);
  const gec=()=>{const n=siradaki(d.i,kat);if(n)git(`d/${n.i}${kat?'?yer='+kat:''}`);else{git('defter');bildir('Bütün davalara baktın. Yenileri yolda.');}};
  $('.gec',ek).onclick=gec;$('.pay',ek).onclick=()=>paylas(d);if($('.sikayet',ek))$('.sikayet',ek).onclick=()=>sikayet(d);
  if(OY[d.i]){muhurlu(A,d,OY[d.i][0],false);sonuc(A,d,OY[d.i][0],null,gec,false);cagir('say/'+d.i).then(r=>{if(r.ok&&r.v.say){SAY.set(d.i,r.v.say);sonuc(A,d,OY[d.i][0],r.v,gec,false);}});}
  let mesgul=false;const oyla=async t=>{
    if(mesgul||OY[d.i])return;mesgul=true;$$('.oyla',A).forEach(b=>b.disabled=true);
    const istek=cagir('oy',{d:d.i,t});await vur(A,d,t);const r=await istek;
    if(!r.ok&&r.s!==409){mesgul=false;$$('.iz',A).forEach(e=>e.remove());A.classList.remove('oylandi');$$('.taraf',A).forEach(e=>e.classList.remove('secili','solgun'));$$('.oyla',A).forEach(b=>b.disabled=false);bildir(r.s===429&&r.v&&r.v.neden==='ag'?'Bu davaya aynı internetten bugünlük yeterince oy verildi. Yarın dene.':r.s===429?'Biraz yavaş, mühür ısındı. Bir dakika sonra dene.':'Oyun gitmedi. Bağlantını kontrol edip tekrar bas.');return;}
    if(r.v.t===0||r.v.t===1)t=r.v.t;oyYaz(d.i,t);if(r.v.say)SAY.set(d.i,r.v.say);say();sonuc(A,d,t,r.v,gec,true);ucur(A,d);
  };
  $$('.oyla',A).forEach(b=>b.onclick=()=>oyla(+b.dataset.t));
  document.onkeydown=e=>{if(!A.isConnected){document.onkeydown=null;return;}if(e.target.closest('input,textarea,dialog')||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='ArrowLeft'){oyla(0);}else if(e.key==='ArrowRight'){if(OY[d.i])gec();else oyla(1);}};
  egil($('.buyuk',ek),$('.gorsel',ek));
  const o=siradaki(d.i,kat);if(o)setTimeout(()=>{new Image().src=resim(o);},400);
  return d.t;
}
export const rozet=k=>{const b=$('.defterim b',k);if(b){const n=Object.keys(OY).length;b.textContent=n||'';}};
const yazi=(d,t)=>d.B||t===0?'HAKLI':'HAKSIZ';
function muhurlu(A,d,t){const T=$$('.taraf',A),h=d.B?T[t]:T[0];h.insertAdjacentHTML('beforeend',iz(yazi(d,t),!d.B&&t===1));A.classList.add('oylandi');if(d.B){T[t].classList.add('secili');T[1-t].classList.add('solgun');}return h;}
// mühür: gelir, basar, iz bırakır, kalkar
async function vur(A,d,t){
  const h=d.B?$$('.taraf',A)[t]:$('.taraf',A);
  if(az.matches){muhurlu(A,d,t);return bekle(250);}
  const k0=h.getBoundingClientRect(),gor=k0.top<60||k0.bottom>innerHeight-70;if(gor){h.scrollIntoView({block:'center',behavior:'smooth'});await bekle(320);}
  const k=h.getBoundingClientRect(),m=document.createElement('div');m.className='muhur';m.innerHTML=MUHUR;document.body.append(m);
  const X=k.right-Math.min(k.width*.3,110)-65,Yy=k.bottom-150;m.style.left=X+'px';m.style.top=Yy+'px';
  await m.animate([{transform:'translate(70px,-240px) rotate(20deg) scale(1.2)',opacity:0},{transform:'translate(14px,-110px) rotate(9deg) scale(1.12)',opacity:1,offset:.55,easing:'cubic-bezier(.7,0,.9,.4)'},{transform:'translate(0,0) rotate(-4deg) scale(1)',opacity:1}],{duration:520,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'}).finished;
  try{navigator.vibrate&&navigator.vibrate(18);}catch(_){}
  muhurlu(A,d,t);h.animate([{transform:'translateY(0) rotate(0)'},{transform:'translateY(5px) rotate(-.5deg)'},{transform:'translateY(-1px) rotate(.2deg)'},{transform:'none'}],{duration:260});
  await m.animate([{transform:'rotate(-4deg) scale(1.04,.94)'},{transform:'rotate(-4deg) scale(1)'}],{duration:130,fill:'forwards'}).finished;
  m.animate([{transform:'rotate(-4deg)',opacity:1},{transform:'translate(50px,-190px) rotate(14deg) scale(1.1)',opacity:0}],{duration:420,easing:'cubic-bezier(.5,0,.8,.6)',fill:'forwards'}).finished.then(()=>m.remove());
  await bekle(180);
}
function ucur(A,d){ // pul deftere uçar
  const h=$('.defterim',A);if(!h)return;const hk=h.getBoundingClientRect();if(az.matches){rozet(A);return;}
  const w=document.createElement('div');w.className='ucan';w.innerHTML=pul(d);document.body.append(w);const X=innerWidth/2,Y=innerHeight*.42;
  w.animate([{transform:`translate(${X}px,${Y}px) translate(-50%,-50%) scale(.6) rotate(-8deg)`,opacity:0},{transform:`translate(${X}px,${Y-20}px) translate(-50%,-50%) scale(1) rotate(-3deg)`,opacity:1,offset:.25},{transform:`translate(${X}px,${Y-20}px) translate(-50%,-50%) scale(1) rotate(-3deg)`,opacity:1,offset:.5,easing:'cubic-bezier(.5,0,.8,.4)'},{transform:`translate(${hk.left+hk.width/2}px,${hk.top+hk.height/2}px) translate(-50%,-50%) scale(.14) rotate(16deg)`,opacity:.9}],{duration:1250,easing:'ease-out'}).finished.then(()=>{w.remove();rozet(A);h.animate([{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(1)'}],{duration:320});});
}
function sonuc(A,d,t,v,gec,canli){
  const [a,b]=SAY.get(d.i)||(t?[0,1]:[1,0]),n=a+b,ya=yuzde(a,b),yb=100-ya,s=$('.sonuc',A),ad=d.B?[d.A[1],d.B[1]]:['Haklı','Haksız'],cok=a===b?-1:a>b?0:1,J=d.Y&&JURI[d.Y[0]];
  const basi=n<=1?'İlk oyu sen verdin':cok<0?'Elâlem ikiye bölündü':d.B?`Elâleme göre ${ad[cok]} haklı`:cok?'Elâlem haksız buldu':'Elâlem haklı buldu';
  const acik=n<=1?'Elâlem henüz duymadı. Birine gönder, bakalım o ne diyecek.':cok<0?'Tam ortadan. Bir oy daha gelse terazi kayacak.':cok===t?'Sen de çoğunlukla aynı fikirdesin.':'Sen azınlıkta kaldın. Belki de bir tek sen anladın.';
  const tp=(v&&v.tp)||[0,0,0,0],bt=(v&&v.bt)||[];
  s.hidden=false;s.innerHTML=`<h2>${x(basi)}</h2><p class="aciklama">${acik}</p>
  <div class="terazi" role="img" aria-label="${x(ad[0])} yüzde ${ya}, ${x(ad[1])} yüzde ${yb}"><div class="ka" style="flex-basis:${canli?50:ya}%"></div><div class="kb"></div></div>
  <div class="oran"><span class="oa"><b>%${ya}</b>${x(ad[0])}</span><span class="on">${sayiYaz(n)} oy</span><span class="ob"><b>%${yb}</b>${x(ad[1])}</span></div>
  ${J?`<div class="yorum"><span class="yuz">${yuz(J[0],1)}</span><div><h3>${J[1]}</h3><p class="soz">${x(d.Y[1])}</p></div></div>`:''}
  <div class="tepkiler" role="group" aria-label="Tepkin">${TEPKI.map((m,i)=>`<button data-e="${i}" class="${bt.includes(i)?'on':''}">${m}${tp[i]?`<b>${sayiYaz(tp[i])}</b>`:''}</button>`).join('')}</div>
  <div class="paylasim"><h3>Bir de onlara sor</h3><div><a class="dg" target="_blank" rel="noopener" href="${x(wa(d))}">${IK.telefon}WhatsApp</a><button class="dg kopya">${IK.bag}Bağlantı</button><button class="dg resimp">${IK.resim}Görsel</button></div></div>`;
  if(canli)requestAnimationFrame(()=>requestAnimationFrame(()=>{$('.ka',s).style.flexBasis=ya+'%';}));
  $('.kopya',s).onclick=()=>kopyala(d);$('.resimp',s).onclick=e=>gorselPaylas(d,e.currentTarget);
  $$('.tepkiler button',s).forEach(b=>b.onclick=async()=>{const e=+b.dataset.e;b.disabled=true;const r=await cagir('tepki',{d:d.i,e});b.disabled=false;if(r.ok){$$('.tepkiler button',s).forEach((q,i)=>{q.className=r.v.bt.includes(i)?'on':'';q.innerHTML=TEPKI[i]+(r.v.tp[i]?`<b>${sayiYaz(r.v.tp[i])}</b>`:'');});}else bildir('Tepkin gitmedi, tekrar dene');});
  const g=$('.gec',A);g.className='dg koyu gec';g.innerHTML='Sıradaki dava'+IK.ileri;g.onclick=gec;
  if(canli)setTimeout(()=>{const k=s.getBoundingClientRect();if(k.top>innerHeight*.55)scrollTo({top:scrollY+k.top-innerHeight*.3,behavior:az.matches?'auto':'smooth'});},500);
}
export function egil(e,alan){if(!e||az.matches||!matchMedia('(hover:hover)').matches)return;alan.onpointermove=o=>{const k=e.getBoundingClientRect(),a=(o.clientX-k.left)/k.width-.5,b=(o.clientY-k.top)/k.height-.5;e.style.setProperty('--rx',(-b*9).toFixed(1)+'deg');e.style.setProperty('--ry',(a*12).toFixed(1)+'deg');e.style.setProperty('--sx',(50+a*90).toFixed(0)+'%');};alan.onpointerleave=()=>{e.style.setProperty('--rx','0deg');e.style.setProperty('--ry','0deg');};}
function sikayet(d){
  const k=$('#kutu'),N=[['kisisel','Gerçek kişi ya da telefon, adres var'],['kufur','Küfür, hakaret, aşağılama'],['siddet','Şiddet, taciz ya da tehlikeli bir durum'],['reklam','Reklam ya da anlamsız yazı']];
  k.innerHTML=`<h2>Bu davada ne var?</h2><div class="secim">${N.map(([a,b])=>`<button class="dg" data-n="${a}">${b}</button>`).join('')}</div><button class="dg acik kap">Vazgeç</button>`;k.showModal();$('.kap',k).onclick=()=>k.close();
  $$('[data-n]',k).forEach(b=>b.onclick=async()=>{const r=await cagir('sikayet',{d:d.i,n:b.dataset.n});k.close();bildir(r.ok?'Şikâyetin alındı, bakılacak':'Şikâyet gitmedi, tekrar dene');});
}
let git=()=>{};export const gitAyarla=f=>{git=f;};
