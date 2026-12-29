"""parcalari iki atlasa ve uc genis zemine paketler; meta.json yazar"""
from PIL import Image; import json,sys,os
from renk import canli
SRC=sys.argv[1] if len(sys.argv)>1 else 'out'; DST='../web/public/g'; os.makedirs(DST,exist_ok=True)
# cizimler depoda kayipsiz .webp olarak durur; yeni cizilen .png varsa o kullanilir
var=lambda p:os.path.exists(p) or os.path.exists(p[:-4]+'.webp')
ac=lambda p:Image.open(p if os.path.exists(p) else p[:-4]+'.webp')
M=json.load(open(SRC+'/bg_meta.json')); meta={}
ORN=open('sira.txt').read().split()
AY=dict(tr=dict(doy=1.5,gama=.80,kaz=1.07),orn=dict(doy=1.55,gama=.78,kaz=1.07),tree=dict(doy=1.95,gama=1.02,kaz=1.10,kontrast=.16,beyaz=.95),bg=dict(doy=1.55,gama=.86,kaz=1.05,beyaz=.55))
def yukle(f):
    a=canli(ac(f'{SRC}/{f}.png').convert('RGBA'),**AY[f.split('_')[0]])
    return yesilgolge(a) if f.startswith('tree_tier') else a
def kirp(a,pad=3):
    al=a.getchannel('A').point(lambda v:255 if v>6 else 0); b=al.getbbox(); return (max(0,b[0]-pad),max(0,b[1]-pad),min(a.width,b[2]+pad),min(a.height,b[3]+pad))
def paketle(items,W,ad,q):
    # items: (ad, resim, yerel x0,y_ust, birim/px)
    items=sorted(items,key=lambda t:-t[1].height); x=y=rh=0; pos=[]; P=4
    for it in items:
        w,h=it[1].size
        if x+w+P>W: x=0; y+=rh+P; rh=0
        pos.append((x,y)); x+=w+P; rh=max(rh,h)
    H=y+rh; H=(H+3)//4*4; im=Image.new('RGBA',(W,H),(0,0,0,0))
    for (n,a,x0,y1,u),(px,py) in zip(items,pos):
        im.paste(a,(px,py)); meta[n]=dict(t=ad,u=[px/W,py/H,(px+a.width)/W,(py+a.height)/H],b=[round(x0,4),round(y1-a.height*u,4),round(a.width*u,4),round(a.height*u,4)],px=[px,py,a.width,a.height])
    im.save(f'{DST}/{ad}.webp',quality=q,method=6,alpha_quality=92); meta.setdefault('_t',{})[ad]=[W,H]; print(ad,W,H,os.path.getsize(f'{DST}/{ad}.webp')//1024,'KB')
def parca(n,f,W,H,cx,cz,hedef=None):
    """hedef: px/birim; kucultme"""
    a=yukle(f); s=a.width/W
    if hedef and hedef<s: a=a.resize((round(W*hedef),round(H*hedef)),Image.LANCZOS); s=a.width/W
    b=kirp(a); return (n,a.crop(b),cx-W/2+b[0]/s,cz+H/2-b[1]/s,1/s)
sus=[parca(n,'orn_'+n,2.84,2.84,0,.14,130) for n in ORN]+[parca('yildiz','orn_yildiz',2.6,2.6,0,0,130)]
paketle(sus,2048,'sus',84)
import numpy as np
def yesilgolge(a):
    q=np.asarray(a).astype(np.float32)/255; c=q[...,:3]; L=c.max(-1,keepdims=True); f=np.array([.015,.235,.165],np.float32); k=np.clip(1-L/.34,0,1)**1.1; c=c*(1-k)+np.maximum(c,f)*k; q=np.concatenate([c,q[...,3:]],-1); return Image.fromarray((np.clip(q,0,1)*255+.5).astype(np.uint8),'RGBA')
ag=[parca(n,'tree_'+n,7.2,8.6,0,3.35) for n in ('trunk','tier0','tier1','tier2','tier3','tier4') if var(f'{SRC}/tree_{n}.png')]
ag+=[parca('kizkulesi','bg_kizkulesi',*M['kizkulesi']),parca('fener','bg_fener',*M['fener']),parca('vapurs','bg_vapur',*M['vapur'])]
ag+=[parca('marti%d'%i,'bg_marti%d'%i,*M['marti']) for i in range(4)]+[parca(n,'bg_'+n,*M['hediye'],120) for n in ('hediye1','hediye2','hediye3')]+[parca(n,'bg_'+n,*M['kedi']) for n in ('kedi_uyur','kedi_uyanik')]
paketle(ag,2048,'parca',80)
tr=[]
import math
for nm in ('loko','vag0','vag1'):
    for i in range(16):
        if var(f'{SRC}/tr_{nm}_{i:02d}.png'): tr.append(parca(f'{nm}{i}',f'tr_{nm}_{i:02d}',1.9,1.5,0,.52))
for i in range(4):
    if var(f'{SRC}/tr_kizak_{i}.png'): tr.append(parca(f'kizak{i}',f'tr_kizak_{i}',5.6,2.2,0,.30))
if tr: paketle(tr,2048,'tren',82)
if var(f'{SRC}/tr_muhur.png'):
    a=canli(ac(f'{SRC}/tr_muhur.png').convert('RGBA'),**AY['orn']); a=a.crop(kirp(a)); a.save(f'{DST}/muhur.webp',quality=86,method=6); print('muhur',a.size,os.path.getsize(f'{DST}/muhur.webp')//1024,'KB'); meta['_muhur']=list(a.size)
for n in ('tepe','karsi','yer'):
    a=canli(ac(f'{SRC}/bg_yer.png').convert('RGBA'),doy=1.75,gama=.98,kaz=1.02,kontrast=.08,beyaz=0) if n=='yer' else yukle('bg_'+n); W,H,cx,cz=M[n]; s=a.width/W; b=kirp(a,0); b=(0,b[1],a.width,b[3]); c=a.crop(b); c.save(f'{DST}/{n}.webp',quality=78,method=6,alpha_quality=88)
    meta[n]=dict(t=n,u=[0,0,1,1],b=[round(cx-W/2,4),round(cz+H/2-b[3]/s,4),W,round(c.height/s,4)]); print(n,c.size,os.path.getsize(f'{DST}/{n}.webp')//1024,'KB')
z=canli(ac(f'{SRC}/bg_yer.png').convert('RGBA'),doy=1.75,gama=.98,kaz=1.02,kontrast=.08,beyaz=0); z=z.crop((0,z.height-14,z.width,z.height-6)).resize((1,1),Image.BOX).getpixel((0,0)); meta['_zemin']=[round(v/255,3) for v in z[:3]]
# agac maskesi: hangi noktada hangi kat gorunuyor
if all(var(f'{SRC}/tree_tier{i}.png') for i in range(5)):
    GW,GH=90,108; g=[['.']*GW for _ in range(GH)]
    for i in range(5):
        al=yukle(f'tree_tier{i}').getchannel('A').resize((GW,GH),Image.BOX)
        for y in range(GH):
            for x in range(GW):
                if al.getpixel((x,y))>150: g[y][x]=str(i)
    meta['_maske']=dict(w=GW,h=GH,b=[-3.6,3.35-4.3,7.2,8.6],s=''.join(''.join(r) for r in g))
meta['_tel']=json.load(open(SRC+'/tel.json')); meta['_sira']=ORN
json.dump(meta,open('../web/src/meta.json','w'),separators=(',',':'))
