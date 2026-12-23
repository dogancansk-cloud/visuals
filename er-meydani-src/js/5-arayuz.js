// Dükkân ekranı, sürükle-bırak, pencereler, kayıt, oyun akışı
const {K:KRT,H:KAH,HAR,AYAR:AYR}=Oyun;
let G=null,BEN=null,mesgul=false,hedef=null,secili=null,uyari=0;
const ui=$('ui'),kok=$('kok');
const oku=(k,d)=>{try{const v=localStorage.getItem('em-'+k);return v===null?d:JSON.parse(v)}catch(e){return d}};
const yaz=(k,v)=>{try{v===null?localStorage.removeItem('em-'+k):localStorage.setItem('em-'+k,JSON.stringify(v))}catch(e){}};
const bekle=ms=>new Promise(r=>setTimeout(r,ms/(window.__hizli||1)));
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!==undefined)e.innerHTML=h;return e};
const svg=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IKON[n]}"/></svg>`;
const yildiz=n=>'★'.repeat(n);

// ---------- ekran ölçüsü: telefon dik tutulursa oyun kendini yan çevirir ----------
let EK={u:1,dik:false,W:812,H:372,w:0};
function olc(){
  const w=innerWidth,h=innerHeight,dik=h>w&&w<640&&matchMedia('(pointer:coarse)').matches,W=dik?h:w,H=dik?w:h,cs=getComputedStyle($('cihaz')),p=['Top','Right','Bottom','Left'].map(k=>parseFloat(cs['padding'+k])||0);
  const[ust,sag,alt,sol]=dik?[p[1],p[2],p[3],p[0]]:p;
  kok.style.cssText=`width:${W}px;height:${H}px;transform:${dik?`translateX(${w}px) rotate(90deg)`:'none'}`;
  const iw=W-Math.max(8,sol)-Math.max(8,sag),ih=H-Math.max(6,ust)-Math.max(6,alt*.6),u=Math.min(iw/800,ih/366),LW=iw/u,LH=Math.min(ih/u,LW*.72),bosluk=(ih-LH*u)/2;
  ui.style.cssText=`width:${LW}px;height:${LH}px;transform:translate(${Math.max(8,sol)}px,${Math.max(6,ust)+bosluk}px) scale(${u})`;
  const kw=Math.min((LW-46-104-16-8)/7-7,(LH-10-14)/3*.83,150),kh=Math.min(kw*1.27,(LH-10-14)/3-11);
  ui.style.setProperty('--kw',kw.toFixed(1)+'px');ui.style.setProperty('--kh',kh.toFixed(1)+'px');ui.style.setProperty('--ka',Math.max(7,Math.min(16,kw*.1)).toFixed(1)+'px');
  EK={u,dik,w,sx:Math.max(8,sol),sy:Math.max(6,ust)+bosluk,LW,LH,kw,kh};guvenli=Math.max(sol,sag)*cam.W/Math.max(1,W)/cam.S;if(G&&!$('dukkan').hidden)ciz()}
// parmağın yerini oyun ölçüsüne çevirir
const nokta=e=>{const x=EK.dik?e.clientY:e.clientX,y=EK.dik?EK.w-e.clientX:e.clientY;return[(x-EK.sx)/EK.u,(y-EK.sy)/EK.u]};
const konum=n=>{let x=0,y=0,q=n;while(q&&q!==ui){x+=q.offsetLeft;y+=q.offsetTop;q=q.offsetParent}return{x,y,w:n.offsetWidth,h:n.offsetHeight}};
const icinde=(n,x,y,p=0)=>{const r=konum(n);return x>=r.x-p&&x<=r.x+r.w+p&&y>=r.y-p&&y<=r.y+r.h+p};

