import {Sahne,META,SUSLER,ISIKLAR,GOKY} from './sahne.js';
import {T,TUR,soruMetni,SUS_ADI,koy} from './metin.js';
import {API,CANLI,soruSec,Hata} from './api.js';
import {Alan,kucuk} from './alan.js';
import {ses,can,puf,tok,arpej,NOTA,cevir,duduk,gum,vuus} from './ses.js';
const $=s=>document.querySelector(s),kac=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dp={al:k=>{try{return JSON.parse(localStorage.getItem('agac:'+k));}catch(_){return null;}},koy:(k,v)=>{try{v==null?localStorage.removeItem('agac:'+k):localStorage.setItem('agac:'+k,JSON.stringify(v));}catch(_){}}};
const az=matchMedia('(prefers-reduced-motion: reduce)').matches,uyu=ms=>new Promise(r=>setTimeout(r,ms)),bitsin=(an,ms)=>Promise.race([an.finished.catch(()=>{}),uyu(ms+90)]),kis=(v,a,b)=>Math.max(a,Math.min(b,v));
let dil=dp.al('dil')||(/[?&]dil=en/.test(location.search)?'en':/[?&]dil=tr/.test(location.search)?'tr':(navigator.language||'tr').toLowerCase().startsWith('tr')?'tr':'en');
let t=T[dil];const di=()=>dil==='en'?1:0;
let S,D={ekran:'',id:null,k:null,ag:null};const E=$('#ekran'),HEDEF=5;const srm=SURUM?'?v='+SURUM:'';
const IK={paylas:'<svg viewBox="0 0 24 24"><path d="M12 3v12M7.500 7.200 12 3l4.500 4.200M5 12v6.500A2.500 2.500 0 0 0 7.500 21h9a2.500 2.500 0 0 0 2.500-2.500V12"/></svg>',ses:'<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',sus:'<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',geri:'<svg viewBox="0 0 24 24"><path d="M14.500 5.500 8 12l6.500 6.500"/></svg>',
 kutu:'<svg viewBox="0 0 24 24"><path d="M4 10h16v9.500H4zM3 6.500h18V10H3zM12 6.500v13M12 6.500C10 2 5.500 3.500 7.500 6.500M12 6.500c2-4.500 6.500-3 4.500 0"/></svg>',resim:'<svg viewBox="0 0 24 24"><rect x="4" y="3.500" width="16" height="17" rx="3"/><path d="M4 16l4.500-4.500 4 4 2.500-2.500 5 4.500"/><circle cx="15" cy="8.500" r="1.300"/></svg>',ayar:'<svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/></svg>',cevir:'<svg viewBox="0 0 24 24"><path d="M4 9a8 8 0 0 1 14-3l2 2.500M20 4v4.500h-4.500M20 15a8 8 0 0 1-14 3l-2-2.500M4 20v-4.500h4.500"/></svg>',muhur:'<svg viewBox="0 0 24 24"><path d="M9 12.500C9 10 8 9 8 7a4 4 0 0 1 8 0c0 2-1 3-1 5.500h3a2 2 0 0 1 2 2V17H4v-2.500a2 2 0 0 1 2-2zM5.500 20.500h13"/></svg>'};
const RENK=[['#e4123f','#a90a2f'],['#0a8a4e','#066238'],['#2450f0','#1735b4'],['#8a22e0','#6214a8'],['#d6410a','#a02e04'],['#d81b72','#a01053'],['#007f8c','#005963']];
const ALTIN=['#ff3347','#ffb91f','#1fdc78','#3f95ff','#ff5cc0'];
// ---- ziyaret sayaci (yalniz canli sitede; agac kimligi gonderilmez)
if(CANLI){window.goatcounter={path:()=>/^\/agac\/?$/.test(location.pathname)?'/agac/':'/agac/arkadas',referrer:r=>String(r||'').replace(/(\/agac\/).*$/,'$1'),title:()=>/^\/agac\/?$/.test(location.pathname)?'Yılbaşı ağacım':'Yılbaşı ağacım: arkadaş ağacı'};const g=document.createElement('script');g.async=true;g.dataset.goatcounter='https://dogancansk.goatcounter.com/count';g.src='https://gc.zgo.at/count.js';document.head.append(g);}
const sayac=(p,b)=>{try{CANLI&&window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:p,title:b,event:true});}catch(_){}};
// ---- metin bulaniktan gelir
const bl=(m,b=0)=>kac(m).split(/(\s+)/).map((w,i)=>/^\s*$/.test(w)?w:`<span class="bl" style="--i:${b+i/2}">${w}</span>`).join('');
const degis=async(el,m)=>{if(!el||el.dataset.m===m)return;el.dataset.m=m;if(!az&&el.textContent&&el.animate){const a=el.animate([{filter:'blur(0)',opacity:1},{filter:'blur(9px)',opacity:0}],{duration:150});await bitsin(a,150);}el.innerHTML=bl(m);};
// ---- ampul dizisi
function tel(d,no,n=10){const w=n*36;let s='',P='';for(let i=0;i<n;i++){const x=18+i*36;P+=(i?` Q ${x-18} 17 ${x} 8`:`M ${x-18} 3 Q ${x-9} 10 ${x} 8`);}P+=` Q ${w-6} 10 ${w} 3`;
  for(let i=0;i<n;i++){const x=18+i*36,a=d[i];s+=`<g class="amp ${a===1?'yan':a===0?'son':''} ${i===no?'sim':''}" style="--r:${ALTIN[i%5]};--i:${i}" transform="translate(${x} 9)"><circle class="ha" cy="13" r="15"/><path class="go" d="M0 3.500c5 0 7.600 4.600 7.600 9.400C7.600 19 3.200 24 0 25.500-3.200 24-7.600 19-7.600 12.900-7.600 8.100-5 3.500 0 3.500z"/><rect x="-3.600" y="-1.500" width="7.200" height="6.200" rx="1.800" class="du"/><path d="M-3 11c.3-2 1.200-3.200 2.200-3.700" fill="none" stroke="#fff" stroke-width="1.700" stroke-linecap="round" opacity=".85"/></g>`;}
  return `<svg class="tel" viewBox="0 0 ${w} 46" aria-hidden="true"><path class="ip" d="${P}"/>${s}</svg>`;}
