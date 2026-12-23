/* ================= Sürüş: gerçek tekne hissi (Aralık 2026) =================
   Eski hâlde tekne jölenin içinde gibiydi: gaz bırakılınca bir saniyede duruyor, burnunun baktığı yöne hiç kaymadan gidiyor,
   dururken yerinde dönüyordu. Şimdi tekne suyun üstünde kütlesi olan bir gövde:
   - Motor tekneyi iter, su frenler. Hız kademeli artar; en yüksek hız değişmez (motor seviyesi + tekne bonusu).
   - Gaz bırakılınca tekne önce hızla yavaşlar (kayma hızından düşer), sonra uzun süre süzülür.
   - Dümen ancak üstünden su akarken tutar: duran tekne gaz verilmeden dönmez; gaz verince pervane suyu dümeni tutturur.
   - Dönüşte tekne dışa kayar ve hız kaybeder. Hızlı teknede kayma daha çok.
   - Joystick geriye çekilince motor tornistan yapar: fren. Tekne yavaşlayınca o yöne döner.
   - Ağır tekneler (ahşap, su otobüsü) geç hızlanır, uzun süzülür, az kayar; sürat tekneleri çabuk hızlanır, çok kayar.
   boat.v: burun yönündeki hız · boat.vs: yana kayma hızı · boat.w: dönüş hızı · boat.th: motorun o anki itişi (-1..1) · boat.rud: dümen */
const DRV={c1:.14,c2:.0074,p:.5,rev:.8,wash:34,W:1.62,tw:.2,gLo:7,gHi:3.4,kp:2.3,kd:.42,
  mass:{taxi:1,kayik:.92,wood:1.16,ferry:1.24,speed:.88},grip:{taxi:1,kayik:1.05,wood:1.22,ferry:1.25,speed:.84}};
function drvP(){const V=Math.max(20,cap('motor')*(CH?1:hpK())*seaDrag());let k='taxi';if(!CH)try{k=boatDef().d.k}catch(_){} // günün meydan okumasında herkes aynı gövdeyle sürer
  const m=DRV.mass[k]||1,c1=DRV.c1/m,c2=DRV.c2*Math.pow(58/V,DRV.p)/m;return{V,m,g:DRV.grip[k]||1,c1,c2,A0:c1*V+c2*V*V}}
const drvT=x=>{const a=Math.abs(x);return .3*a+.7*a*a}; // gaz kolu → itiş: az gazda itiş azdır
function drive3(dt,thr,turn){const B=boat,P=drvP();if(B.vs==null||isNaN(B.vs)){B.vs=0;B.w=0;B.th=0;B.rud=0}
  // sürüşün değiştiğini bir kez söyle: gaz ilk kez hızlıyken bırakıldığında
  if(!DRV.told&&thr===0&&B.v>.6*P.V&&!(stun>0)){DRV.told=1;try{if(!localStorage.getItem('bt3d-drv')){localStorage.setItem('bt3d-drv','1');toast(t('Tekne artık süzülüyor · Frenlemek için geriye çek','The boat now glides · Pull back to brake'))}}catch(_){}}
  // motor: gaz kolu hemen, itiş kısa bir gecikmeyle
  B.th+=(thr-B.th)*(1-Math.exp(-dt*(Math.abs(thr)<Math.abs(B.th)||thr*B.th<0?7:3.4)));
  const T=B.th>=0?P.A0*drvT(B.th):-P.A0*DRV.rev*drvT(B.th);
  B.v+=(T-P.c1*B.v-P.c2*B.v*Math.abs(B.v))*dt;
  // dümen: üstünden akan su kadar tutar (teknenin hızı + pervane suyu)
  B.rud+=clamp(turn-B.rud,-dt*4.6,dt*4.6);
  const sp=Math.abs(B.v),auth=Math.min(1,(sp+DRV.wash*Math.max(0,B.th))/30)*(1-.22*clamp((sp-60)/90,0,1));
  B.w+=(B.rud*DRV.W*auth*(B.v<-3?-1:1)-B.w)*(1-Math.exp(-dt/(DRV.tw*P.m)));
  // burun döner, tekne bir süre eski yönünde gitmeye devam eder: yana kayma
  const da=B.w*dt,c=Math.cos(da),s=Math.sin(da),v0=B.v,s0=B.vs;B.a=wrap(B.a+da);B.v=v0*c+s0*s;B.vs=-v0*s+s0*c;
  B.vs*=Math.exp(-lerp(DRV.gLo,DRV.gHi,clamp(sp/90,0,1))*P.g*dt)}
// joystick: itilen yön gidilecek yön, itme miktarı gaz.
// Geriye çekmek tornistandır (fren): tam geriye çekilirse tekne düz durur, çapraz geriye çekilirse frenlerken döner; yavaşlayınca o yöne döner.
// boat.bk: 0 yok · 1 fren yapıyor · 2 fren bitti, dönüyor (parmak geri bölgeden çıkana dek yeniden fren yapmaz: gaz-fren arasında titremesin)
function joyDrive(d,mag){const c=Math.cos(d),V=drvP().V,B=boat;let thr=mag*Math.max(0,c),turn=clamp(d*DRV.kp-(B.w||0)*DRV.kd,-1,1);if(Math.abs(d)>1.1)thr=Math.max(thr,.55);
  if(c>=-.25)B.bk=0;else{if(!B.bk&&B.v>.2*V)B.bk=1;if(B.bk===1&&B.v<.15*V)B.bk=2;if(B.bk===1){thr=-Math.max(.5,mag);if(Math.abs(d)>2.5)turn=-(B.w||0)*DRV.kd}}
  return[turn,thr]}
function drvStop(){boat.vs=0;boat.w=0;boat.th=0;boat.rud=0;boat.bk=0}