// ---------- kart ----------
function resim(cnv,id,oran){cnv.width=240;cnv.height=Math.round(240*oran);const s=sanat(id),h=Math.min(300,cnv.height);cnv.getContext('2d').drawImage(s,0,Math.min(300-h,oran>1?18:34),240,h,0,0,240,cnv.height)}
const kisa=u=>{const b=KRT[u.k],a=Object.keys(u.an).filter(q=>u.an[q]).map(q=>Oyun.AD[q]).join(', ');const k=u.al?b.kisaAl:b.kisa;return a&&k?(a+k).length>33?k:`${a}. ${k}`:a||k||''};
function kart(u,yer,masa){
  const b=KRT[u.k],m=u.al?2:1,a=masa?Oyun.guc(masa,u):u.a,n=el('div','k'+(u.al?' al':'')+(u.an.siper?' siper':'')+(u.an.nazar||u.gnazar?' nazar':'')+(u.an.zehir||u.gzehir?' zehir':'')+(u.golge?' golge':''));
  n.dataset.i=u.i;n.dataset.yer=yer;const t=kisa(u);
  n.innerHTML=`<canvas></canvas><i class="kd">${b.k}</i><i class="tr" style="background:${TRENK[b.tur]}">${svg(b.tur)}</i><div class="an">${['siper','nazar','zehir','yd','cv','savurma','kenet'].filter(q=>u.an[q]||(q==='nazar'&&u.gnazar)||(q==='zehir'&&u.gzehir)).concat(u.golge?['golge']:[],b.vasiyet?['vasiyet']:[]).slice(0,4).map(q=>`<i style="background:${ARENK[q]}">${svg(q)}</i>`).join('')}</div><b class="a${a>b.a*m?' y':''}">${a}</b><b class="c${u.c>b.c*m?' y':''}">${u.c}</b><div class="m"><b>${b.ad}</b><span>${t}</span></div>`;
  const kw=EK.kw||90,kh=EK.kh||112;resim(n.firstChild,u.k,kh*.6/kw);const ad=n.querySelector('.m b');if(b.ad.length>13)ad.style.fontSize=`${Math.max(9.5,12*13/b.ad.length)*Math.max(1,kw/96)}px`;else if(kw>100)ad.style.fontSize=12*kw/94+'px';if(kw>100){const s=n.querySelector('.m span');s.style.fontSize=10.2*kw/94+'px';s.style.lineHeight=10.8*kw/94+'px'}
  n.setAttribute('role','button');n.setAttribute('aria-label',`${b.ad}, ${a} saldırı, ${u.c} can. ${t}`);return n}

