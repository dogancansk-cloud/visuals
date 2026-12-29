// suslerin yay gibi yer degistirdigi alan: izgara, halka, sutunlar
import {META} from './sahne.js';
const PI2=Math.PI*2;
export function kucuk(n,b,ek=''){const m=META[n]||META.top,[W,H]=META._t.sus,[x,y,w,h]=m.px,s=b/Math.max(w,h);return `<i class="ks" style="width:${(w*s).toFixed(1)}px;height:${(h*s).toFixed(1)}px;background-size:${(W*s).toFixed(1)}px ${(H*s).toFixed(1)}px;background-position:${(-x*s).toFixed(1)}px ${(-y*s).toFixed(1)}px;${ek}"></i>`;}
export class Alan{
  // L: [{id, sus, ad?, grup}] ; gruplar: basliklar
  constructor(ev,L,{sec,az,gruplar=[],orta='',ad=false}){
    this.ev=ev;this.L=L;this.az=az;this.gr=gruplar;this.mod='';this.t=0;this.adl=ad;
    ev.innerHTML=`<div class="orta">${orta}</div>${gruplar.map(g=>`<b class="gb">${g}</b>`).join('')}`;this.orta=ev.firstChild;this.gb=[...ev.querySelectorAll('.gb')];
    this.N=L.map((o,i)=>{const b=document.createElement('button');b.className='sa';b.innerHTML=kucuk(o.sus,64)+(ad?`<span></span>`:'');if(ad)b.lastChild.textContent=o.ad;b.setAttribute('aria-label',o.et||o.ad);b.onclick=()=>sec(o,b);ev.append(b);const a=Math.random()*PI2;return {o,b,i,x:Math.cos(a)*520,y:Math.sin(a)*620,s:.3,r:Math.random()*4-2,vx:0,vy:0,vs:0,vr:0,hx:0,hy:0,hs:1,hr:0,gec:0};});
    this.son=performance.now();const don=()=>{if(!ev.isConnected&&this.gor)return;if(ev.isConnected)this.gor=1;this.raf=requestAnimationFrame(don);this.adim();};don();
  }
  boy(){this.w=this.ev.clientWidth;this.h=this.ev.clientHeight;}
  duz(mod){this.mod=mod;this.boy();const {w,h,N}=this,n=N.length;this.ev.dataset.mod=mod;
    const yer=(o,x,y,s,r=0)=>{o.hx=x;o.hy=y;o.hs=s/64;o.hr=r;};this.halkaL=null;
    if(mod==='halka'){const iki=n>16,A=iki?Math.ceil(n*.60):n,az5=n<=6,R=Math.min(w,h)/2*(az5?.86:1),Y=az5?1.05:Math.min(1.5,Math.max(1,h/w*.96));this.yk=Y;const s1=Math.min(iki?R*.36:R*(az5?.58:.44),Math.max(34,PI2*R*.78*(1+Y)/2/A*1.06)),r1=R-s1*.62,r2=r1-s1*1.12;this.halkaL=N.map((o,i)=>i<A?{a:i/A*PI2,r:r1,s:s1,y:1}:{a:(i-A)/(n-A)*PI2,r:r2,s:s1*.92,y:-1});}
    else if(mod==='grup'){const g=this.gr.length,G=Array.from({length:g},(_,k)=>N.filter(o=>o.o.grup===k)),cw=w/g,mx=Math.max(1,...G.map(q=>q.length)),s=Math.min(cw*.80,74),ust=30,ar=Math.min(s*1.02,(h-ust-s)/Math.max(1,mx-1));G.forEach((q,k)=>q.forEach((o,j)=>yer(o,(k+.5)*cw-w/2+(j%2?1:-1)*cw*.07,ust+s/2+j*ar-h/2,s,(j%2?1:-1)*.07)));this.gb.forEach((b,k)=>{b.style.left=(k+.5)*cw+'px';b.style.maxWidth=cw-6+'px';});}
    else{const ek=this.adl?20:0;let c=1,en=0;for(let q=2;q<=12;q++){const s=Math.min(w/q,h/Math.ceil(n/q)-ek);if(s>en){en=s;c=q;}}const cw=w/c,sr=Math.ceil(n/c),ch=Math.min(h/sr,cw*1.25+ek),s=Math.min(en*.86,96);N.forEach((o,i)=>{const r=Math.floor(i/c),k=i%c,sn=r===sr-1?n-(sr-1)*c:c;yer(o,(k-(sn-1)/2)*cw,(r-(sr-1)/2)*ch-ek/2,s);});}
    N.forEach((o,i)=>o.gec=this.az?0:i*.010+Math.random()*.05);
  }
  adim(){const s=performance.now();let dt=Math.min(.04,(s-this.son)/1000);this.son=s;this.t+=dt;const t=this.t,H=this.halkaL,q=95,c=13;
    for(const o of this.N){if(H){const l=H[o.i],a=l.a+t*(this.az?.02:.16)*l.y-Math.PI/2;o.hx=Math.cos(a)*l.r;o.hy=Math.sin(a)*l.r*this.yk;o.hs=l.s/64;o.hr=0;}
      if(o.gec>0){o.gec-=dt;}else for(const [p,v,hh] of [['x','vx','hx'],['y','vy','hy'],['s','vs','hs'],['r','vr','hr']]){o[v]+=((o[hh]-o[p])*q-o[v]*c)*dt;o[p]+=o[v]*dt;}
      const sal=this.az?0:Math.sin(t*2.1+o.i*1.3)*.075+Math.max(-.5,Math.min(.5,-o.vx*.0011));o.b.style.transform=`translate(-50%,-50%) translate3d(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px,0) rotate(${(o.r+sal).toFixed(3)}rad) scale(${Math.max(.01,o.s).toFixed(3)})`;}}
}
