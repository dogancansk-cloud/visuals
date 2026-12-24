# Deniz's steps: 3 leg drawings (contact, push, pass) under a body, lit for each scene and laid side by side in one strip.
import cv2,numpy as np,json,os
from PIL import Image
rd=lambda f:cv2.imread(f,cv2.IMREAD_UNCHANGED).astype(np.float32)
W=(1.0,.70,.40); RED=(1.0,.42,.30); CO=(.62,.80,1.0)
# ---- put every drawing on one sheet: hip at HX, ground at GY
CWL,CWR,TOP,GY=330,400,98,1381; CW=CWL+CWR; CH=GY-TOP+4; HX=CWL
ORG={'s1':(193,105,418),'s2':(798,98,1012),'s3':(1354,106,None),'s4':(1979,98,2173),'h1':(193,106,418),'h2':(797,99,1012),'h4':(1970,98,2173)}
def place(n):
    im=rd(f'cut3/{n}.png'); x0,y0,hip=ORG[n]; o=np.zeros((CH,CW,4),np.float32); x=x0-hip+HX; y=y0-TOP; h,w=im.shape[:2]
    a0=max(0,-x); a1=min(w,CW-x); o[y:y+h,x+a0:x+a1]=im[:CH-y,a0:a1] if y+h>CH else im[:,a0:a1]; return o
P={n:place(n) for n in ('s1','s2','s4','h1','h2','h4')}
Y,X=np.mgrid[0:CH,0:CW].astype(np.float32)
# bottom edge of the jacket, on that sheet (x relative to the hip)
HEM={'s1':[(-115,762),(-100,768),(10,777),(100,775),(112,770)],'s2':[(-117,757),(-105,763),(10,777),(100,767),(125,757)],'s4':[(-118,757),(-100,764),(10,773),(100,765),(125,755)]}
HEM['h1']=HEM['s1'];HEM['h2']=HEM['s2'];HEM['h4']=HEM['s4']
def hemY(n):
    p=np.array(HEM[n],float); return np.interp(X-HX,p[:,0],p[:,1])-TOP
YH=776-TOP                                      # the line where body and legs are joined
def split(n):
    im=P[n]; hb=hemY(n); r=X-HX
    if n in('s1','h1'): inleg=(r>-140)&(r<260)&~((r>105)&(Y<925-TOP))&~((r<-112)&(Y<925-TOP))
    elif n in('s2','h2'): inleg=(r>-116+np.clip((Y+TOP-765)*.22,0,99))&(r<150) if n=='s2' else (r>-116+np.clip((Y+TOP-765)*.22,0,99))&(r<150)
    else: inleg=(r>-117+np.clip((Y+TOP-760)*.10,0,40))&(r<135)
    low=Y>930-TOP; inleg=inleg|low
    legs=im.copy(); legs[...,3]*=(inleg&(Y>hb))
    body=im.copy(); body[...,3]*=~(inleg&(Y>hb+1))
    if n in('s2','h2'): body[...,3]*=~((Y>852-TOP)&(r>-140)&(r<150))
    # trousers go on under the jacket
    xs=np.where((X[0]-HX>-112)&(X[0]-HX<118))[0]
    for x in xs:
        y=int(hb[0,x])+9; legs[y-55:y,x]=legs[y,x]
    return legs,body
LB={n:split(n) for n in P}
def over(b,t):
    al=t[...,3:]/255; ab=b[...,3:]/255; oa=al+ab*(1-al); c=(t[...,:3]*al+b[...,:3]*ab*(1-al))/np.maximum(oa,1e-4); return np.dstack([c,oa*255]).astype(np.float32)
mix=lambda leg,body:over(LB[leg][0],LB[body][1])
walk=[P['s1'],P['s2'],P['s4'],mix('s1','s2')]
hand=[P['h1'],mix('s2','h1'),mix('s4','h1')]
carry=[mix('s1','h2'),P['h2'],mix('s4','h2')]
BO={'b1':(214,96,436),'b2':(786,96,1008),'b3':(1358,96,1579),'b4':(1922,97,2142)}
def pback(n):
    im=rd(f'cut3/{n}.png'); x0,y0,_=BO[n]; hx=im.shape[1]/2; a=im[...,3]; top=a[:300].sum(0); hx=(np.arange(len(top))*top).sum()/top.sum(); o=np.zeros((CH+4,480,4),np.float32); x=int(round(240-hx)); y=y0-94; h,w=im.shape[:2]; o[y:min(CH+4,y+h),x:x+w]=im[:CH+4-y]; return o
