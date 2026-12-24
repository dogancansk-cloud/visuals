import cv2,numpy as np,json,os
from PIL import Image
AX={'sayo-lantern':.343,'sayo-down':.46,'sayo-reach':.355,'sayo-seat':.45,'deniz-pocket':.5,'deniz-reach':.67,'deniz-ladle':.255,'deniz-seat':.5,'deniz-phone':.46,'deniz-bar':.303,'kenji-smile':.5,'kenji-stern':.5,'mika-up':.5,'mika-cup':.505}
# drawing height of a whole figure, in units of the original sheet, so relatives keep their size
SRC={}
def src(n):
    if n not in SRC: SRC[n]=cv2.imread(f'cut/{n}.png',cv2.IMREAD_UNCHANGED).astype(np.float32)
    return SRC[n].copy()
def over(a,b,x,y):
    h,w=b.shape[:2]; r=a[y:y+h,x:x+w]; al=b[...,3:]/255; ra=r[...,3:]/255; oa=al+ra*(1-al)
    r[...,:3]=np.where(oa>0,(b[...,:3]*al+r[...,:3]*ra*(1-al))/np.maximum(oa,1e-4),0); r[...,3:]=oa*255
L0=src('sayo-lantern'); LX0,LY0=452,520   # lantern (paper and handle) inside that drawing
LANT=L0[LY0:,LX0:].copy(); LANT=LANT[:np.where(LANT[...,3].max(1)>40)[0].max()+3]
CORD=L0[455:,LX0:].copy(); CORD=CORD[:LANT.shape[0]+LY0-455]; CORD[:20,...,3]=0; CORD[:LY0-455,:78,3]=0; CORD[:LY0-455,94:,3]=0
FIG={}
def bake(name,s,H,dim,lights=(),flip=False,p=2.0,f=None,fade=0,cut=None,cool=0,lan2=None,bow=0,q=86):
    im=src(s); h0,w0=im.shape[:2]; ax=AX[s]*w0; lan=np.zeros((h0,w0),np.float32); lc=None
    if s=='sayo-lantern':
        lan[LY0+22:,LX0:]=1; lc=(LX0+LANT.shape[1]/2-1,LY0+(LANT.shape[0])*.56,LANT.shape[1]/2)
    if lan2 is not None:   # she keeps the lantern in the hand that hangs down
        pad=40; im=cv2.copyMakeBorder(im,0,0,pad,0,cv2.BORDER_CONSTANT,value=(0,0,0,0)); lan=np.zeros(im.shape[:2],np.float32); ax+=pad; w0+=pad
        cx=67+pad; x=int(cx-CORD.shape[1]/2); y=717; over(im,CORD,x,y); lan[y+90:y+CORD.shape[0],x:x+CORD.shape[1]]=(CORD[90:,...,3]>120)
        lc=(cx,y+(LY0-455)+LANT.shape[0]*.56,LANT.shape[1]/2); f=lan2
    feet=h0-4
    if cut: im=im[:int(h0*cut)]; lan=lan[:int(h0*cut)]; feet=im.shape[0]
    full=h0-8; k=H/full                       # units per source pixel
    if bow:                                    # bend from the hips
        hh,ww=im.shape[:2]; pad=int(hh*.32); im=cv2.copyMakeBorder(im,0,0,pad,pad,cv2.BORDER_CONSTANT,value=(0,0,0,0)); lan=np.zeros(im.shape[:2],np.float32); ax+=pad
        s0,s1=hh*.50,hh*.70; th=np.radians(bow)*(1 if not flip else 1)
        S_=np.linspace(0,hh*1.05,2600); T=th*np.clip((S_-s0)/(s1-s0),0,1); d=S_[1]-S_[0]
        CX=ax+np.cumsum(np.sin(T))*d; CY=feet-np.cumsum(np.cos(T))*d
        W=im.shape[1]; Y,X=np.mgrid[0:im.shape[0],0:W].astype(np.float32); best=np.full(X.shape,1e9,np.float32); mx=np.zeros_like(X)-9; my=np.zeros_like(X)-9
        for i in range(0,2600,6):
            nx,ny=np.cos(T[i]),np.sin(T[i]); tx,ty=np.sin(T[i]),-np.cos(T[i]); dx,dy=X-CX[i],Y-CY[i]; al=np.abs(dx*tx+dy*ty); of=dx*nx+dy*ny
            m=(al<best)&(np.abs(of)<ww*.62)&(al<4*d); best[m]=al[m]; mx[m]=(ax+of)[m]; my[m]=(feet-S_[i]-(dx*tx+dy*ty))[m]
        pm=im.copy(); pm[...,:3]*=pm[...,3:]/255; pm=cv2.remap(pm,mx,my,cv2.INTER_LINEAR,borderValue=(0,0,0,0)); pm[...,:3]/=np.maximum(pm[...,3:]/255,1e-3); im=np.clip(pm,0,255)
    if flip: im=im[:,::-1].copy(); lan=lan[:,::-1].copy(); ax=im.shape[1]-ax; lc=lc and (im.shape[1]-lc[0],lc[1],lc[2])
    # scale down first (premultiplied), then light
    sc=min(1.0,k*p); pm=im.copy(); pm[...,:3]*=pm[...,3:]/255
    size=(max(1,round(im.shape[1]*sc)),max(1,round(im.shape[0]*sc))); pm=cv2.resize(pm,size,interpolation=cv2.INTER_AREA); lan=cv2.resize(lan,size,interpolation=cv2.INTER_AREA)
    a=pm[...,3]; rgb=pm[...,:3]/np.maximum(a[...,None]/255,1e-3); rgb=np.clip(rgb,0,255)[...,::-1]
    g=rgb.mean(2,keepdims=True); amb=np.array(dim,np.float32); u=k/sc*1.0   # units per output pixel
    Y,X=np.mgrid[0:size[1],0:size[0]].astype(np.float32); X=(X-ax*sc)*u; Y=(feet*sc-Y)*u
    lit=np.ones((*a.shape,3),np.float32)*amb
    lit*=(1-.16*np.clip(1-Y/(H*.55),0,1))[...,None]
    for (lx,ly,r,st,c) in lights:
        d=np.sqrt((X-lx)**2+(Y-ly)**2)/r; fall=np.clip(1-d,0,1)**1.35; lit+=(fall*st)[...,None]*np.array(c,np.float32)
    base=g*.16+rgb*.84
    out=base*lit
    if cool: out=out*(1-cool)+cool*np.array([150,178,214],np.float32)*(g/255)*amb.mean()*1.5
    if f is not None:
        glow=rgb*np.array([.42+.66*f,.36+.70*f,.30+.72*f],np.float32); out=out*(1-lan[...,None])+glow*lan[...,None]
    if fade: a=a*np.clip(Y/(H*fade),0,1)**.8
    o=np.dstack([np.clip(out,0,255),a]).astype(np.uint8)
    Image.fromarray(o,'RGBA').save(f'img/{name}.webp',quality=q,method=6)
    W_,H_=size[0]*u,size[1]*u
    m=[round(W_,1),round(H_,1),round(ax*sc*u,1),round((im.shape[0]-feet)*k,1)]
    if lc: m+=[round((lc[0]-ax)*k,1),round((feet-lc[1])*k,1),round(lc[2]*k,1)]
    FIG[name]=m