const odulSatir=(k,m)=>`<div class="odul">${tel(Array.from({length:HEDEF},(_,i)=>i<k?1:undefined),k,HEDEF)}<span>${kac(m)}</span></div>`;
// ---- ust baslik
let bsM='';function baslik(a,b=''){const e=$('#baslik');$('#ust').classList.toggle('bos',!a);if(a!==bsM){bsM=a;e.classList.toggle('uzun',[...a].length>25);degis(e,a);}degis($('#altbaslik'),b);$('#altbaslik').hidden=!b;}
const basTr=()=>{document.documentElement.lang=dil;$('#dil').textContent=dil==='tr'?'EN':'TR';$('#dil').setAttribute('aria-label',t.dilAd);sesD();};
const sesD=()=>{const b=$('#ses');b.innerHTML=ses.acik?IK.ses:IK.sus;b.setAttribute('aria-label',ses.acik?t.sesKapat:t.sesAc);b.setAttribute('aria-pressed',ses.acik);};
let tz;function bildir(m,ms=2600){const e=$('#bildir');e.textContent=m;e.classList.add('ac');clearTimeout(tz);tz=setTimeout(()=>e.classList.remove('ac'),ms);}
const hataM=e=>e instanceof Hata?(e.kod==='ag'?t.h_ag:e.kod==='cok'?t.h_cok:t.h_gen):t.h_gen;
const link=(id=D.id)=>CANLI?location.origin+'/agac/'+id:location.href.split('#')[0]+'#'+id,adres=()=>CANLI?'dogancansk.com/agac/'+D.id:'dogancansk.com/agac';
const say=n=>n===0?t.sus0:n===1?t.sus1:koy(t.susN,'',{n});
async function mesgul(b,f){if(b.disabled)return;b.disabled=true;b.classList.add('mes');try{return await f();}catch(e){console.warn(e);bildir(hataM(e),4200);}finally{b.disabled=false;b.classList.remove('mes');}}
// ================= yerlesim
const genis=()=>innerWidth>=900||(innerWidth>=600&&innerHeight<=520);
let yer={tip:'gok',kart:null};const simdi=()=>E.lastElementChild; // yeni ekran her zaman sonda, cikanlar onunde
function olc(an){if(!S)return;const W=innerWidth,H=innerHeight;S.boyut(W,H);const ub=$('#ust').classList.contains('bos')?64:$('#ust').getBoundingClientRect().bottom+4;
  if(yer.tip==='gok'){const g=simdi()&&simdi().querySelector('.gokyer');let a={ust:70,alt:H*.56,sol:14,sag:W-14};if(g){const r=g.getBoundingClientRect();a={ust:r.top,alt:r.bottom,sol:r.left,sag:r.right};}S.bakGok(a,an);return;}
  const k=simdi()&&simdi().querySelector('.kart:not(.gidiyor)'),kh=k?k.offsetHeight:0,kw=k?k.offsetWidth:0;const tr=S.tr.ac;
  const sg=k?W-kw-Math.max(32,W*.05)-6:W,bh=$('#ust').classList.contains('bos')?0:$('#baslik').getBoundingClientRect().right;
  const a=genis()?{ust:bh>sg/2-H*.09?Math.max(ub-8,H*.05):Math.max(26,H*.05),alt:H-Math.max(24,H*.05),sol:0,sag:sg}:{ust:ub,alt:H-(k?kh+22:14),sol:0,sag:W};
  S.bak(a,an,tr?{en:7.7,ust:7.9}:yer.oy||{});
}
// eski ekran cikar, yenisi girer
function koyE(html,{tip='yer',oy=null,sinif='',cik='dus'}={}){
  const ye=document.createElement('section');ye.className='ek '+tip+' '+sinif;ye.innerHTML=html;yer={tip,oy};
  for(const es of [...E.children]){if(es.classList.contains('gidiyor')&&!es.dataset.yok)continue;es.classList.add('gidiyor');es.querySelectorAll('.kart').forEach(k=>k.classList.add('gidiyor'));es.inert=true;if(az||!es.animate||es.dataset.yok)es.remove();else bitsin(es.animate(cik==='yuksel'?[{opacity:1},{opacity:0,transform:'translateY(-60px)',filter:'blur(8px)'}]:[{opacity:1},{opacity:0,transform:'translateY(46px) scale(.96)',filter:'blur(7px)'}],{duration:230,easing:'ease-in',fill:'forwards'}),230).then(()=>es.remove());}
  E.append(ye);$('#ust').dataset.tip=tip;olc();return ye;
}
// Instagram, TikTok gibi uygulamalarin ic tarayicisi: sahiplik anahtari orada kalir
const icTar=/Instagram|FBAN|FBAV|FB_IAB|TikTok|musical_ly|Bytedance|Snapchat|Line\//i.test(navigator.userAgent);
const dug=(e,m,c='sari',ek='')=>`<button class="${c}" data-e="${e}" ${ek}>${m}</button>`;
function git(e,...a){const onc=D.ekran;D.ekran=e;if(e!=='yer')S.tut(null);if(!['tahmin','isim'].includes(e))S.tren(false);if(e!=='giris'&&onc==='giris')S.kureDagit();skKapat(true);document.body.dataset.ekran=e;return EK[e](...a);}
// ================= ekranlar
let kz;
const EK={
 giris(){D.id=null;D.ag=null;durNobet();const b=dp.al('benim');baslik('');S.temaSec('giris');S.kureGoster(true,'kure');clearInterval(kz);const M=['kure','agac','yildiz','kalp'];let i=0;kz=setInterval(()=>{if(D.ekran!=='giris'){clearInterval(kz);return;}if(!document.hidden){S.kureGoster(true,M[++i%4]);vuus(.03);}},az?12000:5600);
  koyE(`<div class="gokyer"></div><div class="blok"><h1>${bl(t.g_b)}</h1><p class="gir" style="--i:5">${t.g_p}</p><form id="fad" class="gir" style="--i:7" novalidate><input id="ad" maxlength="20" autocomplete="given-name" enterkeyhint="go" aria-label="${t.g_yer}" placeholder="${t.g_yer}" value="${kac(D.adG||'')}"><button class="sari">${t.g_cta}</button></form><p class="uy" id="aduy" role="alert"></p>${b?dug('don',t.g_don,'cam gir','style="--i:9"'):''}${CANLI?'':dug('ornek',t.s_ornek,'yazi gir','style="--i:9"')}<small class="gir" style="--i:10">${t.gizli}</small></div>`,{tip:'gok',sinif:'giris'});},
 async kurBasla(){const q=D.kur;S.suslerAta([]);S.isik(0,'renkli',9);S.asama(q.c.filter(c=>c!=null).length);baslik(koy(t.baslik,q.ad),t.b0);koyE('',{tip:'yer',cik:'yuksel'});vuus();await uyu(az?50:850);if(D.ekran==='kurBasla')git('kur');},
 kur(){soruKart(D.kur,null,'k');},
 async kurSon(){const q=D.kur;baslik(koy(t.baslik,q.ad),t.kuruluyor);koyE('',{tip:'yer'}).dataset.yok=1;try{const r=await API.kur({ad:q.ad,dil,s:q.s.map((s,i)=>[s,q.c[i]])});dp.koy('benim',{id:r.id,k:r.k,ad:q.ad});sayac('agac-kuruldu','Yılbaşı ağacım: ağaç kuruldu');D.id=r.id;D.k=r.k;D.ag={ad:q.ad,isik:'renkli',yandi:false,q:q.s,n:0,s:[],sahip:true};adresYaz(r.id);agacaKoy();S.konfeti(0,3.5,60);S.havai(3.4);arpej([2,4,5,7,9],.09,.18);await uyu(az?100:1100);git('sahip');nobet();}catch(e){bildir(hataM(e),4500);D.kur.no=9;git('kur');}},
 sahip(){const a=D.ag,n=a.s.length;agacBas();
  koyE(`<div class="kart" style="--k:#3a1cc4;--k2:#24108c"><h2>${bl(n?koy(n===1?t.s_b1:t.s_b,'',{n}):t.s_b0)}</h2>${a.yandi?'':odulSatir(n,n?koy(HEDEF-n===1?t.o_k1:t.o_k,'',{k:HEDEF-n}):t.o_0)}<div class="lnk"><span>${kac(adres())}</span><button data-e="kopya">${t.s_kopya}</button></div>${dug('paylas',IK.paylas+t.s_paylas)}<nav class="dok">${dug('kutu',IK.kutu+t.s_kutu+(n?`<em>${n}</em>`:''),'')}${dug('story',IK.resim+t.s_story,'')}${dug('ayar',IK.ayar+t.s_ayar,'')}</nav>${icTar&&CANLI&&dp.al('ozelk')!==D.id?`<div class="ozk"><p>${t.i_p}</p>${dug('ozel',t.s_kopya,'cam')}</div>`:''}${CANLI?'':dug('dene',t.s_dene,'yazi')}</div>`);},
 ziyaret(){const a=D.ag,b=dp.al('astim:'+D.id),n=a.s.length,var_=b&&a.s.some(s=>s.i===b.i);agacBas();
  koyE(`<div class="kart" style="--k:#d00f45;--k2:#8f0632"><h2>${bl(var_?t.z_var:koy(t.z_b,a.ad))}</h2><p>${var_?koy(t.z_varP,'',{p:b.p}):t.z_p}</p>${a.yandi?'':odulSatir(n,koy(HEDEF-n===1?t.o_z1:t.o_z,a.ad,{k:HEDEF-n}))}${var_?dug('sonucG',IK.paylas+t.b_paylas):dug('basla',t.z_cta)}<div class="iki">${dug('kutu',t.z_kutu,'cam')}${dug('kendi',t.z_kendi,'cam')}</div></div>`);},
 isim(){S.tren(true,0);koyE(`<div class="kart" style="--k:#0a8a4e;--k2:#066238"><form id="fisim" novalidate><h2><label for="ad">${bl(t.n_b)}</label></h2><input id="ad" maxlength="20" autocomplete="given-name" enterkeyhint="go" placeholder="${t.g_yer}" value="${kac(D.adim||dp.al('adim')||'')}"><p class="uy" id="aduy" role="alert"></p><small>${kac(koy(t.n_not,D.ag.ad))}</small><button class="sari">${t.n_cta}</button></form>${dug('ana',IK.geri+t.geri,'yazi')}</div>`);if(genis())simdi().querySelector('#ad').focus();},
 tahmin(){S.tren(true,D.tah.no);soruKart(D.tah,D.ag.ad,'t');},
 bekle(){koyE('',{tip:'yer'});},
 muhur(){const a=D.ag;baslik('');S.temaSec('muhur');
  const pul=S.kareAl(220,280,{gece:.3,tam:1,alan:{ust:16,alt:262,sol:0,sag:220},oy:{ust:8.1,alt:-1.1,en:6.3}}).toDataURL('image/jpeg',.86);const tr=new Date().toLocaleDateString(dil==='en'?'en-GB':'tr-TR',{day:'numeric',month:'short',year:'numeric'});
  koyE(`<div class="blok ust"><h1 id="mb">${bl(t.m_b)}</h1><p id="mp" class="gir" style="--i:4">&nbsp;</p></div><div class="gokyer kpy"><div class="kp" id="kp"><div class="yz">${koy(t.m_kart,a.ad).split('|').map(s=>`<p>${kac(s)}</p>`).join('')}<p class="im">${kac(D.adim)}</p></div><i class="cz"></i><div class="ad2"><p>${kac(koy(t.m_kime,a.ad))}</p><p>${kac(t.m_yer)}</p></div><div class="pul"><img src="${pul}" alt=""></div>${damga(tr)}</div><img id="mh" src="g/muhur.webp" alt="" draggable="false"></div><div class="blok alt" id="malt"><button id="bas" aria-label="${t.m_p}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45"/><circle cx="50" cy="50" r="45" class="dol" pathLength="1"/></svg>${IK.muhur}</button><p class="gir" style="--i:5">${t.m_p}</p></div>`,{tip:'gok',sinif:'muhur',cik:'yuksel'});muhurKur();},
 sec(){const a=D.ag;baslik('');S.temaSec('sec');const G=Object.values(TUR),L=SUSLER.map(n=>({id:n,sus:n,et:SUS_ADI[n][di()],grup:G.findIndex(g=>g[2].split(' ').includes(n))}));
  const e=koyE(`<div class="blok ust"><h1>${bl(t.y_b)}</h1>${bolme([['izgara',t.d_izgara],['halka',t.d_halka],['grup',t.d_tur]],D.dz||'izgara')}</div><div class="alan"></div><p class="ipucu gir" style="--i:9">${t.y_p}</p>`,{tip:'gok',sinif:'sec',cik:'yuksel'});D.al=new Alan(e.querySelector('.alan'),L,{sec:(o,b)=>{D.sus=o.sus;can(880+Math.random()*500,.10,0,.8);susKart({sus:o.sus,ad:SUS_ADI[o.sus][di()],yaz:true},b);},az,gruplar:G.map(g=>g[di()]),orta:`<b>${L.length}</b>${t.y_adet}`});D.al.duz(D.dz||'izgara');},
 yer(){const a=D.ag;agacBas();koyE(`<div class="kart kck" style="--k:#8a22e0;--k2:#5a10a0"><h2>${bl(t.k_b)}</h2>${dug('as',t.k_cta)}${dug('degis',IK.geri+t.k_degis,'yazi')}</div>`,{oy:{ust:7.6,alt:-.5,en:6.0}});S.tut(D.sus);vuus();},
 async toren(kim){ // 5. sus: isiklar yanar
  const a=D.ag;a.yandi=true;dp.koy('isikgor:'+D.id,1);agacBas();koyE('',{tip:'yer'}).dataset.yok=1;S.isik(0,a.isik,9);S.geceH=1;tok(120,.25);await uyu(az?200:1300);S.isik(1,a.isik,az?2:.24);for(let i=0;i<15;i++){can(NOTA[Math.min(9,Math.floor(i*.7))]*(i>13?1:1),.12+.004*i,0,1.4);await uyu(az?20:265);}S.dalga();S.yildizP=1.8;S.konfeti(-1.5,2.5,45);S.konfeti(1.5,2.5,45);S.havai(8);arpej([4,5,7,9],.1,.2);S.geceH=.46;await uyu(az?50:900);if(D.ekran==='toren')git('odul',kim);},
 odul(kim){const a=D.ag;koyE(kim==='sahip'?`<div class="kart" style="--k:#d6410a;--k2:#982b02"><h2>${bl(t.o_b)}</h2><p>${t.o_p}</p>${isikSec(a.isik)}${dug('ana',t.o_tamam)}</div>`:`<div class="kart" style="--k:#d6410a;--k2:#982b02"><h2>${bl(t.o_zb)}</h2><p>${kac(koy(t.o_zp,a.ad))}</p>${dug('sonucG',IK.paylas+t.b_paylas)}<div class="iki">${dug('kutu',t.z_kutu,'cam')}${dug('kendi',t.z_kendi,'cam')}</div></div>`);},
 bitti(){const a=D.ag,n=a.s.length;agacBas();koyE(`<div class="kart" style="--k:#0a8a4e;--k2:#066238"><h2>${bl(t.b_b)}</h2><p>${kac(koy(t.b_p,a.ad))}</p>${a.yandi?'':odulSatir(n,koy(HEDEF-n===1?t.o_z1:t.o_z,a.ad,{k:HEDEF-n}))}${dug('sonucG',IK.paylas+t.b_paylas)}<div class="iki">${dug('kendi',t.z_kendi,'cam')}${dug('kutu',t.z_kutu,'cam')}</div></div>`);},
 kutu(){const a=D.ag;baslik('');S.temaSec('kutu');const L=[...a.s].sort((x,y)=>y.puan-x.puan||x.i-y.i).map(s=>({id:s.i,sus:s.sus,ad:s.ad,et:s.ad+', '+koy(t.c_puan,'',{p:s.puan}),grup:s.puan>=9?0:s.puan>=6?1:2,s}));
  const e=koyE(`<div class="blok ust"><h1>${bl(a.sahip?t.x_b:koy(t.x_zb,a.ad))}</h1>${L.length?bolme([['halka',t.d_halka],['grup',t.d_sira],['izgara',t.d_izgara]],D.dk||'halka'):`<p>${t.x_bos}. ${a.sahip?t.x_bosP:t.x_bosZ}</p>`}</div><div class="alan"></div><div class="blok alt">${dug('ana',IK.geri+t.geri,'cam')}</div>`,{tip:'gok',sinif:'kutu',cik:'yuksel'});if(!L.length)return;D.al=new Alan(e.querySelector('.alan'),L,{sec:(o,b)=>{can(880+Math.random()*400,.10,0,.8);susKart({...o.s,friend:1},b);},az,ad:true,gruplar:t.x_g,orta:`<b>${L.length}</b>${t.y_adet}`});D.al.duz(D.dk||'halka');},
 cevaplar(){const a=D.ag,r=D.son;baslik('');koyE(`<div class="blok ust"><h1>${bl(koy(t.r_b2,a.ad))}</h1></div><ol class="cvb">${a.q.map((q,i)=>{const s=soruMetni(q,dil,a.ad),d=r.d[i];return `<li class="gir ${d?'d':'y'}" style="--i:${i}"><b>${kac(s.s)}</b><span>${d?'':`<s>${kac(s.o[D.tah.c[i]])}</s> `}${kac(s.o[r.c[i]])}</span></li>`;}).join('')}</ol><div class="blok alt">${dug('susec',t.r_cta)}</div>`,{tip:'gok',sinif:'cev'});},
 ayar(){const a=D.ag;agacBas();koyE(`<div class="kart" style="--k:#3a1cc4;--k2:#24108c"><div class="bas"><h2>${t.a_b}</h2>${dug('ana',IK.x,'x',`aria-label="${t.kapat}"`)}</div><h3>${t.a_isik}</h3>${a.yandi?isikSec(a.isik):`<p>${t.a_kilit}</p>`}${dug('ozel',t.a_ozel,'cam')}<small>${t.a_ozelP}</small><div id="silk">${dug('sil1',t.a_sil,'yazi')}</div></div>`);},
 yok(){baslik('');S.temaSec('giris');S.kureGoster(true,'yildiz');koyE(`<div class="gokyer"></div><div class="blok"><h1>${bl(t.yok_b)}</h1><p>${t.yok_p}</p>${dug('kendi',t.z_kendi)}</div>`,{tip:'gok',sinif:'giris'});},
 agyok(){baslik('');S.temaSec('giris');S.kureGoster(true,'kure');koyE(`<div class="gokyer"></div><div class="blok"><h1>${bl(t.h_ag)}</h1>${dug('yeniden',t.h_dene)}</div>`,{tip:'gok',sinif:'giris'});}
};
const bolme=(L,on)=>`<div class="bol gir" style="--i:3;--n:${L.length};--s:${L.findIndex(l=>l[0]===on)}" role="group"><i></i>${L.map(([k,m])=>`<button data-e="duz" data-k="${k}" aria-pressed="${k===on}">${m}</button>`).join('')}</div>`;
const isikSec=k0=>`<div class="isk">${Object.keys(ISIKLAR).map(k=>`<button aria-pressed="${k0===k}" data-e="aisk" data-k="${k}"><span>${[0,1,2].map(i=>{const c=ISIKLAR[k][i%ISIKLAR[k].length];return `<b style="--r:rgb(${c.map(v=>Math.round(v*255))});--i:${i}"></b>`;}).join('')}</span>${t.isik[k]}</button>`).join('')}</div>`;
// ---- soru karti: cevaplaninca agaca ucar
function soruKart(q,ad,tur){
  const n=q.no,s=soruMetni(tur==='k'?q.s[n]:D.ag.q[n],dil,ad),r=RENK[(n+(tur==='t'?2:0))%RENK.length];
  koyE(`<div class="kart soru" style="--k:${r[0]};--k2:${r[1]}">${tel(q.c.map((c,i)=>c==null||i===n?undefined:1),n)}<h2 tabindex="-1">${bl(s.s)}</h2><div class="sek" role="radiogroup" aria-label="${kac(s.s)}">${s.o.map((o,i)=>`<button class="op" style="--i:${i}" role="radio" aria-checked="${q.c[n]===i}" data-e="cev" data-t="${tur}" data-i="${i}">${kac(o)}</button>`).join('')}</div><footer>${dug(tur+'geri',IK.geri+t.geri,'yazi')}<b>${koy(t.soruNo,'',{n:n+1})}</b>${tur==='k'?dug('kdeg',t.degis,'yazi'):'<i></i>'}</footer></div>`);
}
async function ucur(kart,hx,hy){ // karti sahnedeki noktaya firlat
  const r=kart.getBoundingClientRect(),[px,py]=S.px(hx,hy),dx=px-(r.left+r.width/2),dy=py-(r.top+r.height/2);kart.classList.add('gidiyor');kart.inert=true;vuus(.12);
  if(!az&&kart.animate)await bitsin(kart.animate([{transform:'none',borderRadius:'32px'},{transform:`translate(${dx*.12}px,${dy*.02+26}px) scale(.94) rotate(3deg)`,offset:.22},{transform:`translate(${dx}px,${dy}px) scale(.05) rotate(-24deg)`,borderRadius:'50%'}],{duration:520,easing:'cubic-bezier(.5,0,.75,.4)',fill:'forwards'}),520);kart.style.visibility='hidden';
}
let kilit=false;
async function cevapla(b){if(kilit)return;kilit=true;try{await cevapIsle(b);}catch(e){console.error(e);}finally{kilit=false;}}
async function cevapIsle(b){const tur=b.dataset.t,q=tur==='k'?D.kur:D.tah,i=+b.dataset.i,n=q.no;b.parentNode.querySelectorAll('.op').forEach(x=>x.setAttribute('aria-checked',x===b));can(NOTA[Math.min(9,n)],.15);q.c[n]=i;const sec=b.closest('.ek'),kart=b.closest('.kart');const a=sec.querySelectorAll('.amp')[n];a&&a.classList.add('yan','zip');await uyu(az?120:330);
  if(!kart.isConnected)return;sec.dataset.yok=1;const dol=q.c.filter(c=>c!=null).length;
  if(tur==='k'){const T=S.tepe();const u=ucur(kart,0,Math.max(.3,T*.45));setTimeout(()=>{S.asama(dol);S.silkele(Math.random()-.5,.7,dol>1);S.pirilti(0,Math.max(.6,S.tepe()*.5),26,[1,.86,.45],1.5);S.karTozu(0,.4,14);puf(.2,900,.3);arpej([Math.min(5,Math.floor(dol/2)),Math.min(7,Math.floor(dol/2)+2)],.07,.12);degis($('#altbaslik'),t.b[dol-1]);if(dol===7)S.konfeti(-1.4,.6,18);if(dol===8)setTimeout(()=>S.kediUyandir(),500);if(dol===9)S.dalga();},az?0:430);await u;if(D.ekran!=='kur')return;kilit=false;if(n<9){q.no=q.c.findIndex(c=>c==null);if(q.no<0)q.no=9;git('kur');}else git('kurSon');}
  else{const [hx,hy]=[S.tr.u<.02?-2.4:0,3];const u=ucur(kart,hx,hy);S.tren(true,n+1);if(n%2===0)duduk();setTimeout(()=>S.silkele(Math.random()-.5,.4,true),500);await u;if(D.ekran!=='tahmin')return;kilit=false;if(n<9){q.no++;git('tahmin');}else gonder();}
}
async function gonder(){git('bekle');S.tren(true,10);D.ekran='bekle';try{const [r]=await Promise.all([API.coz(D.id,D.tah.c),uyu(az?200:1500)]);D.son=r;S.yildizP=2;S.pirilti(0,7,30,[1,.86,.45],2);arpej([5,7,9],.08,.16);duduk();await uyu(az?100:900);git('muhur');}catch(e){bildir(hataM(e),4500);git('tahmin');}}
// ---- kartpostal ve muhur
function damga(tarih){const p=D.son.p;return `<svg class="damga" viewBox="0 0 300 150" role="img" aria-label="${koy(t.r_b,'',{p})}"><g fill="none" stroke="currentColor" stroke-width="4"><circle cx="78" cy="75" r="66"/><circle cx="78" cy="75" r="47" stroke-width="2.500"/>${[0,1,2,3].map(i=>`<path d="M146 ${48+i*18}q12-10 24 0t24 0 24 0 24 0 24 0 24 0" stroke-width="3.500"/>`).join('')}</g><g fill="currentColor" stroke="none" text-anchor="middle" font-family="Albert Sans" font-weight="900"><path id="dy" d="M78 75m-53.500 0a53.500 53.500 0 1 1 107 0" fill="none"/><path id="da" d="M78 75m-60 0a60 60 0 0 0 120 0" fill="none"/><text font-size="13" letter-spacing="1.500"><textPath href="#dy" startOffset="50%">${dil==='en'?'NEW YEAR POST':'YILBAŞI POSTASI'}</textPath></text><text font-size="12.500" letter-spacing="1"><textPath href="#da" startOffset="50%">${kac(tarih)}</textPath></text><text x="78" y="82" font-size="44" font-family="DynaPuff" font-weight="700">${p}</text><text x="78" y="103" font-size="16">/ 10</text></g></svg>`;}
function muhurKur(){
  const kp=$('#kp'),mh=$('#mh'),b=$('#bas'),dol=b.querySelector('.dol');let p=0,basili=false,bitti=false,son=performance.now();const ev={x:0,y:0,r:0};
  const yerl=()=>{const g=kp.parentNode.getBoundingClientRect(),k=kp.getBoundingClientRect();ev.x=k.left-g.left+k.width*.17;ev.y=k.bottom-g.top+Math.min(30,(g.bottom-k.bottom)*.4);ev.hx=k.left-g.left+k.width*.55;ev.hy=k.top-g.top+k.height*.50;};
  const don=()=>{if(!mh.isConnected)return;const s=performance.now(),dt=Math.min(.22,(s-son)/1000);son=s;if(!bitti){p=kis(p+(basili?dt/1.05:-dt*1.8),0,1);dol.style.strokeDashoffset=1-p;yerl();const q=p*p*(3-2*p),kal=Math.sin(Math.min(1,p*1.15)*Math.PI)*46;const sal=p?0:Math.sin(s/420)*4;mh.style.transform=`translate(${ev.x+(ev.hx-ev.x)*q}px,${ev.y+(ev.hy-ev.y)*q-kal-p*34}px) translate(-50%,-88%) rotate(${sal+Math.sin(p*3.1)*-9}deg) scale(${1+p*.10})`;if(p>=1)vur();}requestAnimationFrame(don);};
  async function vur(){bitti=true;b.classList.add('ok');const X=ev.hx,Y=ev.hy,A=mh.animate&&!az;const T=(dy,sx,sy,r=0)=>`translate(${X}px,${Y+dy}px) translate(-50%,-88%) rotate(${r}deg) scale(${sx},${sy})`;
    if(A)await bitsin(mh.animate([{transform:T(-34,1.1,1.1)},{transform:T(-78,1.05,1.16),offset:.45,easing:'cubic-bezier(.7,0,1,.6)'},{transform:T(8,1.16,.90)}],{duration:260,fill:'forwards'}),300);
    gum();try{navigator.vibrate&&navigator.vibrate(40);}catch(_){}kp.classList.add('basildi');const r=kp.getBoundingClientRect(),[sx,sy]=S.sah(r.left+r.width*.55,r.top+r.height*.5);S.konfeti(sx,sy,D.son.p>=7?80:34);S.pirilti(sx,sy,24,[1,.9,.6],2);if(D.son.p>=7)S.havai(D.son.p>=9?6:3);
    if(A){await bitsin(mh.animate([{transform:T(8,1.16,.90)},{transform:T(-4,.97,1.05)},{transform:T(0,1,1)}],{duration:300,fill:'forwards'}),300);await uyu(120);mh.animate([{transform:T(0,1,1)},{transform:T(-60,1.03,1.06,6),offset:.3},{transform:`translate(${X+90}px,${Y+innerHeight*.75}px) translate(-50%,-88%) rotate(40deg)`}],{duration:760,easing:'ease-in',fill:'forwards'});}else mh.style.opacity=0;
    const pu=D.son.p,m=t.r[pu>=9?3:pu>=7?2:pu>=4?1:0];degis($('#mb'),koy(t.r_b,'',{p:pu}));degis($('#mp'),koy(m,D.ag.ad));if(pu>=4)arpej([3,5,7].concat(pu>=7?[9]:[]),.09,.16);
    const al=$('#malt');al.innerHTML=`<div class="gir" style="--i:3">${dug('susec',t.r_cta)}</div>${dug('cevapG',t.r_goster,'cam gir','style="--i:5"')}`;}
  const bas=e=>{if(bitti)return;basili=true;b.classList.add('on');e&&e.preventDefault&&e.preventDefault();tok(260,.1);},bir=()=>{basili=false;b.classList.remove('on');};
  b.addEventListener('pointerdown',e=>{try{b.setPointerCapture(e.pointerId);}catch(_){}bas(e);});['pointerup','pointercancel','lostpointercapture'].forEach(n=>b.addEventListener(n,bir));b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat)bas(e);});b.addEventListener('keyup',bir);
  egim(kp.parentNode,kp);don();
}
// hafif 3B egim
function egim(alan,el){const f=e=>{const r=el.getBoundingClientRect();el.style.setProperty('--ex',kis((e.clientX-r.left)/r.width-.5,-.6,.6).toFixed(3));el.style.setProperty('--ey',kis((e.clientY-r.top)/r.height-.5,-.6,.6).toFixed(3));};alan.addEventListener('pointermove',f);alan.addEventListener('pointerleave',()=>{el.style.setProperty('--ex',0);el.style.setProperty('--ey',0);});}
// ---- sus karti: one resim, arkaya not
let SK=null;
function susKart(o,kay){
  const a=D.ag,d=$('#sk'),r=kay?kay.getBoundingClientRect():null;SK=o;const sahip=a&&a.sahip,notV=o.friend&&o.not;const r2=RENK[SUSLER.indexOf(o.sus)%RENK.length];
  d.innerHTML=`<div class="perde" data-e="skx"></div><div class="skk"><div class="kk" id="kk"><div class="yuz on" style="--k:${r2[0]}"><i class="au a1"></i><i class="au a2"></i><i class="au a3"></i><div class="asi">${kucuk(o.sus,176)}</div><h2>${kac(o.ad)}</h2>${o.friend?`<p>${koy(t.c_puan,'',{p:o.puan})}</p>`:''}<i class="par"></i></div><div class="yuz ar" inert>${o.yaz?`<textarea id="not" maxlength="140" placeholder="${kac(t.c_yer)}" aria-label="${kac(koy(t.c_gizli,a.ad))}">${kac(D.not||'')}</textarea><small>${kac(koy(t.c_gizli,a.ad))}</small>`:`<p class="nt">${kac(o.not||'')}</p><small>${kac(o.ad)}</small>`}</div></div></div><div class="skd">${o.yaz?dug('asagi',t.c_as)+dug('skcev',IK.cevir+'<span>'+t.c_not+'</span>','cam'):notV?dug('skcev',IK.cevir+'<span>'+t.c_oku+'</span>'):''}${o.friend&&sahip?dug('kaldir',t.c_kaldir,'yazi',`data-i="${o.i}"`):''}</div>${dug('skx',IK.x,'x',`aria-label="${t.kapat}"`)}`;
  d.hidden=false;d.classList.remove('git');const kk=$('#kk');egim(d.querySelector('.skk'),kk);
  if(r&&!az&&kk.animate){const q=kk.getBoundingClientRect(),s=r.width/q.width;kk.parentNode.animate([{transform:`translate(${r.left+r.width/2-q.left-q.width/2}px,${r.top+r.height/2-q.top-q.height/2}px) scale(${s}) rotate(-14deg)`,opacity:.2},{transform:'translate(0,0) scale(1.05) rotate(2deg)',opacity:1,offset:.7},{transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.3,1)'});}
  vuus(.06);d.querySelector('.skd button,.x').focus({preventScroll:true});
}
function skKapat(hemen){const d=$('#sk');if(d.hidden)return;notAl();SK=null;if(hemen||az){d.hidden=true;d.innerHTML='';return;}d.classList.add('git');setTimeout(()=>{if(d.classList.contains('git')){d.hidden=true;d.innerHTML='';d.classList.remove('git');}},240);}
const notAl=()=>{const n=$('#not');if(n)D.not=n.value.trim();};
function agacBas(){const a=D.ag;baslik(koy(t.baslik,a.ad),say(a.s.length));document.title=koy(t.baslik,a.ad);}
function agacaKoy(yeni){const a=D.ag,L=[...a.s].sort((x,y)=>y.i-x.i),ben=dp.al('astim:'+D.id),G=L.slice(0,44);if(ben&&!G.some(s=>s.i===ben.i)){const b=L.find(s=>s.i===ben.i);b&&G.push(b);}S.suslerAta(G,yeni);if(a.yandi&&(dp.al('isikgor:'+D.id)||!a.sahip))S.isik(1,a.isik);else S.isik(0,a.isik,4);}
const torenGerek=()=>D.ag.yandi&&D.ag.sahip&&!dp.al('isikgor:'+D.id);
// ================= olaylar
const EY={
 tazele(){location.reload();},
 ornek(){ac('ornek');},
 don(){const b=dp.al('benim');ac(b.id,b.k);},cev:cevapla,
 kgeri(){const q=D.kur;if(q.no>0){q.no--;q.c[q.no]=null;const d=q.c.filter(c=>c!=null).length;S.asama(d);degis($('#altbaslik'),d?t.b[d-1]:t.b0);git('kur');}else git('giris');},
 kdeg(){const q=D.kur,y=soruSec(q.s.concat(q.gor),1)[0]||soruSec(q.s,1)[0];q.gor.push(q.s[q.no]);q.s[q.no]=y;tok(320,.1);git('kur');},
 tgeri(){const q=D.tah;if(q.no>0){q.no--;q.c[q.no]=null;git('tahmin');}else git('isim');},
 async kopya(b){if(!CANLI){bildir(t.s_onLink,3600);return;}if(await kopyala(link())){const e=b.textContent;b.textContent=t.s_kopyalandi;can(1174,.12);S.pirilti(0,3,10);setTimeout(()=>{if(b.isConnected)b.textContent=e;},1600);}},
 async paylas(){if(!CANLI){bildir(t.s_onLink,3600);return;}const u=link();if(navigator.share&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({text:t.msj+' '+u});return;}catch(e){if(e&&e.name==='AbortError')return;}}if(await kopyala(t.msj+' '+u))bildir(t.s_kopyalandi);},
 story(b){return mesgul(b,()=>gorsel('ag'));},sonucG(b){return mesgul(b,()=>gorsel('so'));},
 kutu(){git('kutu');},ayar(){git('ayar');},ana(){const e=D.ekran;if(['kutu'].includes(e))S.temaSec('giris');git(D.ag.sahip?'sahip':'ziyaret');},
 async dene(b){return mesgul(b,async()=>{await API.denemeSusu(D.id);await yenile();});},
 duz(b){const m=b.dataset.k,g=b.parentNode;g.querySelectorAll('button').forEach((x,i)=>{const o=x===b;x.setAttribute('aria-pressed',o);if(o)g.style.setProperty('--s',i);});if(D.ekran==='sec')D.dz=m;else D.dk=m;D.al.duz(m);vuus(.07);[0,1,2,3].forEach(i=>can(1200+i*180,.03,i*.05,.4));},
 basla(){git('isim');},kendi(){adresYaz(null);git('giris');},susec(){git('sec');},cevapG(){git('cevaplar');},
 asagi(){notAl();git('yer');},degis(){git('sec');},
 as(b){return mesgul(b,async()=>{const e=S.elde;if(!e)return;const [x,y]=S.uzaklas(e.x,e.y);b.textContent=t.k_as;try{const r=await API.as(D.id,{j:D.son.j,ad:D.adim,sus:D.sus,x,y,not:D.not||''});const onc=D.ag.yandi;D.ag.s.push({i:r.i,ad:D.adim,sus:D.sus,x,y,puan:D.son.p});D.ag.n=r.n;D.ag.yandi=r.yandi;dp.koy('astim:'+D.id,{i:r.i,p:D.son.p,sus:D.sus});dp.koy('adim',D.adim);sayac('agac-sus','Yılbaşı ağacım: süs asıldı');S.tut(null);D.not='';if(!onc&&r.yandi){D.ag.yandi=false;agacaKoy(true);D.ag.yandi=true;D.ekran='toren';koyE('',{tip:'yer'});await uyu(az?100:1700);git('toren','ziyaret');}else{agacaKoy(true);S.havai(2.4);S.konfeti(x,y,40);git('bitti');}nobet();}catch(h){b.textContent=t.k_cta;throw h;}});},
 async ozel(){if(!CANLI){bildir(t.s_onLink,3600);return;}if(await kopyala(link()+'#sahip='+D.k)){dp.koy('ozelk',D.id);bildir(t.s_kopyalandi);const e=document.querySelector('.ozk');if(e){e.remove();olc();}}},
 aisk(b){const k=b.dataset.k;b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));D.ag.isik=k;S.isik(1,k);S.dalga();arpej([4,6,8],.07,.10);API.guncelle(D.id,{isik:k},D.k).then(r=>{if(r)D.ag.n=r.n;}).catch(e=>bildir(hataM(e)));},
 sil1(){$('#silk').innerHTML=`<p>${t.a_silSor}</p><div class="iki">${dug('ana',t.a_vaz,'cam')}${dug('sil2',t.a_silEvet,'cam')}</div>`;olc();},
 sil2(b){return mesgul(b,async()=>{await API.sil(D.id,D.k);dp.koy('benim',null);bildir(t.a_silindi,3500);adresYaz(null);git('giris');});},
 kaldir(b){if(!b.dataset.emin){b.dataset.emin=1;b.textContent=t.c_kalkSor;return;}const i=+b.dataset.i;return mesgul(b,async()=>{const r=await API.kaldir(D.id,i,D.k);D.ag.s=D.ag.s.filter(s=>s.i!==i);if(r)D.ag.n=r.n;agacaKoy();skKapat();bildir(t.c_kalkti);git(D.ekran);});},
 skx(){skKapat();},skcev(b){const k=$('#kk'),o=k.classList.toggle('don');k.querySelector('.on').inert=o;k.querySelector('.ar').inert=!o;vuus(.09);b.querySelector('span').textContent=o?t.c_on:SK.yaz?t.c_not:t.c_oku;if(o&&$('#not'))setTimeout(()=>$('#not')&&$('#not').focus({preventScroll:true}),az?0:420);},
 yeniden(){ac(D.id,D.k);},gkapat(){const d=$('#gorsel');d.close?d.close():d.removeAttribute('open');},gpaylas(b){return mesgul(b,async()=>{const f=new File([G.bl],'yilbasi-agacim.png',{type:'image/png'}),q={files:[f]};if(navigator.canShare&&navigator.canShare(q)){try{await navigator.share(q);}catch(e){if(e.name!=='AbortError')EY.gindir();}}else EY.gindir();});},gindir(){const a=document.createElement('a');a.href=G.u;a.download='yilbasi-agacim.png';a.click();}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-e]');if(b&&!b.closest('[inert]')&&EY[b.dataset.e])EY[b.dataset.e](b,e);});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sk').hidden)skKapat();});
