// dönen pul küresi (açılış)
import {pul,az,$} from './temel.js';
export function kure(kap,davalar,ac){
  const S=[[-66,7],[-40,12],[-13.5,15],[13.5,15],[40,12],[66,7]],R=()=>kap.clientWidth/2;let i=0,h='';const yer=[];
  for(const [la,n] of S)for(let j=0;j<n;j++){const lo=j*360/n+(la>0?0:180/n);const d=davalar[i++%davalar.length];yer.push([la,lo]);h+=`<button class="kp" data-i="${d.i}" tabindex="-1" aria-hidden="true">${pul(d)}</button>`;}
  kap.innerHTML=`<div class="top"></div><div class="kdon">${h}</div><div class="isik"></div>`;
  const don=$('.kdon',kap),E=[...don.children];let r=0;
  const yerles=()=>{const q=R();if(q===r)return;r=q;kap.style.perspective=q*6+'px';E.forEach((e,k)=>{const [la,lo]=yer[k];e.style.transform=`translate(-50%,-50%) rotateY(${lo}deg) rotateX(${-la}deg) translateZ(${q*.985}px)`;});};
  let a=0,b=-8,va=az.matches?0:.16,tut=null,canli=true,gez=0,gor=true;
  const io=new IntersectionObserver(l=>{gor=l[0].isIntersecting;});io.observe(kap);
  let o=0;const kare=z=>{if(!canli)return;const k=Math.min(3,o?(z-o)/16.7:1);o=z;if(!kap.isConnected){canli=false;io.disconnect();return;}requestAnimationFrame(kare);if(!gor)return;yerles();if(!tut){a+=va*k;va+=((az.matches?0:.16)-va)*.03*k;b+=(-8-b)*.03*k;}don.style.transform=`rotateX(${b}deg) rotateY(${a}deg)`;};
  kap.addEventListener('pointerdown',e=>{tut=[e.clientX,e.clientY];gez=0;});
  addEventListener('pointermove',e=>{if(!tut||!canli)return;const dx=e.clientX-tut[0],dy=e.clientY-tut[1];tut=[e.clientX,e.clientY];gez+=Math.abs(dx)+Math.abs(dy);va=dx*.35;a+=va;b=Math.max(-40,Math.min(30,b-dy*.25));},{passive:true});
  const birak=()=>{tut=null;};addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
  kap.addEventListener('click',e=>{const k=e.target.closest('.kp');if(k&&gez<8)ac(k.dataset.i,k);});
  requestAnimationFrame(kare);
}