W=(1.0,.70,.40); RED=(1.0,.42,.30); CO=(.62,.80,1.0)
# --- night one
bake('dz-canal','deniz-pocket',168,(.60,.60,.68),[(-60,120,130,.52,W),(60,120,130,.52,W)],p=2.6)
bake('dz-far','deniz-pocket',400,(.50,.52,.60),[(40,470,330,.62,RED),(260,250,330,.30,W)],p=1.7)
bake('dz-near','deniz-pocket',540,(.54,.57,.64),[(120,560,330,.32,RED)],p=1.7)
bake('dz-pour','deniz-ladle',532,(.54,.57,.64),[(120,560,330,.32,RED)],p=1.7)
bake('dz-near2','deniz-pocket',540,(.52,.55,.63),[(330,240,420,.95,W)],p=1.7)
bake('sa-alley','sayo-lantern',492,(.72,.76,.86),[(-140,225,330,.62,W)],flip=True,p=1.7,f=1,fade=.20,cool=.10)
SC=.55*2576/2576
bake('sa-sit','sayo-seat',390,(.62,.66,.76),[(190,80,330,.80,W)],p=2,cool=.08)
bake('sa-sit-d','sayo-seat',390,(.78,.80,.90),[(190,80,300,.25,W)],p=2,cool=.16)
ds=dict(p=2,cut=.718)
bake('dz-sit','deniz-seat',620,(.54,.57,.66),[(-190,80,330,.80,W)],**ds)
bake('dz-phone','deniz-phone',622,(.54,.57,.66),[(-190,80,330,.80,W),(110,370,190,.45,CO)],**ds)
bake('dz-sit-d','deniz-seat',620,(.72,.74,.84),[(-190,80,300,.25,W)],**ds)
# --- night two
bake('dz-stall','deniz-seat',405,(.60,.58,.58),[(160,470,420,.85,W)])
bake('dz-stall-d','deniz-seat',405,(.70,.74,.84),[(200,500,400,.18,W)])
bake('sa-stall','sayo-seat',250,(.74,.72,.74),[(40,250,300,.70,W)],flip=True,cool=.08)
for n,s in (('smile','kenji-smile'),('stern','kenji-stern')):
    bake('kj-'+n,s,190,(.80,.74,.66),[(140,170,260,.42,W)]); bake('kj-'+n+'-d',s,190,(.72,.76,.84),[(60,60,160,.12,W)])