back=[pback(n) for n in('b1','b2','b3','b4')]
WK={}
def light(im,ax,feet,H,dim,lights,p,cool=0,fade=0,lan=None,f=None):
    k=H/(feet-4); sc=min(1.0,k*p); pm=im.copy(); pm[...,:3]*=pm[...,3:]/255; size=(max(1,round(im.shape[1]*sc)),max(1,round(im.shape[0]*sc)))
    pm=cv2.resize(pm,size,interpolation=cv2.INTER_AREA); a=pm[...,3]; rgb=np.clip(pm[...,:3]/np.maximum(a[...,None]/255,1e-3),0,255)[...,::-1]
    g=rgb.mean(2,keepdims=True); u=k/sc; y,x=np.mgrid[0:size[1],0:size[0]].astype(np.float32); x=(x-ax*sc)*u; y=(feet*sc-y)*u
    lit=np.ones((*a.shape,3),np.float32)*np.array(dim,np.float32); lit*=(1-.16*np.clip(1-y/(H*.55),0,1))[...,None]
    for (lx,ly,r,st,c) in lights:
        d=np.sqrt((x-lx)**2+(y-ly)**2)/r; lit+=(np.clip(1-d,0,1)**1.35*st)[...,None]*np.array(c,np.float32)
    out=(g*.16+rgb*.84)*lit
    if cool: out=out*(1-cool)+cool*np.array([150,178,214],np.float32)*(g/255)*np.mean(dim)*1.5
    if fade: a=a*np.clip(y/(H*fade),0,1)**.8
    return np.dstack([np.clip(out,0,255),a]).astype(np.uint8),u,k
