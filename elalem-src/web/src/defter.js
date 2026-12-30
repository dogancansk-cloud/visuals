// defterim: bakılan davaların pulları; dizi, halka, yer yer
import {$,$$,x,KOK,DAVA,OY,SAY,pul,yuzde,IK,cagir,ekle} from './temel.js';import {KAT,KATS} from './kat.js';
export async function defterSayfa(ek,_,git){
  const eksik=Object.keys(OY).filter(i=>!DAVA.has(i)).slice(0,12);if(eksik.length){const r=await Promise.all(eksik.map(i=>cagir('dava/'+i)));ekle(r.filter(q=>q.ok&&q.v.i).map(q=>q.v));}
  const L=Object.entries(OY).filter(([i])=>DAVA.has(i)).sort((a,b)=>b[1][1]-a[1][1]).map(([i,[t]])=>[DAVA.get(i),t]),n=L.length;
  if(!n){ek.innerHTML=`<div class="defter"><h1>Defterin</h1><p class="ozet">Henüz pul yok</p><div class="boshalka">${Array.from({length:10},(_,i)=>`<i style="--a:${i*36}deg"></i>`).join('')}<b>0</b></div><p class="bosyazi">Her oy verdiğin dava bir pul olur, burada birikir.</p><a class="dg koyu" href="${KOK}/">İlk mührü bas</a></div>`;return 'Defterim';}
  let ayni=0,top=0;for(const [d,t] of L){const s=SAY.get(d.i);if(s&&s[0]+s[1]>2&&s[0]!==s[1]){top++;if((s[0]>s[1]?0:1)===t)ayni++;}}
  const yer=new Set(L.map(([d])=>d.k)).size;
  ek.innerHTML=`<div class="defter"><h1>Defterin</h1><p class="ozet">${n} pul, ${yer} yerden${top>2?`. Elâlemle %${yuzde(ayni,top-ayni)} aynı fikirdesin`:''}</p>
  <div class="secmeli" role="group" aria-label="Görünüm"><span></span><button data-g="0" class="on">Dizi</button><button data-g="1">Halka</button><button data-g="2">Yer yer</button></div>
  <div class="saha">${L.map(([d,t],i)=>`<button class="dp" data-i="${i}" aria-label="${x(d.t)}"><span class="ic">${pul(d)}<span class="pul arka"><em>${x(d.t)}</em><strong>${d.B?x((t?d.B:d.A)[1])+' haklı':t?'Haksız':'Haklı'} dedin</strong></span></span></button>`).join('')}<div class="orta"><b>${n}</b>pul</div><div class="basliklar"></div></div></div>`;
  const S=$('.saha',ek),P=$$('.dp',ek),B=$('.basliklar',ek),O=$('.orta',ek);let g=0;
  const diz=()=>{
    const w=S.clientWidth;let h=0;B.innerHTML='';O.classList.toggle('ac',g===1);
    if(g===0){const k=Math.max(4,Math.min(9,Math.floor(w/112))),ar=12,pw=(w-ar*(k-1))/k,ph=pw*1.3;P.forEach((e,i)=>{koy(e,(i%k)*(pw+ar),Math.floor(i/k)*(ph+14),pw,0,i);});h=Math.ceil(n/k)*(ph+14);}
    else if(g===1){const q=Math.min(w,560),m=Math.min(n,22),pw=Math.max(q*.13,Math.min(q*.21,q*2.4/m)),R=q/2-pw*.72;h=q+20;P.forEach((e,i)=>{if(i<m){const a=i/m*Math.PI*2-Math.PI/2;koy(e,w/2+Math.cos(a)*R-pw/2,h/2+Math.sin(a)*R-pw*.65,pw,(Math.sin(i*2.3)*7),i);}else koy(e,w/2-pw/2,h/2-pw*.6,pw*.4,0,i,0);});}
    else{const Y=KAT.filter(k=>L.some(([d])=>d.k===k.k)),k=Math.max(3,Math.min(8,Math.floor(w/120))),ar=14,pw=(w-ar*(k-1))/k;let y0=0;for(let s=0;s<Y.length;s+=k){let en=0;Y.slice(s,s+k).forEach((t,c)=>{const l=P.filter((_,i)=>L[i][0].k===t.k);B.insertAdjacentHTML('beforeend',`<div style="left:${c*(pw+ar)}px;top:${y0}px;width:${pw}px"><b>${x(t.kisa)}</b>${l.length} pul</div>`);l.forEach((e,q)=>koy(e,c*(pw+ar)+(q%2?3:-2),y0+44+q*pw*.42,pw,(q%2?1.6:-1.4),q));en=Math.max(en,l.length);});y0+=44+(en-1)*pw*.42+pw*1.3+34;}h=y0;}
    S.style.height=h+'px';
  };
  const koy=(e,X,Y,w,a,i,op=1)=>{e.style.cssText=`width:${w}px;transform:translate(${X}px,${Y}px) rotate(${a}deg);transition-delay:${Math.min(i,24)*14}ms;z-index:${i+1};opacity:${op};pointer-events:${op?'auto':'none'}`;};
  $$('.secmeli button',ek).forEach(b=>b.onclick=()=>{g=+b.dataset.g;$('.secmeli span',ek).style.setProperty('--j',g);$$('.secmeli button',ek).forEach(q=>q.classList.toggle('on',q===b));P.forEach(e=>e.classList.remove('don'));diz();});
  P.forEach((e,i)=>e.onclick=()=>{if(e.classList.contains('don')){git('d/'+L[i][0].i);return;}P.forEach(q=>q.classList.remove('don'));e.classList.add('don');});
  S.classList.add('dur');diz();requestAnimationFrame(()=>requestAnimationFrame(()=>S.classList.remove('dur')));
  const bo=new ResizeObserver(()=>{if(!S.isConnected){bo.disconnect();return;}diz();});bo.observe(S.parentNode);
  return 'Defterim';
}