document.addEventListener('submit',e=>{e.preventDefault();const g=e.target.querySelector('#ad'),ad=g.value.replace(/\s+/g,' ').trim();if(!ad){e.target.closest('.ek').querySelector('#aduy').textContent=t.g_adYok;g.focus();return;}g.blur();
  if(e.target.id==='fad'){D.adG=ad;D.kur=D.kur&&D.kur.ad===ad&&D.kur.c.some(c=>c==null)?D.kur:{ad,s:soruSec(),c:Array(10).fill(null),no:0,gor:[]};arpej([0,2,4,5],.07,.14);git('kurBasla');}
  else{D.adim=ad;dp.koy('adim',ad);D.tah={no:0,c:Array(10).fill(null)};duduk();git('tahmin');}});
$('#dil').onclick=()=>{dil=dil==='tr'?'en':'tr';dp.koy('dil',dil);t=T[dil];basTr();const a=$('#ad')&&$('#ad').value;if(a!=null){if(D.ekran==='giris')D.adG=a;else D.adim=a;}notAl();bsM='';$('#altbaslik').dataset.m='';if(D.ekran==='kur'){const q=D.kur,d=q.c.filter(c=>c!=null).length;baslik(koy(t.baslik,q.ad),d?t.b[d-1]:t.b0);}else if(D.ag&&!$('#ust').classList.contains('bos'))agacBas();if(['kurBasla','kurSon','bekle','toren','muhur'].includes(D.ekran))return;git(D.ekran,D.ag&&D.ag.sahip?'sahip':'ziyaret');};
$('#ses').onclick=()=>{cevir();sesD();};
async function kopyala(m){try{await navigator.clipboard.writeText(m);return true;}catch(_){}const a=document.createElement('textarea');a.value=m;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();let ok=false;try{ok=document.execCommand('copy');}catch(_){}a.remove();if(!ok)bildir(m,8000);return ok;}
// ---- paylasim gorseli
let G=null;
async function gorsel(tur){
  await document.fonts.ready;const W=1080,H=1920,a=D.ag,so=tur==='so';
  const k=S.kareAl(W,H,{gece:.46,tam:1,alan:{ust:so?590:480,alt:1500,sol:0,sag:W},oy:{ust:7.75,alt:-1.0,en:6.1}}),g=k.getContext('2d');
  const yig=(y,r)=>{g.fillStyle=r;g.beginPath();g.moveTo(0,H);g.lineTo(0,y+26);g.bezierCurveTo(140,y-26,260,y+30,400,y+6);g.bezierCurveTo(560,y-24,700,y+34,840,y+2);g.bezierCurveTo(940,y-18,1030,y+10,1080,y+22);g.lineTo(W,H);g.fill();};yig(1522,'#ff6f8f');yig(1542,'#d00f45');
  const ust=g.createLinearGradient(0,0,0,600);ust.addColorStop(0,'rgba(30,10,120,.72)');ust.addColorStop(1,'rgba(30,10,120,0)');g.fillStyle=ust;g.fillRect(0,0,W,600);
  g.textAlign='center';g.textBaseline='alphabetic';const yaz=(m,y,b,en,renk,f='700 %px "DynaPuff",sans-serif',gol=true)=>{let s=b;do{g.font=f.replace('%',s);s-=2;}while(g.measureText(m).width>en&&s>20);if(gol){g.shadowColor='rgba(20,8,90,.6)';g.shadowBlur=22;g.shadowOffsetY=6;}g.fillStyle=renk;g.fillText(m,W/2,y);g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;};
  const B='800 %px "Albert Sans",sans-serif';
  if(so){const b=D.son?{p:D.son.p,sus:D.sus}:dp.al('astim:'+D.id);yaz(koy(t.pg_sonuc,a.ad),262,84,960,'#fff');yaz(b.p+' / 10',440,176,900,'#ffd23f');yaz(t.pg_sen,1682,74,940,'#ffd23f');yaz(t.pg_alt,1750,40,960,'#fff',B,false);
    const m=META[b.sus]||META.top,im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src='g/sus.webp'+srm;});const s=280/Math.max(m.px[2],m.px[3]);g.save();g.translate(905,1430);g.rotate(.10);g.shadowColor='rgba(20,8,90,.5)';g.shadowBlur=30;g.shadowOffsetY=14;g.drawImage(im,m.px[0],m.px[1],m.px[2],m.px[3],-m.px[2]*s/2,-m.px[3]*s/2,m.px[2]*s,m.px[3]*s);g.restore();}
  else{yaz(koy(t.pg_ust,a.ad),268,92,980,'#fff');yaz(t.pg_soru,362,58,960,'#ffd23f');yaz(t.pg_alt,1674,52,960,'#fff');}
  const ad=adres();g.font='800 44px "Albert Sans",sans-serif';const w=Math.min(960,g.measureText(ad).width+96),y=so?1786:1722;g.fillStyle='#ffd23f';g.beginPath();g.roundRect(W/2-w/2,y,w,92,46);g.fill();yaz(ad,y+61,44,w-70,'#3a0a5e',B,false);
  const bl_=await new Promise(r=>k.toBlob(r,'image/png'));if(!bl_)throw new Hata('gen');G&&URL.revokeObjectURL(G.u);G={bl:bl_,u:URL.createObjectURL(bl_)};
  $('#gorsel').innerHTML=`<div class="gk"><div class="bas"><h2>${t.p_b}</h2>${dug('gkapat',IK.x,'x',`aria-label="${t.kapat}"`)}</div><img alt="${t.p_alt}" src="${G.u}"><p>${CANLI?t.p_p:t.p_on}</p><div class="iki" ${CANLI?'':'hidden'}>${navigator.canShare?dug('gpaylas',t.p_paylas):''}${dug('gindir',t.p_indir,navigator.canShare?'cam':'sari')}</div></div>`;$('#gorsel').showModal?$('#gorsel').showModal():$('#gorsel').setAttribute('open','');puf(.1,2400,.12);
}
// ---- adres, acilis, canli guncelleme
function adresYaz(id){D.id=id;if(CANLI)history.pushState({},'','/agac/'+(id||''));else history.pushState({},'',location.pathname+location.search+(id?'#'+id:'#'));}
function adresOku(){let id,k=null;if(CANLI){id=location.pathname.replace(/^\/agac\/?/,'').split('/')[0]||null;const m=location.hash.match(/sahip=([\w-]+)/);if(m){k=m[1];history.replaceState({},'',location.pathname);}}else{const m=location.hash.match(/^#(\w+)$/);id=m&&m[1];}return {id,k};}
async function ac(id,k){durNobet();if(!id){git('giris');return;}const b=dp.al('benim');D.id=id;D.k=k||(b&&b.id===id?b.k:null);D.son=null;D.sus=null;D.not='';const u=CANLI?'/agac/'+id:location.pathname+location.search+'#'+id;if(CANLI?location.pathname!==u:location.hash!=='#'+id)history.replaceState({},'',u);
  try{const a=await API.getir(id,D.k);D.ag=a;if(!a.sahip)D.k=null;else if(k)dp.koy('benim',{id,k,ad:a.ad});S.asama(10);S.kureGoster(false);agacaKoy();if(torenGerek())await torenOnce();else git(a.sahip?'sahip':'ziyaret');nobet();}
  catch(e){console.warn(e);if(e.kod==='yok'){if(b&&b.id===id)dp.koy('benim',null);git('yok');}else git('agyok');}}
async function torenOnce(){D.ekran='toren';agacBas();koyE('',{tip:'yer'});await uyu(az?100:1500);return git('toren','sahip');}
addEventListener('popstate',()=>{const {id}=adresOku();if((id||null)!==(D.id||null))ac(id);});
let nz,nara=20;function durNobet(){clearTimeout(nz);}
async function yenile(){const id=D.id,a=await API.getir(id,D.k,D.ag.n);if(!a||D.id!==id)return;nara=20;const es=new Set(D.ag.s.map(s=>s.i)),y=a.s.filter(s=>!es.has(s.i)),onc=D.ag.yandi;D.ag=a;if(!['sahip','ziyaret','bitti'].includes(D.ekran))return;agacaKoy(y.length>0);if(y.length)bildir(koy(t.yeni,y[y.length-1].ad),4000);if(a.sahip?torenGerek():a.yandi&&!onc){D.ekran='toren';koyE('',{tip:'yer'});await uyu(az?100:1900);await git('toren',a.sahip?'sahip':'ziyaret');}else git(D.ekran);}
function nobet(){durNobet();nz=setTimeout(async()=>{const id=D.id;if(!document.hidden&&['sahip','ziyaret','bitti'].includes(D.ekran)){nara=Math.min(90,nara*1.25);try{await yenile();}catch(_){}}if(D.id===id&&id)nobet();},CANLI?nara*1000:90000);}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&D.id&&D.ag&&CANLI&&['sahip','ziyaret','bitti'].includes(D.ekran)){nara=20;yenile().catch(()=>{});nobet();}});
async function basla(){
  basTr();const yk=$('#yuk');yk.querySelector('p').textContent=t.yukle;
  try{S=new Sahne($('#sahne'),{azHareket:az});}catch(e){console.error(e);yk.innerHTML=`<p>${t.webgl}</p>`;return;}
  window.__S=S;window.__D=D;
  S.olay={asildi:()=>{arpej([5,7,9],.07,.16);puf(.14,1400,.3);},sus:s=>{can(NOTA[3+Math.floor(Math.random()*6)],.16);const f=D.ag&&D.ag.s.find(q=>q.i===s.i);if(f&&['sahip','ziyaret','bitti','odul'].includes(D.ekran)){const [x,y]=S.px(s.x,s.y-.4),k={getBoundingClientRect:()=>({left:x-24,top:y-24,width:48,height:48,right:x+24,bottom:y+24})};setTimeout(()=>susKart({...f,friend:1},k),az?0:260);}},yildiz:()=>arpej([9,7,5,4],.08,.14),agac:()=>puf(.16,700,.35),kedi:()=>can(1318,.08,0,.4),patladi:()=>puf(.10,420,.5),hediye:()=>arpej([6,8],.06,.12),kizak:()=>{for(let i=0;i<7;i++)can(2093+(i%2)*260,.018,i*.16,.35);},kizakDokun:()=>arpej([5,7,8,9],.06,.14),kure:()=>can(1200+Math.random()*700,.10,0,.8)};
  try{await Promise.all([S.yukle('',p=>yk.style.setProperty('--p',p)),document.fonts.load('700 28px "Albert Sans"','ağ').catch(()=>{}),document.fonts.load('700 40px "DynaPuff"','ağ').catch(()=>{}),document.fonts.load('600 24px "Caveat"','ağ').catch(()=>{})]);}catch(e){console.error(e);yk.innerHTML=`<p>${t.h_ag}</p><button class="sari" data-e="tazele">${t.h_dene}</button>`;return;}
  S.boyut(innerWidth,innerHeight);S.asama(0,true);S.cy=S.hcy=GOKY;S.basla();const {id,k}=adresOku();if(id)await ac(id,k);else git('giris');olc(!id);yk.classList.add('git');setTimeout(()=>yk.remove(),700);
  const d=new Date();if(d.getMonth()===0&&d.getDate()===1&&d.getHours()<2)S.havai(20);
}
(function gece(){const d=new Date(),h=new Date(d.getFullYear()+(d.getMonth()===11?1:0),0,1)-d;if(h>0&&h<864e5)setTimeout(()=>{S&&S.havai(30);arpej([0,2,4,5,7,9],.12,.2);},h);})();
let rz,sH=innerHeight;addEventListener('resize',()=>{const y=document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!genis();if(y&&innerHeight<sH)return;sH=innerHeight;clearTimeout(rz);rz=setTimeout(()=>{olc();if(D.al&&D.al.ev.isConnected)D.al.duz(D.al.mod);},40);});
document.addEventListener('focusout',()=>setTimeout(()=>{window.scrollTo(0,0);if(sH!==innerHeight){sH=innerHeight;olc();}},140));
basla();