bake('dz-gar0','deniz-pocket',292,(.46,.50,.60),[(-100,120,220,.34,W)])
bake('dz-gar1','deniz-pocket',292,(.50,.52,.60),[(-100,120,240,.55,W)])
bake('dz-gar3','deniz-pocket',292,(.62,.60,.62),[(-100,120,260,.70,W),(90,-20,240,.45,W)])
bake('sa-gar0','sayo-lantern',264,(.56,.60,.72),[(75,120,190,.62,W)],f=.8,fade=.24,cool=.10)
bake('sa-gar3','sayo-lantern',264,(.72,.72,.78),[(75,120,220,.66,W)],f=.8,fade=.24,cool=.08)
bake('dz-hold','deniz-reach',292,(.62,.60,.62),[(-170,60,260,.60,W),(90,-20,240,.45,W)])
bake('sa-hold','sayo-reach',264,(.74,.74,.80),[(-90,40,260,.60,W)],fade=.24,cool=.08,lan2=.8)
bake('dz-lot','deniz-pocket',380,(.72,.77,.86),[(280,260,330,.22,CO)])
# --- night three
bake('mk-up','mika-up',300,(.78,.70,.62),[(0,470,420,.62,W)]); bake('mk-cup','mika-cup',298,(.78,.70,.62),[(0,470,420,.62,W)])
bake('dz-bar','deniz-bar',555,(.54,.50,.52),[(270,760,620,.95,W)],p=1.8)
bake('dz-mid','deniz-pocket',152,(.62,.68,.82),[(70,80,120,.35,W)],p=2.8)
bake('dz-mid-h','deniz-reach',152,(.62,.68,.82),[(150,70,150,.35,W)],flip=True,p=2.8)
bake('sa-mid','sayo-lantern',140,(.72,.78,.92),[(-40,64,110,.46,W)],flip=True,p=2.8,f=.42,cool=.14)
bake('sa-mid-r','sayo-reach',140,(.72,.78,.92),[(40,40,110,.42,W)],flip=True,p=2.8,cool=.14,lan2=.42)
bake('sa-title','sayo-lantern',140,(.70,.76,.90),[(40,64,130,.80,W)],p=2.8,f=1,cool=.10)
bake('dz-old','deniz-reach',186,(.70,.64,.60),[(-60,150,170,.60,W),(80,150,170,.60,W)],flip=True,p=2.4)
bake('sa-old','sayo-reach',171,(.80,.74,.72),[(-60,150,170,.60,W),(80,150,170,.60,W)],flip=True,p=2.4,lan2=1)
bake('dz-dawn','deniz-pocket',212,(.68,.72,.84),[(110,170,190,.26,W)],p=2.6)
bake('dz-dawn-l','deniz-pocket',212,(.68,.72,.84),[(-110,170,190,.30,W)],p=2.6)
bake('sa-dawn','sayo-lantern',196,(.82,.86,.98),[(-60,90,130,.30,W)],flip=True,p=2.6,f=.72,cool=.16)
bake('sa-dawn-r','sayo-lantern',196,(.82,.86,.98),[(60,90,130,.30,W)],p=2.6,f=.72,cool=.16)
bake('sa-dawn-d','sayo-down',196,(.84,.88,1.0),[(130,160,190,.24,W)],p=2.6,cool=.18)
bake('sa-dawn-b','sayo-down',196,(.84,.88,1.0),[(-130,160,190,.24,W)],flip=True,p=2.6,cool=.18,bow=30)
bake('sa-dawn-u','sayo-down',196,(.84,.88,1.0),[(-130,160,190,.24,W)],flip=True,p=2.6,cool=.18)
bake('dz-shrine','deniz-ladle',745,(.76,.80,.90),[],p=1.6)
# the lantern on its own
def lantern(name,f):
    im=LANT.copy(); sc=.62; pm=im.copy(); pm[...,:3]*=pm[...,3:]/255; pm=cv2.resize(pm,None,fx=sc,fy=sc,interpolation=cv2.INTER_AREA); a=pm[...,3]; rgb=np.clip(pm[...,:3]/np.maximum(a[...,None]/255,1e-3),0,255)[...,::-1]
    Image.fromarray(np.dstack([np.clip(rgb*np.array([.42+.66*f,.36+.70*f,.30+.72*f]),0,255),a]).astype(np.uint8),'RGBA').save(f'img/{name}.webp',quality=88,method=6); return im.shape
sh=lantern('lan',1); lantern('lan-low',.72); FIG['lan']=[sh[1],sh[0]]
json.dump(FIG,open('work/fig.json','w'),separators=(',',':'))
print(len(FIG),sum(os.path.getsize(f'img/{n}.webp') for n in FIG if os.path.exists(f'img/{n}.webp'))//1024,'KB',sh)