def strip(name,cells,H,dim,lights,p=2.0,q=84):
    ax=HX if cells is not back else 240; feet=GY-TOP if cells is not back else GY-94
    o=[light(c,ax,feet,H,dim,lights,p) for c in cells]; u,k=o[0][1:]; s=np.hstack([x[0] for x in o]); Image.fromarray(s,'RGBA').save(f'img/{name}.webp',quality=q,method=6)
    h,w=o[0][0].shape[:2]; WK[name]=[round(w*u,2),round(h*u,2),round(ax*k,2),round((cells[0].shape[0]-feet)*k,2),round(YH*k,2) if cells is not back else 0,len(cells)]
    print(name,s.shape,os.path.getsize(f'img/{name}.webp')//1024,'KB')
# where a hand is, from the hip and the ground, for a man of height 1
hands={}
for n in ('h1','h2'):
    a=P[n]; sk=(a[...,3]>200)&(a[...,2]>a[...,0]+45)&(a[...,2]>170)&(X-HX>120)&(Y>500); hands[n]=[round(float((X[sk]-HX).mean()/(GY-TOP-4)),3),round(float((GY-TOP-Y[sk]).mean()/(GY-TOP-4)),3)]
print('hands',hands)
C_=[(-60,120,130,.52,W),(60,120,130,.52,W)]
strip('wk-canal',walk,168,(.60,.60,.68),C_,p=2.6)
strip('wk-mid',walk,152,(.62,.68,.82),[(70,80,120,.35,W)],p=2.8)
strip('wk-midh',hand,152,(.62,.68,.82),[(110,50,140,.35,W)],p=2.8)
strip('wk-oldh',hand,186,(.70,.64,.60),[(-60,150,170,.60,W),(80,150,170,.60,W)],p=2.4)
strip('wk-dawnl',carry,212,(.68,.72,.84),[(80,80,150,.40,W)],p=2.6)
strip('wk-dawn',walk,212,(.68,.72,.84),[(-110,170,190,.26,W)],p=2.6)
strip('wk-gar',walk,292,(.50,.52,.60),[(-100,120,240,.45,W)],p=2.0)
strip('wk-gar3',walk,292,(.60,.58,.61),[(-100,120,260,.62,W),(90,-20,240,.36,W)],p=2.0)
strip('wk-near',walk,540,(.52,.55,.63),[(330,240,420,.95,W)],p=1.5)
strip('bk-far',back,400,(.50,.52,.60),[(40,470,330,.62,RED),(260,250,330,.30,W)],p=1.8)
strip('bk-near',back,540,(.54,.57,.64),[(120,560,330,.32,RED)],p=1.5)
# ---- Sayo without her lantern; the lantern hangs on its cord and swings by itself
L0=rd('cut/sayo-lantern.png'); LX0,LY0=452,520; HAND=(538,476)
LANT=L0[LY0:,LX0:]; lh=np.where(LANT[...,3].max(1)>40)[0].max()+3
CORD=L0[455:455+lh+LY0-455,LX0:].copy(); CORD[:20,...,3]=0; CORD[:LY0-455,:78,3]=0; CORD[:LY0-455,94:,3]=0
for nm,f in (('lanc',1),('lanc-low',.72)):
    sc=.62; pm=CORD.copy(); pm[...,:3]*=pm[...,3:]/255; pm=cv2.resize(pm,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA); a=pm[...,3]; rgb=np.clip(pm[...,:3]/np.maximum(a[...,None]/255,1e-3),0,255)[...,::-1]
    Image.fromarray(np.dstack([np.clip(rgb*np.array([.42+.66*f,.36+.70*f,.30+.72*f]),0,255),a]).astype(np.uint8),'RGBA').save(f'img/{nm}.webp',quality=88,method=6)
LC=[round(CORD.shape[1],1),round(CORD.shape[0],1),HAND[0]-LX0,HAND[1]-455,round(LANT.shape[1]/2-1,1),round(LY0-455+lh*.56,1)]   # w,h, hang x,y, centre x,y in source pixels
BODY=L0.copy(); BODY[LY0-2:,LX0:,3]=0; m=np.zeros(BODY.shape[:2],bool); m[482:LY0,LX0+76:LX0+97]=True; BODY[m,3]=0
SW={}
def sayo(name,H,dim,lights,flip=False,p=2,cool=0,fade=0):
    im=BODY[:,::-1].copy() if flip else BODY; h0,w0=im.shape[:2]; ax=.343*w0; ax=w0-ax if flip else ax
    o,u,k=light(im,ax,h0-4,H,dim,lights,p,cool,fade); Image.fromarray(o,'RGBA').save(f'img/{name}.webp',quality=86,method=6)
    hx=HAND[0]-.343*w0; SW[name]=[round(o.shape[1]*u,2),round(o.shape[0]*u,2),round(ax*k,2),round(4*k,2),round((-hx if flip else hx)*k,2),round((h0-4-HAND[1])*k,2),round(k,5)]
sayo('sw-alley',492,(.72,.76,.86),[(140,225,330,.62,W)],p=1.7,cool=.10,fade=.20)
sayo('sw-mid',140,(.72,.78,.92),[(40,64,110,.46,W)],p=2.8,cool=.14)
sayo('sw-old',171,(.80,.74,.72),[(-60,150,170,.60,W),(80,150,170,.60,W)],p=2.4)
sayo('sw-gar',264,(.56,.60,.72),[(75,120,190,.62,W)],cool=.10,fade=.24)
# her free hand, for holding
a=L0; yy,xx=np.mgrid[0:a.shape[0],0:a.shape[1]]; sk=(a[...,3]>200)&(a[...,2]>a[...,0]+30)&(a[...,2]>180)&(xx<120)&(yy>560)&(yy<760); print('her hand',round(float(xx[sk].mean()-.343*a.shape[1])/(a.shape[0]-8),3),round(float(a.shape[0]-4-yy[sk].mean())/(a.shape[0]-8),3))
json.dump({'WK':WK,'SW':SW,'LC':LC},open('work/wk.json','w'),separators=(',',':')); print(json.dumps({'WK':WK,'SW':SW,'LC':LC}))
