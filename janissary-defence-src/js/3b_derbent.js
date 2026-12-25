// ---- 1. bölüm: Derbent Geçidi (yeşil vadi, dere, tek yol) ----
const riverX=y=>501+13*Math.sin(y/105+.4)+(y<60?(60-y)*.28:0)+(y>620?(y-620)*-.35:0),RW=31;
const WAY1=[[-460,212],[-300,206],[-120,200],[110,186],[250,200],[328,290],[338,400],[402,486],[520,508],[626,470],[664,366],[642,250],[684,146],[790,98],[900,128],[954,232],[946,356],[976,476],[1066,532],[1152,492],[1180,410],[1180,316]];
const BRY=near1({pt:spline(WAY1)},501,508).y;
LV.derbent={id:'derbent',ways:[{way:WAY1,d0:[-60,200],s0:[-220,204]}],gate:[1180,312],cs:.87,flag:204,hero:[1120,520],gold:285,mul:.91,boss:.83,introD:350,
 slots:[[214,300],[418,318],[222,432],[582,388],[768,218],[800,352],[628,588],[860,520],[1064,414],[1030,272]],
 waves:[
 [['esk',8,1.4]],
 [['esk',13,.95]],
 [['atl',9,.8],['esk',10,1,5]],
 [['esk',13,.85],['zir',5,2.2,3]],
 [['atl',18,.5],['zir',7,1.8,3]],
 [['ota',7,2.4],['esk',17,.7,2]],
 [['zir',14,1.2],['atl',15,.5,7]],
 [['peh',2,8,1],['ota',9,1.7,3],['esk',17,.65,6]],
 [['peh',3,7],['zir',13,1.2,2],['atl',22,.42,12]],
 [['esk',16,.7],['ota',8,1.7,3],['tep',1,1,9],['zir',9,1.6,15],['peh',2,6,22],['atl',14,.5,34]]],
 castle:castleBack,cflags:castleFlags,cbox:[146,186,292,210],sh:['#1d2a12',.2,.5,.3],vg:'radial-gradient(ellipse at 42% 40%,rgba(255,236,170,.12) 0,rgba(255,236,170,0) 45%,rgba(24,44,20,.34) 100%)',dust:'#fff4dc',
 su:(x,y)=>Math.abs(x-riverX(y))<RW&&Math.abs(y-BRY)>30,go(h,x,y){if(y<330&&x>1080)y=332;y=Math.max(y,92);const wet=Math.abs(x-riverX(y))<RW+12&&Math.abs(y-BRY)>34;if(wet)x=riverX(y)+(x<riverX(y)?-1:1)*(RW+16);const s1=h.x<riverX(h.y)?-1:1,s2=x<riverX(y)?-1:1,way=[];if(s1!==s2)way.push({x:riverX(BRY)+s1*66,y:BRY},{x:riverX(BRY)+s2*66,y:BRY});way.push({x,y});return{x,y,way}},
 folk:[{k:'koy',home:[92,398],pts:[[92,398],[128,420],[150,470],[100,500],[60,482]],v:17,ph:0},{k:'kad',home:[780,614],pts:[[780,614],[748,628],[700,622],[660,606]],v:15,ph:9},{k:'kad',home:[36,474],pts:[[36,474],[66,470],[96,452],[128,428]],v:14,ph:26}],
 decor(A){
  [['house',92,392,1,0],['house',36,470,.92,1],['mill',120,566,1],['cesme',330,592,1],['hay',186,540,1],['hay',208,552,.8],['plane',30,330,1.1,1],['cyp',150,372,1],['cyp',166,382,.8],['well',150,452,.86],
  ['house',780,610,.95,2],['cart',710,636,1],['cyp',735,585,1],['cyp',838,600,.85],['plane',930,618,1,1],['rock',668,520,.8],['stump',700,560,.9],
  ['plane',560,250,1],['bush',586,290,1],['rock',590,190,1],['cyp',430,210,.95],['cyp',412,222,.75],['bush',392,250,.9],['plane',392,118,1.05],['rock',340,140,.7],
  ['cyp',716,300,.8],['tulip',742,290,1],['tulip',838,262,1],['bush',858,300,.9],['rock',870,400,.8],['tulip',740,420,1],['plane',735,470,.8,1],['bush',880,215,.8],
  ['tulip',1010,440,1],['rock',1120,440,.7],['cyp',1026,160,1],['cyp',1044,174,.8],['bush',1000,330,.8],['plane',1030,612,1],['house',1130,632,.95,0],['cyp',1210,600,1],['cyp',1228,612,.8],
  ['tulip',250,360,1],['tulip',270,300,.9],['bush',170,250,.9],['bush',300,470,.9],['tulip',600,540,1],['rock',450,560,.9],['bush',420,585,1],['tulip',560,610,1],['rock',240,120,1],['bush',60,130,1],['plane',150,122,.95],
  ['sheep',80,250,1,0],['sheep',118,268,.9,1],['sheep',52,276,.85,0],['sheep',146,286,.8,0],['bush',1280,430,1],['plane',1300,520,1.1],['rock',1270,360,.9],
  ['fence',8,556,1],['fence',68,553,1],['fencev',102,580,1],['fence',10,640,1],['fence',70,637,1],['korkuluk',36,606,.95],
  ['kovan',884,574,.8,0],['kovan',912,566,.8,1],['reed',456,250,1],['reed',536,300,.9],['reed',466,410,.9],['reed',538,196,.9],['reed',470,604,1],['reed',540,620,.9],['reed',452,140,.9],
  ['pine',52,98,.9],['pine',98,90,.72],['bush',196,86,.9],['pine',292,84,.8],['bush',330,76,.8],['pine',428,92,.85],['pine',600,88,.85],['bush',634,82,.9],['pine',966,96,.9],['pine',1000,104,.7],['bush',1090,96,1],['pine',1280,110,1],['pine',1322,122,.9],['bush',884,72,.8],['cyp',1262,250,.9],['pine',-14,108,1]].forEach(a=>A(...a));
  const r=rng(77),pt=DEC,far=(x,y)=>nearPath(x,y).d>74&&Math.abs(x-riverX(y))>52&&SLOTS.every(s=>hyp(s[0]-x,s[1]-y)>70);
  for(let i=0;i<900;i++){const x=-420+r()*2120,y=-300+r()*1260;if(y<112&&x>-70&&x<1345||y>-30&&y<130)continue;if(!(y<52||y>690||x<-60||x>1345)||!far(x,y)||(x>1040&&x<1370&&y<330&&y>110))continue;if(pt.some(d=>hyp(d.x-x,(d.y-y)*1.5)<34))continue;A(r()<.45?'pine':r()<.6?'plane':'cyp',x,y,.8+r()*.4,r()<.2?1:0)}},
 ground(c){const X=-500,Y=-700,W=2300,H=1900,r=rng(11),g=c.createLinearGradient(0,-60,0,760);g.addColorStop(0,'#86b84b');g.addColorStop(.35,'#99cb58');g.addColorStop(.7,'#94c653');g.addColorStop(1,'#78ab41');c.fillStyle=g;c.fillRect(X,Y,W,H);
  patches(c,r,64,['#a8d664','#b2dc6e'],.5,46,96);patches(c,r,60,['#84b84a','#7aad43'],.5,30,74);patches(c,r,34,['#bfe47c'],.35,18,40);
  // tarla
  at(c,40,600,-.05,c=>{box(c,-74,-14,124,64,9,'#b98a48',LW*.9,'#7d5a2a');for(let i=0;i<6;i++){ln(c,[-66,-5+i*10,43,-5+i*10],'#9a6f35',4);for(let x=-64;x<44;x+=7.5){const y=-5+i*10,h=11+r()*3;ln(c,[x,y,x+1,y-h],'#d9a93a',2.2);ell(c,x+1.2,y-h,1.7,3.2,'#f3cf62',.9)}}});
  // nehir
  const wv=y=>2.6*Math.sin(y/31)+1.8*Math.sin(y/13),rv=(w,f,dx,a)=>{c.save();if(a)c.globalAlpha=a;c.beginPath();for(let y=20;y<=1080;y+=8)c.lineTo(riverX(y)-w-wv(y)+(dx||0),y);for(let y=1080;y>=20;y-=8)c.lineTo(riverX(y)+w+wv(y+40)+(dx||0),y);c.closePath();c.fillStyle=f;c.fill();c.restore()};
  rv(RW+14,'#6d9c38',0,.6);rv(RW+8,'#c9a868');rv(RW+5,'#e2c88c');rv(RW+1.5,INK);rv(RW-1,'#2f86ad');rv(RW-5,'#3f9fc4',-1);rv(RW-13,'#58b6d6',-3);rv(RW-22,'#7fcbe2',-5,.8);
  for(let i=0;i<30;i++){const y=30+i*36+r()*16,s=r()<.5?-1:1;if(Math.abs(y-BRY)<62)continue;const x=riverX(y)+s*(RW+1),w=5+r()*6;ell(c,x+1.5,y+2,w,w*.6,'rgba(20,50,60,.35)');ell(c,x,y,w,w*.66,pick2(r,['#b9b7a8','#a8a494','#cbc8b8']),LW*.8);ell(c,x-w*.3,y-w*.24,w*.42,w*.2,'#eae7d8');pth(c,new Path2D(`M${x-w-3} ${y+3} Q${x} ${y+w+3} ${x+w+3} ${y+3}`),'',1.5,'rgba(255,255,255,.8)')}
  for(const[x,y]of[[508,236],[494,246],[512,404]]){ell(c,x,y,6,3.2,'#4f9a4a',1.2);pth(c,`M${x} ${y} L${x+6} ${y-1.4} L${x+5} ${y+1.6}Z`,'#58b6d6')}ell(c,500,241,2.6,2,'#f7b6d2',1);
  roads(c,{sh:'#3d5215',edge:'#7f5a2c',rim:'#b98c50',base:'#d6b276',mid:'#e2c287',hi:'#edd3a0',rut:'#c79c5d',st:['#cfcab8','#b9b4a2','#ddd8c6'],sth:'#f4f0e2',g1:'#b9e070',g2:'#6a9c36',skip:(x,y)=>Math.abs(x-riverX(y))<70},r);
  for(let i=0;i<560;i++){const x=-300+r()*1900,y=60+r()*760;if(nearPath(x,y).d<50||Math.abs(x-riverX(y))<48)continue;const q=r();if(q<.7)blade(c,x,y,6+r()*4,q<.4?'#a9d864':'#b9e070',q<.4?'#6fa33a':'#84b84a');else if(q<.86)ell(c,x,y,1.8,1.6,pick2(r,['#fffaf0','#f3c23c','#e98ab0']),.8);else{const f=pick2(r,['#fffaf0','#ffd9e6','#f7e07a']);for(let k=0;k<5;k++)ell(c,x+Math.cos(k*1.257)*2.4,y+Math.sin(k*1.257)*1.8,1.7,1.3,f,.5,0,'#8a7a5a');ell(c,x,y,1.2,1,'#e0a11a')}}
  const K={a:'#d2c7ad',b:'#b7ab91',d:'#998c74',k:'rgba(74,52,70,.24)',l:'#efe7d2',sh:'rgba(50,66,24,.32)',top:'#82b548',lip:'#97cb58',tl:'#cdea8a'};
  cliff(c,[[-520,96],[-200,82],[60,64],[250,58],[390,50],[486,40]],46,K,21);cliff(c,[[562,42],[660,46],[800,34],[960,58],[1090,58],[1300,66],[1500,86],[1820,96]],46,K,37);
  for(let i=0;i<120;i++){const x=-300+r()*1900,y=-150+r()*140;if(x>470&&x<580)continue;blade(c,x,y,6+r()*4,'#b9e070','#6fa33a')}
  // şelale: düzlükteki dere, dudak ve düşen su
  pth(c,new Path2D('M476 -700 L572 -700 L566 4 L570 40 Q523 54 478 40 L482 4Z'),'#3f9fc4',LW);pth(c,new Path2D('M484 -700 L564 -700 L558 2 L490 2Z'),'#58b6d6');pth(c,new Path2D('M486 4 Q523 -4 562 4 L564 38 Q523 48 484 38Z'),'#a9e0ee');pth(c,new Path2D('M484 5 Q523 -5 564 5 Q523 1 484 9Z'),'#fff');
  for(const x of[494,508,522,538,551])pth(c,new Path2D(`M${x} 5 L${x+6} 5 L${x+5} 40 L${x+1} 40Z`),'#dff5fb');
  // köprü (güverte)
  const bx=riverX(BRY),L_=bx-62,R=bx+62,D=`M${L_} ${BRY-32} Q${bx} ${BRY-46} ${R} ${BRY-32} L${R} ${BRY+34} Q${bx} ${BRY+20} ${L_} ${BRY+34}Z`;pth(c,D,'#d8c59a',LW*1.2);
  clip(c,D,()=>{for(let x=L_-6;x<R;x+=13)for(let k=0;k<6;k++)box(c,x+(k%2)*6,BRY-40+k*13-Math.sin((x-L_)/(R-L_)*Math.PI)*7,11.4,11,2,pick2(r,['#cbb683','#e4d3a9','#d9c695']),1,'#a98c5c')});
  pth(c,`M${L_-3} ${BRY-31} L${L_-3} ${BRY-41} Q${bx} ${BRY-57} ${R+3} ${BRY-41} L${R+3} ${BRY-31} Q${bx} ${BRY-47} ${L_-3} ${BRY-31}Z`,ST2,LW*1.1);
  for(const s of SLOTS)slotArt(c,s[0],s[1])},
 act(D){D.push([BRY+36,9,c=>{const bx=riverX(BRY);put(c,spr('brg',84,40,168,80,c=>{c.translate(-bx,-(BRY+34));bridgeFront(c)}),bx,BRY+34,84,40)}])},
 low(c,tm){c.lineCap='round';c.lineWidth=2.2;c.strokeStyle='rgba(255,255,255,.6)';c.beginPath();for(let i=0;i<30;i++){const y=((i*41+tm*34)%860)+46;if(Math.abs(y-BRY)<48)continue;const x=riverX(y)+((i*53)%36)-18,w=5+(i*7)%6;c.moveTo(x-w,y);c.quadraticCurveTo(x,y+3,x+w,y)}c.stroke();
  // şelale: akan çizgiler ve köpük
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2.4;c.beginPath();for(let i=0;i<14;i++){const x=488+(i*29)%74,y=6+((i*47+tm*70)%30);c.moveTo(x,y);c.lineTo(x+.4,Math.min(40,y+8+i%4*3))}c.stroke();for(let i=0;i<9;i++){const q=(tm*.9+i*.37)%1,x=492+i*8;c.globalAlpha=.9*(1-q);ell(c,x+Math.sin(i*5+tm*3)*3,42+q*9,5+q*7,3+q*3.4,'#fff')}c.globalAlpha=1;
  if(QL>1){const bx=riverX(BRY);c.save();c.beginPath();c.rect(bx-RW+3,BRY+44,RW*2-8,60);c.clip();yansiS(c,spr('brg',84,40,168,80,c=>{c.translate(-bx,-(BRY+34));bridgeFront(c)}),bx,BRY+48,84,58,34,.4,tm);c.restore();fishJump(c,506,332,tm,7.5)}},
 hi(c,tm){if(QL>0){flock(c,tm,{k:'leylek',n:5,y:70,v:46,t:26,s:.9});if(QL>1){for(const[x,y,f]of[[742,280,0],[838,250,2],[262,300,4],[600,528,1.3]])flutter(c,x,y,tm+f,f);bees(c,898,556,tm)}}}
};
