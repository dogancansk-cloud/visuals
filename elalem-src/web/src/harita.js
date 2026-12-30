// mahalle haritası: yerler, kırmızı yol, iğnelenmiş pullar
import {$,$$,x,KOK,IK,BIZIM,ZIYARET,OY,pul,az,resim} from './temel.js';
import {KAT,KATS} from './kat.js';import {rastgele} from './sahne.js';import {siradaki} from './davasayfa.js';
const W=900,H=1220;
const yolD=(()=>{const P=KAT.map(k=>[k.x,k.y]),s=[];for(let i=0;i<P.length-1;i++){const a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)],t=5;s.push(`M${b[0]} ${b[1]}C${b[0]+(c[0]-a[0])/t} ${b[1]+(c[1]-a[1])/t} ${c[0]-(d[0]-b[0])/t} ${c[1]-(d[1]-b[1])/t} ${c[0]} ${c[1]}`);}return s;})();
const kiyi=y=>250+Math.sin(y/170)*46+Math.sin(y/61)*13-(y>800?-(y-800)*.12:0)-(y<200?(200-y)*.25:0);
function zemin(){
  const R=rastgele(77),K=[];for(let y=-20;y<=H+20;y+=20)K.push([kiyi(y),y]);const d='M'+K.map(p=>p.map(Math.round).join(' ')).join('L');
  let s=`<rect width="${W}" height="${H}" fill="#BFE0EC"/>`;for(let i=0;i<4;i++)s+=`<path d="${d}" fill="none" stroke="#fff" stroke-width="${70-i*17}" opacity=".13" stroke-linejoin="round"/>`;
  s+=`<path d="${d}L${W} ${H+20}V-20Z" fill="#DDEBC3"/><path d="${d}" fill="none" stroke="#F6E7C0" stroke-width="13" stroke-linejoin="round"/>`;
  s+=`<path d="M650 -20Q700 110 668 300T690 620 672 880 700 1240M250 500Q400 500 500 520T690 420 900 300M270 800Q470 780 560 710T900 640M300 1130Q470 1000 640 1040T900 850" fill="none" stroke="#fff" stroke-width="17" opacity=".85" stroke-linecap="round"/>`;
  s+=`<path d="M470 1030q60 -34 118 0t92 74q-20 60 -110 52t-118 -52 18 -74z" fill="#BFDB95"/><ellipse cx="572" cy="1096" rx="38" ry="20" fill="#A9D8E6"/><path d="M372 190q60 -44 100 6t-14 86 -96 -16 10 -76z" fill="#BFDB95"/>`;
  const E=[],dolu=(X,Y)=>X<kiyi(Y)+34||KAT.some(k=>Math.hypot(k.x-X,k.y-Y)<62||(Math.abs(k.y+42-Y)<26&&Math.abs(k.x-X)<92))||E.some(q=>Math.hypot(q[0]-X,q[1]-Y)<44);
  for(let i=0;i<1100&&E.length<118;i++){const X=270+R()*620,Y=30+R()*1170;if(!dolu(X,Y))E.push([X,Y]);}
  const cat=['#E0714C','#D9583F','#C95A4B','#EE9A5B','#8FA8C8'],du=['#FFF6E6','#FBE6CF','#F6D9D3','#E3EEF2'];
  for(const [X,Y] of E.sort((a,b)=>a[1]-b[1])){const g=R();if(g<.34)s+=`<g transform="translate(${X|0} ${Y|0})"><ellipse cx="2" cy="10" rx="13" ry="5" fill="#7FA35A" opacity=".35"/><rect x="-2" y="0" width="4" height="10" fill="#9A6A42"/><circle cy="-5" r="${9+R()*5|0}" fill="${R()>.5?'#7FB35A':'#5E9A55'}"/></g>`;
    else{const w=24+R()*12|0,h=16+R()*(g>.85?24:10)|0;s+=`<g transform="translate(${X|0} ${Y|0})"><rect x="${-w/2+3}" y="${-h/2+4}" width="${w}" height="${h}" fill="#6B7F54" opacity=".25"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="${du[R()*4|0]}"/><path d="M${-w/2-3} ${-h/2}h${w+6}l-6 -11h${-(w-6)}z" fill="${cat[R()*5|0]}"/>${[...Array(Math.floor(w/10))].map((_,j)=>`<rect x="${-w/2+4+j*9.5}" y="${-h/2+5}" width="4.5" height="6" fill="#8AA6B4"/>`).join('')}</g>`;}}
  // deniz: vapur, sandal, iskele, martı
  s+=`<g transform="translate(118 330)"><path d="M-52 6h104l-12 20h-80z" fill="#fff"/><path d="M-52 6h104l-3 5h-98z" fill="#F4B63A"/><rect x="-36" y="-10" width="68" height="16" fill="#fff"/><rect x="-28" y="-22" width="44" height="12" fill="#F3F6FA"/><rect x="-4" y="-40" width="13" height="19" fill="#F4B63A"/><rect x="-4" y="-40" width="13" height="5" fill="#22263A"/>${[0,1,2,3,4].map(i=>`<rect x="${-30+i*13}" y="-6" width="7" height="7" fill="#7CB6CC"/>`).join('')}<path d="M-70 30q9 -6 18 0t18 0 18 0 18 0 18 0 18 0" fill="none" stroke="#fff" stroke-width="4" opacity=".8"/></g><g transform="translate(92 720) rotate(-8)"><path d="M-22 0h44l-9 12h-26z" fill="#CF2436"/><path d="M0 -2v-30l20 24z" fill="#fff"/></g><rect x="200" y="1062" width="80" height="12" fill="#B98A5A"/><path d="M60 180q9 -9 16 0 8 -9 16 0M150 560q8 -8 14 0 7 -8 14 0M60 1010q8 -8 14 0 7 -8 14 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`;
  return s;
}
let ZEM='';
export function haritaSayfa(ek,kat,git){
  let i=Math.max(0,KAT.findIndex(k=>k.k===kat));if(!ZEM)ZEM=`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${zemin()}</svg>`;
  ek.innerHTML=`<div class="mahalle"><div class="pencere"><div class="dunya">${ZEM}<svg class="yol" viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="nokta" d="${yolD.join('')}"/>${yolD.map(d=>`<path class="kir" pathLength="1" d="${d}"/>`).join('')}</svg>
  ${KAT.map((k,j)=>`<button class="yer" style="left:${k.x/W*100}%;top:${k.y/H*100}%" data-j="${j}"><i></i><b>${x(k.ad)}</b></button>`).join('')}<div class="pinler"></div></div></div>
  <header class="mbas"><h1>Mahalle</h1><p>${KAT.length} yer, ${BIZIM.length+ZIYARET.length} dava</p></header>
  <section class="panel"></section></div>`;
  const D=$('.dunya',ek),Pn=$('.pencere',ek),pan=$('.panel',ek),pin=$('.pinler',ek),Y=$$('.yer',ek),K=$$('.kir',ek);
  const kamera=()=>{const pw=Pn.clientWidth,ph=Pn.clientHeight,gen=innerWidth>=900,o=Math.max(gen?.98:.74,pw/W,0),w=W*o,h=H*o;D.style.width=w+'px';D.style.height=h+'px';const pay=gen?0:pan.offsetHeight-24,k=KAT[i],sol=gen?pan.offsetLeft+pan.offsetWidth:0,cx=sol+(pw-sol)/2,cy=(ph-pay)/2+30;const X=Math.min(gen?sol-60:0,Math.max(pw-w,cx-k.x*o)),Yy=Math.min(0,Math.max(ph-pay-h,cy-k.y*o));D.style.transform=`translate(${X}px,${Yy}px)`;};
  const sec=(j,ilk)=>{
    i=j;const k=KAT[i],l=[...ZIYARET.filter(d=>d.k===k.k),...BIZIM.filter(d=>d.k===k.k)],bak=l.filter(d=>OY[d.i]).length;history.replaceState(history.state,'',`${KOK}/mahalle/${k.k}`);
    Y.forEach((e,q)=>{e.classList.toggle('on',q===i);e.classList.toggle('gec',q<i);e.setAttribute('aria-pressed',q===i);});K.forEach((e,q)=>{e.style.strokeDashoffset=q<i?0:1;e.style.transitionDelay=(q<i?Math.min(q,6)*40:0)+'ms';});
    const YK=k.x>640?[[-128,-74,-9],[-150,58,6],[-34,-132,4]]:[[104,-92,7],[128,46,-6],[-118,-64,-8]];
    pin.innerHTML=l.slice(0,3).map((d,q)=>`<a class="pin" href="${KOK}/d/${d.i}?yer=${k.k}" aria-label="${x(d.t)}" style="left:${(k.x+YK[q][0])/W*100}%;top:${(k.y+YK[q][1])/H*100}%;--a:${YK[q][2]}deg;animation-delay:${ilk?300+q*70:220+q*70}ms">${pul(d)}</a>`).join('');
    pan.innerHTML=`<div class="tutamak"></div><h2>${x(k.ad)}</h2><p>${x(k.a)}</p><div class="sayilar" role="group" aria-label="Yer seç"><span class="secki"></span>${KAT.map((q,z)=>`<button data-z="${z}" class="${z===i?'on':''}" aria-label="${x(q.ad)}">${z+1}</button>`).join('')}</div>
    <div class="liste">${l.map(d=>`<a href="${KOK}/d/${d.i}?yer=${k.k}" class="${OY[d.i]?'bakildi':''}">${pul(d)}<span>${x(d.t)}</span></a>`).join('')}</div>
    <a class="dg koyu" href="${KOK}/d/${(siradaki(null,k.k)||l[0]).i}?yer=${k.k}">${bak===l.length?'Hepsine baktın, yine aç':bak?`Devam et (${bak}/${l.length})`:`${l.length} davaya bak`}</a>`;
    $$('.sayilar button',pan).forEach(b=>b.onclick=()=>sec(+b.dataset.z));const on=$('.sayilar .on',pan),sk=$('.secki',pan);sk.style.left=on.offsetLeft+'px';sk.style.top=on.offsetTop+1+'px';on.parentNode.scrollLeft=on.offsetLeft-on.parentNode.clientWidth/2+20;kamera();
  };
  Y.forEach(b=>b.onclick=()=>sec(+b.dataset.j));D.classList.add('dur');sec(i,true);requestAnimationFrame(()=>requestAnimationFrame(()=>D.classList.remove('dur')));
  let s=null;Pn.onpointerdown=e=>{s=[e.clientX,e.clientY];};Pn.onpointerup=e=>{if(!s)return;const dx=e.clientX-s[0],dy=e.clientY-s[1];s=null;if(Math.hypot(dx,dy)<46)return;const v=Math.abs(dy)>Math.abs(dx)?dy:dx;sec(Math.max(0,Math.min(KAT.length-1,i+(v<0?1:-1))));};
  const bo=new ResizeObserver(()=>{if(!D.isConnected){bo.disconnect();return;}kamera();});bo.observe(Pn);
  return 'Mahalle';
}