// ---------- çizim ----------
let yerler=new Map();
function ciz(ilk){
  const p=BEN,eski=yerler;yerler=new Map();const bolge={ust:p.dukkan,masa:p.masa,el:p.el};
  for(const id in bolge){const z=$(id);z.replaceChildren(...bolge[id].map(u=>kart(u,id,id==='masa'?p.masa:null)))}
  // el: sığmayınca kartlar üst üste biner
  const n=p.el.length,w=$('el').clientWidth-26;ui.style.setProperty('--eb',(n>1?Math.min(9,(w-EK.kw*n)/(n-1)):0)+'px');
  if(!n)$('el').append(el('i','bos','Elin boş. Aldığın kartlar buraya gelir.'));
  $('masa').classList.toggle('bos',!p.masa.length);
  if(!p.masa.length)$('masa').append(Object.assign(el('div','',p.el.length?'Elindeki kartı buraya sürükle':'Yukarıdan bir savaşçı al: aşağı sürükle ya da dokun'),{id:'bosyazi'}));
  $('ust').classList.toggle('donuk',!!p.donuk);
  $('para').textContent=p.altin;$('can').textContent=Math.max(0,p.can);$('turno').textContent=`Tur ${G.tur}`;
  $('yukselt').innerHTML=p.kademe<6?`<span>Yükselt<span class="yil">${yildiz(p.kademe)}</span></span><span class="bd">${p.bedel}</span>`:`<span>En üst<span class="yil">${yildiz(6)}</span></span>`;
  $('dondur').innerHTML=p.donuk?'Çöz':'Dondur';$('dondur').setAttribute('aria-pressed',!!p.donuk);
  const kap=(id,v)=>$(id).setAttribute('aria-disabled',v);kap('yukselt',p.kademe>=6||p.altin<p.bedel);kap('yenile',p.altin<1);
  const h=KAH[p.kh],e=Oyun.gucHali(G,p),g=$('guc');g.innerHTML=`${h.guc}${h.yap?`<u>${h.bedel||'bedava'}</u>`:''}`;kap('guc',!!e);g.classList.toggle('hazir',!e);
  const cb=$('ben').firstChild;if(cb.dataset.k!==p.kh){resim(cb,p.kh,1.25);cb.dataset.k=p.kh}
  $('oyuncular').replaceChildren(...Oyun.siralama(G).map(q=>{const b=el('button','oy'+(q===p?' ben':'')+(q.sira?' olu':''),`<canvas></canvas><b>${q.sira?'✕':Math.max(0,q.can)}</b>`);resim(b.firstChild,q.kh,1);b.dataset.oy=q.n;b.setAttribute('aria-label',`${KAH[q.kh].ad}, ${q.can} can`);return b}));
  // kayarak yer değiştirme
  let s=0;for(const n of ui.querySelectorAll('#ust .k,#masa .k,#el .k')){const i=n.dataset.i,r=konum(n);yerler.set(i,r);const o=eski.get(i);
    if(o){const dx=o.x-r.x,dy=o.y-r.y;if(Math.abs(dx)+Math.abs(dy)>2)n.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:210,easing:'cubic-bezier(.2,.9,.3,1)'})}
    else n.animate([{transform:n.dataset.yer==='ust'?'translateY(-60px) rotate(-6deg)':'scale(.3)',opacity:0},{transform:'none',opacity:1}],{duration:240,delay:n.dataset.yer==='ust'?45*s++:0,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'})}
  if(hedef)hedefCiz();if($('kesif').hidden&&p.kesif.length)kesifAc()}
const kartBul=i=>ui.querySelector(`#masa .k[data-i="${i}"],#el .k[data-i="${i}"],#ust .k[data-i="${i}"]`);
function ucanYazi(n,t,renk){if(!n)return;const r=konum(n),y=el('div','uc',t);y.style.left=r.x+r.w/2+'px';y.style.top=r.y+r.h*.42+'px';if(renk)y.style.color=renk;ui.append(y);y.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(-50%,-70%) scale(1.25)',opacity:1,offset:.25},{transform:'translate(-50%,-190%) scale(1)',opacity:0}],{duration:950}).onfinish=()=>y.remove();
  n.animate([{filter:'brightness(1)'},{filter:'brightness(1.7) drop-shadow(0 0 10px #9dff6a)'},{filter:'brightness(1)'}],{duration:480})}
let ipz=0;function ipucu(t,ms=1500){const n=$('ipucu');n.textContent=t;n.hidden=false;clearTimeout(ipz);ipz=setTimeout(()=>{n.hidden=true},ms)}
// kurallardan gelen olayları gösterir. canli: kart üstündeki sayıları da değiştir (tur sonu)
async function olaylar(canli){const p=BEN,l=p.olay;while(l.length){const e=l.shift();if(e.t==='savas')return;
  if(e.t==='guc'){SES.guc();for(const d of e.l){const n=kartBul(d.i);if(!n)continue;ucanYazi(n,`+${d.da}/+${d.dc}`);if(canli){const a=n.querySelector('.a'),c=n.querySelector('.c');if(d.da){a.textContent=+a.textContent+d.da;a.classList.add('y')}if(d.dc){c.textContent=+c.textContent+d.dc;c.classList.add('y')}}}if(canli)await bekle(430)}
  if(e.t==='sira'&&canli){const n=kartBul(e.i);if(n)n.animate([{transform:'none'},{transform:'translateY(-9px) scale(1.06)'},{transform:'none'}],{duration:320})}
  if(e.t==='anahtar'){SES.can();ucanYazi(kartBul(e.i),e.k==='golge'?'Gölge':Oyun.AD[e.k],e.k==='nazar'?'#9fd4ff':'#fff')}
  if(e.t==='can'&&!canli){SES.hayir();ucanYazi($('ben'),'-'+e.n,'#ff9a8c')}
  if(e.t==='ucle'){SES.ucle();ipucu(`Üçleme! Altın ${KRT[e.k].ad} elinde`,1700);const n=kartBul(e.i);if(n)n.animate([{transform:'scale(1.9) rotate(-8deg)',filter:'brightness(3)'},{transform:'none',filter:'none'}],{duration:620,easing:'cubic-bezier(.2,1.2,.3,1)'})}
  if(e.t==='maya'){SES.ucle();ipucu('Göl maya tuttu!')}
  if(e.t==='hediye'){SES.can();ipucu('Atölyeden bedava bir Otomat geldi')}}}

// ---------- hareketler ----------
function yap(ad,...a){const s=HAR[ad](G,BEN,...a);if(typeof s==='string'){SES.hayir();ipucu(s);return false}uyari=0;detayKapat();kaydet();ciz();olaylar();return true}
const kaydet=()=>yaz('kayit',G);
function hareketAl(i){if(yap('al',i)){SES.altin();return true}}
function hareketSat(i){if(yap('sat',i)){SES.altin();return true}}
function oyna(i,j){const u=BEN.el.find(u=>u.i===i);if(!u)return;if(BEN.masa.length>=AYR.masa){SES.hayir();ipucu('Masa dolu, önce bir kart sat');return}
  const h=Oyun.hedefler(BEN,u);if(h.length){hedefBasla(`${KRT[u.k].ad}: bir savaşçı seç`,h.map(q=>q.i),q=>{if(yap('oyna',i,j,q))SES.koy()},i);return}if(yap('oyna',i,j))SES.koy()}
function gucKullan(){const e=Oyun.gucHali(G,BEN),h=KAH[BEN.kh];if(e){gucDetay(e);return}if(h.hedef){hedefBasla(`${h.guc}: bir savaşçı seç`,BEN.masa.filter(h.hedef).map(u=>u.i),q=>yap('guc',q)&&SES.can());return}if(yap('guc'))SES.can()}
function hedefBasla(t,l,f,kaynak){detayKapat();hedef={l,f,kaynak};$('secim').hidden=false;$('secim').firstChild.textContent=t;hedefCiz()}
function hedefCiz(){for(const n of ui.querySelectorAll('#masa .k,#el .k,#ust .k')){const i=+n.dataset.i;n.classList.toggle('hedef',n.dataset.yer==='masa'&&hedef.l.includes(i));n.classList.toggle('solgun',!(n.dataset.yer==='masa'&&hedef.l.includes(i))&&i!==hedef.kaynak)}}
function hedefBitir(){hedef=null;$('secim').hidden=true;for(const n of ui.querySelectorAll('.hedef,.solgun'))n.classList.remove('hedef','solgun')}

// ---------- ayrıntı penceresi ----------
function detayKapat(){$('detay').hidden=true;secili=null;for(const n of ui.querySelectorAll('.k.sec'))n.classList.remove('sec')}
function detayYaz(n,h,dug=[]){const d=$('detay');d.innerHTML=h;if(dug.length){const s=el('div','dug');for(const[t,f,c]of dug){const b=el('button',c||'',t);b.onclick=e=>{e.stopPropagation();f()};s.append(b)}d.append(s)}d.hidden=false;
  const r=konum(n),w=236,hh=d.offsetHeight;let x=r.x+r.w+12;if(x+w>EK.LW-2)x=r.x-w-12;if(x<2)x=Math.max(2,Math.min(EK.LW-w-2,r.x+r.w/2-w/2));d.style.left=x+'px';d.style.top=Math.max(2,Math.min(EK.LH-hh-2,r.y+r.h/2-hh/2))+'px'}
function kartYazi(u){const b=KRT[u.k],an=Object.keys(u.an).filter(q=>u.an[q]),m=u.al?2:1,y=u.al?b.alt:b.yazi;
  return`<h2>${u.al?'Altın ':''}${b.ad}</h2><div class="ust" style="color:${TRENK[b.tur]}">${b.tur}, kademe ${b.k}, ${u.a} saldırı, ${u.c} can</div>${y?`<p>${y}</p>`:''}${an.map(q=>`<p class="kel"><b>${Oyun.AD[q]}:</b> ${Oyun.ACIK[q]}</p>`).join('')}${/Vasiyet/.test(y)&&!/Vasiyetler/.test(y)?'<p class="kel"><b>Vasiyet:</b> Ölünce çalışır.</p>':''}${/^Gelişte/.test(y)?'<p class="kel"><b>Gelişte:</b> Elden masaya koyunca çalışır.</p>':''}${u.gzehir?'<p class="kel"><b>Bu savaşta:</b> Zehir</p>':''}${u.golge?'<p class="kel"><b>Bu savaşta:</b> 3/3 gölgesi de dövüşür.</p>':''}${!u.al&&!b.cocuk?`<p class="altin"><b>Altın olursa ${b.a*2}/${b.c*2}</b>${b.alt?': '+b.alt:''}</p>`:''}`}
function kartDetay(n){const i=+n.dataset.i,yer=n.dataset.yer,u=[...BEN.dukkan,...BEN.masa,...BEN.el].find(u=>u.i===i);if(!u)return;if(secili===i){detayKapat();return}detayKapat();secili=i;n.classList.add('sec');SES.kart();const d=[];
  if(yer==='ust')d.push(['Satın al (3)',()=>hareketAl(i),'nar']);
  if(yer==='el'){d.push(['Oyna',()=>{detayKapat();oyna(i,BEN.masa.length)},'nar']);if(u.an.kenet&&BEN.masa.some(q=>KRT[q.k].tur==='Otomat'))d.push(['Kenetle',()=>hedefBasla('Hangi Otomat’a kenetlensin?',BEN.masa.filter(q=>KRT[q.k].tur==='Otomat').map(q=>q.i),h=>yap('oyna',i,0,0,h)&&SES.koy(),i)])}
  if(yer==='masa')d.push([`Sat (+${KRT[u.k].satis?KRT[u.k].satis*(u.al?2:1):1})`,()=>hareketSat(i),'alt_']);
  detayYaz(n,kartYazi(yer==='masa'?Object.assign({},u,{a:Oyun.guc(BEN.masa,u)}):u),d)}
function gucDetay(e){const h=KAH[BEN.kh];detayKapat();detayYaz($('guc'),`<h2>${h.guc}</h2><div class="ust">${h.ad}${h.yap?`, ${h.bedel?h.bedel+' altın':'bedava'}`:''}</div><p>${h.yazi}</p>${e&&h.yap?`<p class="kel"><b>${e}.</b></p>`:''}`)}
function oyuncuDetay(n,q){const h=KAH[q.kh],t=Oyun.anaTur(q);detayKapat();detayYaz(n,`<h2>${h.ad}</h2><div class="ust">${q===BEN?'Sen':'Rakip'}, ${q.sira?`${q.sira}. sırada elendi`:`${Math.max(0,q.can)} can, kademe ${q.kademe}`}</div><p><b>${h.guc}:</b> ${h.yazi}</p>${t?`<p class="kel">En çok ${t.t} kartı var (${t.n}).</p>`:''}${q.sonuc!==undefined&&!q.sira?`<p class="kel">Son savaş: ${q.sonuc>0?'kazandı':q.sonuc<0?'kaybetti':'berabere'}.</p>`:''}`)}

// ---------- keşif: 3 karttan 1'i ----------
function secKart(k,al){const u=Oyun.kalip({no:0},k,al),b=KRT[k],n=el('button','sk',`<canvas></canvas><i class="g a">${u.a}</i><i class="g c">${u.c}</i><b class="ad">${b.ad}</b><em style="color:${TRENK[b.tur]}">${b.tur}, kademe ${b.k}</em><span>${[Object.keys(u.an).map(q=>Oyun.AD[q]+'.').join(' '),b.yazi].filter(Boolean).join(' ')}</span>`);resim(n.firstChild,k,.726);return n}
function kesifAc(){const p=BEN,k=p.kesif[0];if(!k)return;detayKapat();const z=$('kesif'),s=el('div','buyuk');for(const id of k.l){const n=secKart(id);const v=[...p.masa,...p.el].filter(u=>u.k===id&&!u.al).length;if(v)n.append(el('em','',`<br>Sende ${v} tane var`));n.onclick=()=>{z.hidden=true;if(yap('kesif',id))SES.can()};s.append(n)}
  const b=el('button','','Masaya bak');b.style.cssText='height:40px;min-width:140px;font-size:15px';b.onclick=()=>{z.hidden=true;const g=$('secim');g.hidden=false;g.firstChild.textContent='Seçim bekliyor';g.dataset.k=1;$('vazgec').textContent='Seçime dön'};
  z.replaceChildren(el('h2','','Birini seç, eline gelsin'),s,b);z.hidden=false}
$('vazgec').onclick=()=>{const g=$('secim');if(g.dataset.k){delete g.dataset.k;$('vazgec').textContent='Vazgeç';g.hidden=true;kesifAc();return}hedefBitir()};

// ---------- sürükle-bırak ----------
let sur=null;
ui.addEventListener('pointerdown',e=>{sesAc();if(mesgul||$('dukkan').hidden||e.button>0)return;const t=e.target;
  if(t.closest('.perde,.sayfa,#detay,#secim'))return;const n=t.closest('#dukkan .k');
  if(hedef){if(n&&n.dataset.yer==='masa'&&hedef.l.includes(+n.dataset.i)){const f=hedef.f;hedefBitir();f(+n.dataset.i)}else if(!t.closest('button')){hedefBitir()}return}
  if(BEN.kesif.length&&n){return}
  if(!n){if(!t.closest('button'))detayKapat();return}
  const[x,y]=nokta(e);sur={n,i:+n.dataset.i,yer:n.dataset.yer,x,y,id:e.pointerId,on:false}});
addEventListener('pointermove',e=>{if(!sur||e.pointerId!==sur.id)return;const[x,y]=nokta(e);
  if(!sur.on){if(Math.hypot(x-sur.x,y-sur.y)<9)return;sur.on=true;detayKapat();const r=konum(sur.n);sur.dx=sur.x-r.x;sur.dy=sur.y-r.y;sur.k=sur.n.cloneNode(true);const c=sur.k.firstChild;c.width=sur.n.firstChild.width;c.height=sur.n.firstChild.height;c.getContext('2d').drawImage(sur.n.firstChild,0,0);sur.k.classList.add('suru');ui.append(sur.k);sur.n.classList.add('gitti');SES.kart();
    if(sur.yer==='masa'){const u=BEN.masa.find(u=>u.i===sur.i),s=el('div','',`Satmak için buraya bırak: +${KRT[u.k].satis?KRT[u.k].satis*(u.al?2:1):1} altın`);s.id='satalan';$('ust').append(s)}}
  sur.k.style.transform=`translate(${x-sur.dx}px,${y-sur.dy}px) scale(1.08)`;
  // bırakılacak yeri göster
  const mz=$('masa'),ust=sur.yer==='masa'&&icinde($('ust'),x,y,8);if($('satalan'))$('satalan').classList.toggle('uzerinde',ust);
  const im=$('imlec');im&&im.remove();sur.kenet=null;for(const q of ui.querySelectorAll('#masa .hedef'))q.classList.remove('hedef');
  if(sur.yer==='ust'){const v=y>konum($('ust')).y+konum($('ust')).h;$('el').style.boxShadow=v?'inset 0 0 0 3px #7dff5a':''}
  else if(y>konum(mz).y-14&&y<konum(mz).y+konum(mz).h+(sur.yer==='masa'?200:6)&&!ust){const l=[...mz.querySelectorAll('.k')].filter(q=>+q.dataset.i!==sur.i);let j=0;for(const q of l){const r=konum(q);if(x>r.x+r.w/2)j++}sur.j=j;
    const u=sur.yer==='el'&&BEN.el.find(u=>u.i===sur.i);if(u&&u.an.kenet){const h=l.find(q=>{const r=konum(q);return x>r.x+r.w*.22&&x<r.x+r.w*.78&&KRT[BEN.masa.find(m=>m.i===+q.dataset.i).k].tur==='Otomat'});if(h){sur.kenet=+h.dataset.i;h.classList.add('hedef')}}
    if(!sur.kenet){const m=konum(mz),a=l[j-1]&&konum(l[j-1]),b=l[j]&&konum(l[j]);if(a||b){const i=el('div');i.id='imlec';i.style.left=((a&&b?(a.x+a.w+b.x)/2:a?a.x+a.w+6:b.x-6)-m.x-2)+'px';mz.append(i)}mz.classList.toggle('uzerinde',sur.yer==='el')}}
  else{sur.j=undefined;mz.classList.remove('uzerinde')}});
function birak(e,iptal){if(!sur||e.pointerId!==sur.id)return;const s=sur;sur=null;if(!s.on){if(!iptal)kartDetay(s.n);return}
  const[x,y]=nokta(e),ustte=icinde($('ust'),x,y,8);s.k.remove();s.n.classList.remove('gitti');$('imlec')&&$('imlec').remove();$('satalan')&&$('satalan').remove();$('masa').classList.remove('uzerinde');$('el').style.boxShadow='';for(const q of ui.querySelectorAll('#masa .hedef'))q.classList.remove('hedef');
  if(iptal)return;const b=(i=>{yerler.set(String(s.i),{x:x-s.dx,y:y-s.dy,w:0,h:0});return i})(s.i);
  let oldu=false;
  if(s.yer==='ust'){if(!ustte)oldu=hareketAl(b)}
  else if(s.yer==='masa'){if(ustte)oldu=hareketSat(b);else if(s.j!==undefined){oldu=yap('tasi',b,s.j);SES.koy()}}
  else if(s.kenet){oldu=yap('oyna',b,0,0,s.kenet);if(oldu)SES.koy()}else if(s.j!==undefined){oyna(b,s.j);oldu=!hedef}
  if(!oldu)ciz()}
addEventListener('pointerup',e=>birak(e));addEventListener('pointercancel',e=>birak(e,true));
addEventListener('contextmenu',e=>{const n=e.target.closest&&e.target.closest('#dukkan .k');if(n){e.preventDefault()}});

// ---------- düğmeler ----------
$('yukselt').onclick=()=>{if(!mesgul&&!hedef&&yap('yukselt')){SES.yuksel();ipucu(`Kademe ${BEN.kademe} oldun`);$('yukselt').animate([{transform:'scale(1.12)'},{transform:'none'}],250)}};
$('yenile').onclick=()=>{if(!mesgul&&!hedef&&yap('yenile'))SES.kart()};
$('dondur').onclick=()=>{if(!mesgul&&!hedef&&yap('dondur'))SES.buz()};
$('guc').onclick=()=>{if(!mesgul&&!hedef)gucKullan()};
$('ben').onclick=()=>{if(!mesgul&&!hedef)gucDetay()};
$('oyuncular').onclick=e=>{const b=e.target.closest('.oy');if(b&&!mesgul)oyuncuDetay(b,G.oy[+b.dataset.oy])};
$('savasbtn').onclick=()=>{if(mesgul||hedef)return;if(BEN.kesif.length){kesifAc();return}
  if(!uyari&&BEN.el.length&&BEN.masa.length<AYR.masa){uyari=1;SES.hayir();ipucu('Elinde oynamadığın kart var. Yine de savaşmak için tekrar bas.',2300);return}
  if(!uyari&&!BEN.masa.length){uyari=1;SES.hayir();ipucu('Masan boş. Yine de savaşmak için tekrar bas.',2300);return}
  savasaGit()};
let hiz=oku('hiz',1);const HIZ=[[1,'1×'],[1.7,'2×'],[2.6,'3×']],hizYaz=()=>{$('hizbtn').textContent='Hız '+(HIZ.find(h=>h[0]===hiz)||HIZ[0])[1];slow=hiz};
$('hizbtn').onclick=()=>{const i=HIZ.findIndex(h=>h[0]===hiz);hiz=HIZ[(i+1)%HIZ.length][0];yaz('hiz',hiz);hizYaz()};
$('atlabtn').onclick=()=>{atla=true};
sesOn=oku('ses',true);const sesYaz=()=>{$('m_ses').textContent=sesOn?'Ses açık':'Ses kapalı'};
$('menuac').onclick=()=>{if(mesgul)return;detayKapat();sesYaz();$('m_yeni').textContent='Yeni oyun';$('menu').hidden=false};
$('m_kapat').onclick=()=>{$('menu').hidden=true};$('m_ses').onclick=()=>{sesAc();sesOn=!sesOn;yaz('ses',sesOn);sesYaz()};
$('m_yeni').onclick=e=>{const b=e.currentTarget;if(b.textContent==='Yeni oyun'){b.textContent='Emin misin? Bas, başlasın';return}$('menu').hidden=true;yeniOyun()};
const defterAc=()=>{const z=$('defter').querySelector('.ic');if(!z.firstChild)for(let t=1;t<7;t++){z.append(el('h3','',`Kademe ${t}`));for(const b of Oyun.LISTE.filter(b=>b.k===t)){const u=Oyun.kalip({no:0},b.id),n=kart(u,'defter');n.onclick=()=>{if(!$('detay').hidden&&$('detay').dataset.k===b.id){detayKapat();return}detayKapat();n.classList.add('sec');detayYaz(n,kartYazi(u));$('detay').dataset.k=b.id;$('detay').style.zIndex=40;const r=konum(n),q=r.y-z.scrollTop;$('detay').style.top=Math.max(4,Math.min(EK.LH-$('detay').offsetHeight-4,q))+'px'};z.append(n)}}z.onscroll=()=>detayKapat();$('defter').hidden=false};
$('g_defter').onclick=$('m_defter').onclick=defterAc;$('g_nasil').onclick=$('m_nasil').onclick=()=>{$('nasil').hidden=false};
for(const b of ui.querySelectorAll('[data-kapat]'))b.onclick=()=>{detayKapat();$('detay').style.zIndex='';b.closest('.sayfa').hidden=true};
$('yeni').onclick=()=>yeniOyun();$('devam').onclick=()=>{const k=oku('kayit',null);if(k)devam(k)};
addEventListener('click',()=>sesAc(),true);

// ---------- akış ----------
const goster=id=>{for(const s of['giris','dukkan','savas','sonuc'])$(s).hidden=s!==id};
function girisAc(){savasta=false;kirli=true;goster('giris');$('devam').hidden=!oku('kayit',null);const r=oku('rekor',null);$('rekor').textContent=r?`${r.n} oyun, ${r.b} birincilik, en iyi sıra ${r.e}`:'Tek kişilik, internetsiz. Yedi rakip, tek meydan.';
  $('kadro').replaceChildren(...Object.keys(KAH).map(k=>{const c=document.createElement('canvas');resim(c,k,1.25);return c}))}
function yeniOyun(){const T=(Date.now()^(Math.random()*1e9))|0;G=Oyun.yeni(T);BEN=null;yaz('kayit',null);goster('giris');const z=$('kahsec'),s=el('div','buyuk');
  for(const k of G.secenek){const h=KAH[k],n=el('button','sk',`<canvas></canvas><b class="ad">${h.ad}</b><em>${h.guc}${h.yap?`, ${h.bedel?h.bedel+' altın':'bedava'}`:''}</em><span>${h.yazi}</span>`);resim(n.firstChild,k,.726);n.onclick=()=>{z.hidden=true;SES.yuksel();Oyun.basla(G,k);BEN=G.oy[0];kaydet();dukkanAc()};s.append(n)}
  z.replaceChildren(el('h2','','Kahramanını seç'),s);z.hidden=false}
function devam(k){if(k.s!==2){yaz('kayit',null);yeniOyun();return}G=k;BEN=G.oy[0];BEN.olay=[];if(G.asama==='savas'){if(BEN.sira||G.bitti){sonucAc();return}Oyun.turBasla(G);kaydet()}dukkanAc()}
function dukkanAc(){savasTemizle();savasta=false;kirli=true;hedefBitir();detayKapat();uyari=0;yerler=new Map();goster('dukkan');mesgul=false;$('kesif').hidden=true;ciz();olaylar()}
async function savasaGit(){
  mesgul=true;hedefBitir();detayKapat();$('ipucu').hidden=true;const x=Oyun.turuBitir(G);BEN.kesif=[];kaydet();
  await olaylar(true);await bekle(120);
  goster('savas');hizYaz();$('sonucyazi').hidden=true;say('');
  await savasOynat(x);await bekle(350);
  slow=1;BEN.olay.length=0;
  if(BEN.sira||G.bitti){sonucAc();return}
  Oyun.turBasla(G);kaydet();dukkanAc()}
function sonucAc(){savasTemizle();savasta=false;kirli=true;mesgul=false;slow=1;const p=BEN,s=p.sira||1;
  // oyuncu elendiyse geri kalan turlar arka planda biter ki sıralama tamamlansın
  const R=JSON.parse(JSON.stringify(G));for(let i=0;i<40&&!R.bitti;i++){Oyun.turBasla(R);Oyun.yapaylar(R);for(const q of R.oy)if(!q.sira)Oyun.turSonu(R,q);Oyun.savasTuru(R,-5)}
  if(oku('kayit',null)){const r=oku('rekor',null)||{n:0,b:0,e:8};r.n++;if(s===1)r.b++;r.e=Math.min(r.e,s);yaz('rekor',r);yaz('kayit',null)}
  s<=4?SES.ucle():SES.olum();const z=$('sonuc'),a=el('div','sol',`<canvas></canvas><h2>${s}. oldun</h2><p>${s===1?'Er meydanı senin! Yedi rakibi de yendin.':s<=4?'İlk dörde girdin, güzel iş.':'Bu sefer olmadı. Meydan seni bekliyor.'} ${s===1?`${G.tur} turda bitirdin.`:`${p.oldu||G.tur}. tura kadar dayandın.`}</p>`);resim(a.firstChild,p.kh,1.25);
  const b=el('button','nar','Yeni oyun');b.onclick=()=>yeniOyun();const c=el('button','','Ana ekran');c.onclick=()=>girisAc();a.append(b,c);
  const l=el('div');l.id='sirala';for(const q of Oyun.siralama(R)){const t=Oyun.anaTur(q),d=el('div',q.n===0?'ben':'',`<b>${q.sira}</b><canvas></canvas><span>${KAH[q.kh].ad}</span><i>${t?t.t:''}</i>`);resim(d.children[1],q.kh,1);l.append(d)}
  z.replaceChildren(a,l);goster('sonuc')}

async function baslat(){
  try{await Promise.race([Promise.all([document.fonts.load('46px Rakkas','0123-+/'),document.fonts.load('16px "Alegreya Sans"'),document.fonts.load('800 16px "Alegreya Sans"')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  await Promise.all(Object.values(GORSEL).map(o=>new Promise(r=>{const i=new Image();i.onload=()=>{o.el=i;r()};i.onerror=r;i.src=o.src})));
  olc();buildAtlas();const g=buildGround();texA=texFrom(acv);texG=texFrom(g);resize();sahneOlcu();girisAc();
  let z=0;addEventListener('resize',()=>{clearTimeout(z);z=setTimeout(olc,60)});addEventListener('orientationchange',()=>setTimeout(olc,250));
  let last=performance.now();const tick=t=>{const r=Math.min(.05,(t-last)/1000);last=t;const q=window.__hizli||1;for(let i=0;i<q;i++)frame(atla&&savasta?.25:r*slow,r);requestAnimationFrame(tick)};requestAnimationFrame(tick);
  window.__em={get G(){return G},get mesgul(){return mesgul},units,parts,cam,get sira(){return sira},devam}}
if(gl)baslat();
// internetsiz oynama: dosyalar telefona inince giriş ekranında yazar
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('cevrim').textContent='İnternetsiz oynamaya hazır'}).catch(()=>{});
