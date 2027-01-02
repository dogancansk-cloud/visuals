import {feature} from 'topojson-client';
import * as K from './core.js'; import * as M from './metin.js'; import {ciz,cizgiler,GL} from './kure.js';
import TOPO from 'kara'; import CT from 'sehirler';
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KARA=feature(TOPO,TOPO.objects.land), uyg=$('#uyg'), pano=$('#pano'), cv=$('#kure'), x=cv.getContext('2d'), az=matchMedia('(prefers-reduced-motion:reduce)').matches, giris=pano.innerHTML;
const gl=(i,c='')=>`<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="${GL[i]}"/></svg>`;
const sayi=n=>Math.round(n).toLocaleString('tr-TR'), yuv=n=>n<30?'hemen üstünden':`${sayi(Math.round(n/10)*10)} km ötesinden`;
let d={ad:'',g:'',a:'',y:'',saat:'',yer:'Europe/Istanbul'}, cev={}, adim=0, son=null, oku=0, zmn=[];
// ---- toplu sayım ---- gün, yıl ve şehir sunucuda ayrı sayaçlara eklenir (sayac/), kişi kaydı yoktur; çarka hiç dokunulmadıysa tarih sayılmaz
const SAYAC='/visuals/yildizname/say', sayildi=new Set(); let merak=true;
const say=o=>{if(location.hostname==='dogancansk.com')fetch(SAYAC,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o),keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'}).catch(()=>{})};
// ---- küre ----
const simdi=Date.now(), S0=K.gok(simdi); let v={rot:[32,24],halka:0,N:S0,hat:cizgiler(S0,K.gmst(simdi)),ac:10,vurgu:[],pin:[]}, hed=null, hiz=.0045, e={cx:0,cy:0,r:0}, W=0,H=0,dp=1,kirli=1,gorunur=true,tut=null;
const hedefE=()=>{const a=uyg.dataset.adim,gen=innerWidth>=900;if(gen){const r=Math.min(W,H)/2/1.44;return{cx:W/2,cy:H/2,r}}if(a==='sonuc'){const r=Math.min(W/2.86,(H-16)/2.86);return{cx:W/2,cy:H/2,r}}const r=Math.min(W*.47,300);return{cx:W/2,cy:r*1.47+6,r}};
function olc(){const b=cv.parentElement.getBoundingClientRect();W=b.width;H=b.height;dp=Math.min(devicePixelRatio||1,2);cv.width=W*dp;cv.height=H*dp;e=hedefE();kirli=1;boya(performance.now())}
const boya=t=>{x.setTransform(dp,0,0,dp,0,0);ciz(x,{w:W,h:H,...e,...v,kara:KARA,zaman:az?900:t})};
const em=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
let on=0;function kare(t){requestAnimationFrame(kare);if(!hed&&!oku&&!tut&&t-on<30)return;const dt=Math.min(50,t-on);on=t;if(!gorunur||document.hidden)return;
 if(hed){const p=Math.min(1,(t-hed.t0)/hed.sure),k=em(p);v.rot=[hed.a[0]+hed.d[0]*k,hed.a[1]+hed.d[1]*k];if(p>=1)hed=null;kirli=1}
 else if(!tut&&hiz&&!az){v.rot[0]-=hiz*dt;v.halka-=hiz*dt*.18;kirli=1}
 if(oku){const g=(t-oku.t0)/oku.sure;v.ac=Math.min(10,g*11);kirli=1;if(g>=1){const f=oku.bitti;oku=0;f()}}
 if(kirli||(v.pin.length&&!az)){kirli=0;boya(t)}}
function git(lon,lat,sure=1500){const s=Math.max(-50,Math.min(50,lat*.86));hed={t0:performance.now(),sure:az?1:sure,a:[...v.rot],d:[K.wrap(lon-v.rot[0]),s-v.rot[1]]};hiz=0}
cv.onpointerdown=p=>{tut={x:p.clientX,y:p.clientY,r:[...v.rot]};hed=null;try{cv.setPointerCapture(p.pointerId)}catch{}};
cv.onpointermove=p=>{if(!tut)return;const k=57/e.r;v.rot=[tut.r[0]-(p.clientX-tut.x)*k,Math.max(-70,Math.min(70,tut.r[1]+(p.clientY-tut.y)*k))];kirli=1};
cv.onpointerup=cv.onpointercancel=()=>{tut=null;if(son)hiz=0};
const ro=new ResizeObserver(olc);ro.observe(cv.parentElement);const io=new IntersectionObserver(q=>{gorunur=q[0].isIntersecting});io.observe(cv);
// ---- giriş ----
function adimYap(a){uyg.dataset.adim=a;$('#not').hidden=a==='sonuc'||a==='soru'||a==='oku';olc()}
function girisYap(){for(const z of zmn)clearTimeout(z);zmn=[];oku=0;son=null;adim=0;hiz=.0045;const n=Date.now(),N=K.gok(n);Object.assign(v,{N,hat:cizgiler(N,K.gmst(n)),ac:10,vurgu:[],pin:[]});
 const yil=new Date().getFullYear(),ac=!!(d.saat||d.yer!=='Europe/Istanbul'),C={g:['Gün',Array.from({length:31},(_,i)=>[i+1,i+1])],a:['Ay',M.AY.map((m,i)=>[i+1,m])],y:['Yıl',Array.from({length:yil-1930},(_,i)=>[1930+i,1930+i])]};
 if(!d.y)Object.assign(d,{g:15,a:6,y:1995});
 pano.innerHTML=giris+`<form id="f" novalidate><div class="cark"><div class="bas" aria-hidden="true">${Object.values(C).map(q=>`<span>${q[0]}</span>`).join('')}</div>${Object.keys(C).map(k=>`<div class="tek" data-k="${k}" role="spinbutton" tabindex="0" aria-label="${C[k][0]}" aria-valuemin="${C[k][1][0][0]}" aria-valuemax="${C[k][1].at(-1)[0]}">${C[k][1].map(q=>`<div>${q[1]}</div>`).join('')}</div>`).join('')}</div>
 <div id="ek" ${ac?'':'hidden'}><div class="iki"><label class="kutu">Doğum saatin<input id="saat" type="time" value="${esc(d.saat)}"></label><label class="kutu">Doğduğun ülke<select id="yer">${M.YER.map(([a,b])=>`<option value="${a}"${a===d.yer?' selected':''}>${b}</option>`).join('')}</select></label></div></div>
 <p class="hata" id="hata" role="alert" hidden></p><button class="ana" type="submit">Haritamı aç</button><button class="duz" type="button" id="ekac" ${ac?'hidden':''}>Doğum saatimi biliyorum</button></form>`;
 $('#ekac').onclick=()=>{$('#ek').hidden=false;$('#ekac').hidden=true;$('#saat').focus();olc()};
 // kaydırmalı tarih: parmak, tekerlek, fareyle sürükleme, dokunma ve ok tuşları
 const SY=46,gunSay=()=>new Date(Date.UTC(d.y,d.a,0)).getUTCDate(),tek={};
 for(const el of document.querySelectorAll('.tek')){const k=el.dataset.k,l=C[k][1],ilk=l[0][0],it=[...el.children];let sx,yz,yazi='',tt=null,oy=0;
  const goster=n=>{it.forEach((q,i)=>q.classList.toggle('on',i===n));el.setAttribute('aria-valuenow',ilk+n);el.setAttribute('aria-valuetext',l[n][1])},sin=n=>Math.max(0,Math.min(l.length-1,n));
  const gitt=tek[k]=(n,y=true)=>{n=sin(n);d[k]=ilk+n;goster(n);el.scrollTo({top:n*SY,behavior:y&&!az?'smooth':'instant'})},el2=()=>{d.dok=d.el=true;$('#hata').hidden=true};gitt(d[k]-ilk,false);
  el.onscroll=()=>{const n=sin(Math.round(el.scrollTop/SY));d[k]=ilk+n;goster(n);clearTimeout(sx);sx=setTimeout(()=>{if(!tt&&d.g>gunSay())tek.g(gunSay()-1)},220)};
  el.onwheel=el2;el.onpointerdown=q=>{el2();oy=0;if(q.pointerType==='mouse'&&!q.button){tt={y:q.clientY,s:el.scrollTop};el.setPointerCapture(q.pointerId)}};
  el.onpointermove=q=>{if(!tt)return;const f=q.clientY-tt.y;if(Math.abs(f)>4)oy=1;if(oy){el.style.scrollSnapType='none';el.scrollTop=tt.s-f}};
  el.onpointerup=el.onpointercancel=()=>{if(!tt)return;tt=null;if(oy){gitt(Math.round(el.scrollTop/SY));setTimeout(()=>el.style.scrollSnapType='',400)}};
  el.onclick=q=>{if(oy)return;const u=el.getBoundingClientRect(),n=Math.floor((q.clientY-u.top)/SY)-1;if(n)gitt(d[k]-ilk+n)};
  el.onkeydown=q=>{const f={ArrowDown:1,ArrowUp:-1,PageDown:10,PageUp:-10}[q.key];if(f){q.preventDefault();el2();gitt(d[k]-ilk+f,false)}else if(/^\d$/.test(q.key)){el2();clearTimeout(yz);yazi+=q.key;yz=setTimeout(()=>yazi='',1200);const n=l.findIndex(([z])=>k==='y'?String(z).startsWith(yazi):String(z)===yazi);if(n>=0)gitt(n,false)}}}
 $('#f').onsubmit=q=>{q.preventDefault();d={...d,saat:$('#saat').value,yer:$('#yer').value};
  if(!d.dok){d.dok=true;const h=$('#hata');h.textContent='Önce doğum gününü kaydırarak seç. Zaten buysa bir kez daha bas.';h.hidden=false;return}
  d.g=Math.min(d.g,gunSay());
  cev={};adim=0;adimYap('soru');soruYap();scrollTo(0,0)};
 adimYap('giris')}
// ---- sorular ----
const MANZARA={d:'<rect width="100" height="130" fill="url(#pg)"/><circle cx="66" cy="44" r="13" fill="#fff8e6"/><path d="M0 78h100v52H0z" fill="#2240b4"/><path d="M50 84h32M58 92h22M54 101h34M62 111h20" stroke="#fff8e6" stroke-width="2.4" stroke-linecap="round" opacity=".75"/><path d="M14 92h34l-6 9H21z" fill="#101a66"/><path d="M30 90V58l16 30zM28 90V66L16 89z" fill="#ff6b47"/>',
m:'<rect width="100" height="130" fill="url(#pg)"/><path d="M0 92L30 50l20 26 22-40 28 46v48H0z" fill="#5d79ee"/><path d="M72 36l-12 22 8-3 5 8 6-9 7 5z" fill="#fff8e6"/><path d="M72 36l28 46v20L78 66z" fill="#3a54cc"/><path d="M0 108l24-24 22 20 24-14 30 22v18H0z" fill="#101a66"/><path d="M30 50l-9 13 7-1 4 5 5-6 4 2z" fill="#fff8e6"/>',
t:'<rect width="100" height="130" fill="url(#pg)"/><path d="M52 84c0-20 12-26 20-33 8 7 20 13 20 33z" fill="#101a66"/><path d="M72 51V40" stroke="#101a66" stroke-width="2.5"/><path d="M36 130V46l4-12 4 12v84z" fill="#101a66"/><path d="M33 62h14v4H33z" fill="#101a66"/><path d="M0 98l20-13 20 13v32H0z" fill="#fff8e6"/><path d="M-4 100l24-17 24 17-3 4-21-14L-1 104z" fill="#ff6b47"/><path d="M42 106l26-16 36 20v20H42z" fill="#efe6d2"/><path d="M38 109l30-20 36 21-3 5-33-19-27 18z" fill="#d94c2c"/><path d="M14 104h10v14H14zM62 108h9v12h-9z" fill="#2240b4"/>',
s:'<rect width="100" height="130" fill="url(#pg)"/><path d="M8 60h20v70H8zM70 50h22v80H70z" fill="#4560d8"/><path d="M24 74h22v56H24zM44 30h20v100H44zM54 18v14" fill="#101a66" stroke="#101a66" stroke-width="2"/><path d="M60 84h20v46H60z" fill="#22349c"/><path d="M49 40h4M56 40h4M49 50h4M56 60h4M49 70h4M56 70h4M30 84h4M38 92h4M30 102h4M66 94h4M73 94h4M66 106h4M77 62h4M84 72h4M14 72h4M56 90h3M49 100h4" stroke="#fff8e6" stroke-width="4.5"/><path d="M49 60h4M38 84h4M73 106h4M77 82h4" stroke="#ff6b47" stroke-width="4.5"/>'};
const kemer='M6 128V52C6 30 30 12 50 4C70 12 94 30 94 52V128z';
function soruYap(){const q=M.SORU[adim],p=q.k==='pencere';
 pano.innerHTML=`<div class="soru"><div class="adimlar" role="img" aria-label="Soru ${adim+1} / 5">${M.SORU.map((_,i)=>`<i class="${i<=adim?'ok':''}"></i>`).join('')}</div><h2 tabindex="-1">${q.s}</h2><div class="sec ${p?'pencere':''}">${q.o.map(([a,b,c])=>`<button type="button" data-c="${a}" aria-pressed="${cev[q.k]===a}">${p?`<svg viewBox="0 0 100 132" aria-hidden="true"><defs><clipPath id="k${a}"><path d="${kemer}"/></clipPath><linearGradient id="pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f48c0"/><stop offset=".65" stop-color="#35c9c1"/></linearGradient></defs><g clip-path="url(#k${a})">${MANZARA[a]}</g><path class="cer" d="${kemer}" fill="none" stroke="#f6efdd" stroke-width="5"/></svg>`:''}<b>${b}</b>${c?`<span>${c}</span>`:''}</button>`).join('')}</div><button class="duz" type="button" id="geri" style="margin-top:10px">Geri</button></div>`;
 pano.querySelector('.sec').onclick=e=>{const b=e.target.closest('button');if(!b)return;cev[q.k]=b.dataset.c;if(++adim<5){soruYap();v.rot[0]-=az?0:14;kirli=1}else okuYap()};
 $('#geri').onclick=()=>{if(adim--)soruYap();else girisYap()};olc();pano.querySelector('h2').focus({preventScroll:true})}
// ---- okuma ----
function dogum(){const[h,m]=(d.saat||'12:00').split(':');return K.utc(+d.y,+d.a,+d.g,+h,+m,d.yer)}
function okuYap(){const sure=az?400:6200,ms=dogum();son=K.hesapla(CT,ms,cev);adimYap('oku');hiz=.03;
 Object.assign(v,{N:son.N,hat:cizgiler(son.N,son.ng),ac:0,vurgu:[],pin:[]});
 pano.innerHTML=`<div class="oku"><h2 id="ok1">${M.OKU[0]}</h2><button class="duz" type="button" id="atla">Doğrudan sonuca geç</button></div>`;scrollTo(0,0);
 M.OKU.forEach((s,i)=>i&&zmn.push(setTimeout(()=>{const o=$('#ok1');if(o)o.textContent=s},sure*i/M.OKU.length)));
 oku={t0:performance.now(),sure,bitti:sonucYap};$('#atla').onclick=()=>{oku=0;sonucYap()}}
// ---- sonuç ----
// şehir adı: küçülmeden sığıyorsa tek satır (Santa Fe), sığmıyorsa kelimelerinden en dengeli iki satır (San / Francisco); punto en geniş satıra göre küçülür, kelime ortadan bölünmez
const olcu=(s,n)=>{x.save();x.font=`${n}px Marcellus, Georgia, serif`;const g=x.measureText(s).width;x.restore();return g};
const ikiye=ad=>{if(olcu(ad,100)<540)return [ad];const k=ad.split(' ');let en=[ad],g=1e9;for(let i=1;i<k.length;i++){const o=[k.slice(0,i).join(' '),k.slice(i).join(' ')],m=Math.max(...o.map(s=>olcu(s,100)));if(m<g){g=m;en=o}}return en};
function sigdir(){const el=$('.sonuc h2.ad');if(!el||!son)return;el.style.fontSize='';const n=parseFloat(getComputedStyle(el).fontSize),g=Math.max(...ikiye(son.top[0].c[0]).map(s=>olcu(s,n))),W=el.clientWidth-3;if(g>W)el.style.fontSize=Math.floor(n*W/g*2)/2+'px'}
const cizAd=b=>`${K.PL[b.p]} ${M.ACI[b.a]} çizgin`;
function burc(i){const f=t=>K.BURC[Math.floor(K.gok(t)[i].lon/30)];if(d.saat)return f(dogum());const a=f(K.utc(+d.y,+d.a,+d.g,0,0,d.yer)),b=f(K.utc(+d.y,+d.a,+d.g,23,59,d.yer));return a===b?a:`${a} ya da ${b}`}
function sonucYap(){for(const z of zmn)clearTimeout(z);zmn=[];const T=son.top,A=T[0],c=A.c,k=son.kac;v.ac=10;
 v.vurgu=[{p:A.bn.p,a:A.bn.a,renk:'mercan',ana:1},...T.slice(1).map(t=>({p:t.bn.p,a:t.bn.a,renk:'turkuaz'})),...(k?[{p:k.bb.p,a:k.bb.a,renk:'fil',kesik:1}]:[])].filter((q,i,l)=>l.findIndex(z=>z.p===q.p&&z.a===q.a)===i);
 v.pin=[...(k?[{lon:k.c[2],lat:k.c[3],ad:k.c[0],tip:'kac'}]:[]),...T.slice(1).map(t=>({lon:t.c[2],lat:t.c[3],ad:t.c[0],tip:'y'})),{lon:c[2],lat:c[3],ad:c[0],tip:'ana'}].reverse();
 const tut=['pencere','iklim','tempo','yol'].filter((q,i)=>A.t[i]===1&&M.TUTAN[q][cev[q]]).map(q=>M.TUTAN[q][cev[q]]),yl=A.bs.v>.3&&A.bs.km<700,g=new Date(Date.UTC(2027,d.a-1,d.g)),uz=A.uz<60?'belki zaten oradasın':`İstanbul'dan ${sayi(Math.round(A.uz/10)*10)} km`;
 const yn=(t,b)=>`${cizAd(b)} ${yuv(b.km)} geçiyor`;
 pano.innerHTML=`<div class="sonuc"><p class="kim">2027 için yıldızların cevabı</p><h2 class="ad" tabindex="-1">${ikiye(c[0]).map(esc).join(' <br>')}</h2><button class="asagi" type="button" id="asagi" aria-label="Aşağı kaydır, devamı var"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5v15M5.5 13l6.5 6.5 6.5-6.5"/></svg></button><p class="yer">${esc(c[1])}, ${uz}</p><p class="soz">${esc(c[7])}</p>
 <div class="satir m">${gl(A.bn.p)}<div><b>${yn(A,A.bn)}</b><p>${M.IYI[A.bn.p][A.bn.a]}</p></div></div>
 <div class="satir">${gl(yl?A.bs.p:0)}<div><b>Yeni yaşın ${g.getUTCDate()} ${M.AY[g.getUTCMonth()]} 2027'de başlıyor</b><p>${yl?M.YIL[A.bs.p]:M.YIL_YOK}</p></div></div>
 ${tut.length?`<div class="satir"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg><div><b>Senin istediklerin</b><p>${tut.join(', ')}</p></div></div>`:''}
 <div class="dugme"><button class="ana" type="button" id="kartac">Şehir kartımı yap</button><button class="duz" type="button" id="bastan">Baştan başla</button></div>
 ${merak&&d.el?`<div class="merak" id="merak"><p id="mrk">Merak ettik. <span>İsteğe bağlı, yalnız burcunla birlikte sayılır.</span></p><div role="group" aria-labelledby="mrk"><button type="button" data-m="k">Kadın</button><button type="button" data-m="e">Erkek</button><button class="duz" type="button" data-m="">Geç</button></div></div>`:''}
 ${k?`<div class="kac"><small>2027'de uzak dur</small><h3>${esc(k.c[0])}</h3><p><b style="font-weight:600">${yn(k,k.bb)}.</b> ${M.KOTU[k.bb.p][k.bb.a]}</p><button class="duz" type="button" data-git="k">Haritada gör</button></div>`:''}
 <div class="yedek"><h3>Kapısı aralık üç şehir</h3>${T.slice(1).map((t,i)=>`<button type="button" data-git="${i+1}"><span class="ad">${esc(t.c[0])}</span><small>${esc(t.c[1])}, ${K.PL[t.bn.p]} ${M.ACI[t.bn.a]} çizgisi</small><span>${esc(t.c[7])}</span></button>`).join('')}</div>
 <div class="sema"><h3>Doğduğun anın gökyüzü</h3><ul>${K.PL.map((p,i)=>`<li>${gl(i)}<span>${p}<em>${burc(i)}</em></span></li>`).join('')}</ul>${d.saat?'':'<p>Doğum saatin olmadığı için öğlen on iki alındı. Saatini bulursan çizgiler, belki şehir de değişir.</p>'}</div></div>`;
 pano.querySelectorAll('[data-git]').forEach(b=>b.onclick=()=>{const t=b.dataset.git==='k'?k:T[b.dataset.git];git(t.c[2],t.c[3]);if(innerWidth<900)scrollTo({top:0,behavior:az?'auto':'smooth'})});
 const tr=[d.g,d.a,d.y].join('.');say(d.el&&!sayildi.has(tr)?{s:c[0],g:+d.g,a:+d.a,y:+d.y}:{s:c[0]});sayildi.add(tr);
 if(merak&&d.el)$('#merak').onclick=q=>{const b=q.target.closest('button');if(!b)return;merak=false;const m=$('#merak');if(!b.dataset.m){m.remove();return}say({c:b.dataset.m,b:K.BURC[Math.floor(K.gok(dogum())[0].lon/30)]});m.innerHTML='<p role="status">Teşekkürler, sayıldı.</p>'};
 $('#bastan').onclick=()=>{girisYap();scrollTo(0,0)};$('#kartac').onclick=kartAc;$('#asagi').onclick=()=>scrollTo({top:scrollY+pano.querySelector('.satir').getBoundingClientRect().top-10,behavior:az?'auto':'smooth'});adimYap('sonuc');sigdir();scrollTo(0,0);git(c[2],c[3],2200);pano.querySelector('h2').focus({preventScroll:true})}
// ---- şehir kartı ----
async function kartCiz(){const c=document.createElement('canvas'),w=c.width=1080,h=c.height=1920,y=c.getContext('2d');try{await Promise.all([document.fonts.load('60px Marcellus','Şğıİ'),document.fonts.load('40px "Albert Sans"','Şğıİ')])}catch{}
 const A=son.top[0],q=A.c,f=document.createElement('canvas');f.width=1080;f.height=1180;
 y.fillStyle='#1b2b94';y.fillRect(0,0,w,h);ciz(f.getContext('2d'),{w:1080,h:1180,cx:540,cy:610,r:365,rot:[q[2],Math.max(-50,Math.min(50,q[3]*.86))],halka:v.halka,N:v.N,hat:v.hat,ac:10,vurgu:v.vurgu,pin:v.pin,kara:KARA,zaman:900});y.drawImage(f,0,0);
 const S='Marcellus, Georgia, serif',B='"Albert Sans", system-ui, sans-serif',yaz=(t,X,Y,font,r)=>{y.font=font;y.fillStyle=r;y.fillText(t,X,Y)},sig=(t,b,g)=>{let s=b;do{y.font=`${s}px ${S}`;s-=4}while(y.measureText(t).width>g&&s>40);return s+4},sar=(t,g)=>{const o=[''];for(const k of t.split(' ')){const z=(o[o.length-1]+' '+k).trim();if(y.measureText(z).width>g)o.push(k);else o[o.length-1]=z}return o},den=(t,g)=>{const n=sar(t,g).length;while(g>300&&sar(t,g-20).length===n)g-=20;return sar(t,g)};
 y.textAlign='center';y.textBaseline='alphabetic';yaz('Yıldızname 2027',540,92,`46px ${S}`,'#f6efdd');
 yaz('Yıldızlar beni buraya çağırıyor',540,1222,`38px ${B}`,'#c9d0f6');const b=sig(q[0],168,960);yaz(q[0],540,1222+b*.98,`${b}px ${S}`,'#f6efdd');let Y=1222+b*.98+66;yaz(`${q[1]}  ·  ${K.PL[A.bn.p]} ${M.ACI[A.bn.a]} çizgisi`,540,Y,`600 36px ${B}`,'#35c9c1');
 y.font=`44px ${S}`;Y+=74;for(const s of den(q[7],900)){yaz(s,540,Y,`44px ${S}`,'#f6efdd');Y+=56}
 y.fillStyle='#ff6b47';y.fillRect(0,1690,w,230);y.textAlign='left';const k=son.kac;if(k){yaz('Uzak durduğum şehir',70,1758,`600 32px ${B}`,'#1a0d3c');const s=sig(k.c[0],82,520);yaz(k.c[0],70,1842,`${s}px ${S}`,'#1a0d3c')}
 y.textAlign='right';yaz('Seninki neresi?',1010,1842,`52px ${S}`,'#1a0d3c');y.textAlign='left';yaz('dogancansk.com',70,1892,`500 28px ${B}`,'#1a0d3c');return c}
async function kartAc(){const o=$('#kart'),b=$('#kartac');b.disabled=true;const c=await kartCiz(),bl=await new Promise(r=>c.toBlob(r,'image/png')),url=URL.createObjectURL(bl),ad='yildizname-2027.png',dos=new File([bl],ad,{type:'image/png'}),q=son.top[0].c,metin=`Yıldızlar 2027 için bana ${q[0]} dedi${son.kac?`, uzak duracağım şehir ${son.kac.c[0]}`:''}. Seninki neresi? https://dogancansk.com/visuals/yildizname/`;b.disabled=false;
 const art=!!window.claude?.use;let ind=null;o.innerHTML=`<img alt="Şehir kartı: ${esc(q[0])}" src="${url}"><div><button class="ana" type="button" id="kyd" hidden>Görseli kaydet</button><p id="kn">Kaydetmek için görsele basılı tut.</p><div class="alt2"><button class="duz" type="button" id="kop">Metni kopyala</button><button class="duz" type="button" id="kapa">Kapat</button></div></div>`;o.hidden=false;
 const kap=()=>{o.hidden=true;o.innerHTML='';URL.revokeObjectURL(url);removeEventListener('keydown',es);b.focus()},es=e=>e.key==='Escape'&&kap();addEventListener('keydown',es);$('#kapa').onclick=kap;$('#kapa').focus();
 $('#kop').onclick=async()=>{try{await navigator.clipboard.writeText(metin);$('#kop').textContent='Kopyalandı'}catch{$('#kn').textContent=metin}};
 const ky=$('#kyd');if(art){ind=await window.claude.use('downloads').catch(()=>null);if(!ind||o.hidden)return;ky.hidden=false;$('#kn').textContent='Görsele basılı tutarak da kaydedebilirsin.';ky.onclick=async()=>{try{await ind.save({filename:ad,data:bl})}catch{$('#kn').textContent='Kaydedilmedi. Görsele basılı tutup kaydedebilirsin.'}}}
 else{ky.hidden=false;$('#kn').textContent='Görsele basılı tutarak da kaydedebilirsin.';const pay=navigator.canShare?.({files:[dos]})&&matchMedia('(pointer:coarse)').matches;if(pay)ky.textContent='Paylaş ya da kaydet';ky.onclick=async()=>{if(pay){try{await navigator.share({files:[dos],text:metin})}catch{}}else{const a=document.createElement('a');a.href=url;a.download=ad;a.click()}}}}
$('#bas').onclick=()=>{girisYap();scrollTo(0,0)};
girisYap();document.fonts?.ready.then(()=>{kirli=1;sigdir()});addEventListener('resize',sigdir);requestAnimationFrame(kare);
