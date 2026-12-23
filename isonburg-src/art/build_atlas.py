"""Bütün görselleri çizip tek resimde toplar: ../out/atlas.png + ../out/atlas.json"""
import json,os,sys
from PIL import Image
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from models import *
from people import all_people,icons
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','out'); os.makedirs(OUT,exist_ok=True)
items={}   # ad -> (im, ox, oy)
def put(n,im,ox,oy):
    bb=im.getbbox()
    if not bb: return
    items[n]=(im.crop(bb),ox-bb[0],oy-bb[1])
for n,(P,b,k) in S.items():
    im,sh,lit,o=render(P,*b,**k)
    bb=im.getbbox(); items[n]=(im.crop(bb),o[0]*D-bb[0],o[1]*D-bb[1])
    if sh: put(n+'~s',sh,o[0]*D,o[1]*D)
    if lit: items[n+'~l']=(lit.crop(bb),o[0]*D-bb[0],o[1]*D-bb[1])
CB=(-9,9,-12,6)
def small(n,P): 
    im,_,_,o=render(P,*CB,shadow=False); put(n,im,o[0]*D,o[1]*D)
small('c_wood',[Box(-.28,-.10+.10*i,.28,-.01+.10*i,0,2.4,M('bark',planksV(5),.5),M('bark',planksV(5),.6),M('thatch2',m_soft,.2)) for i in range(2)]+[Box(-.28,-.05,.28,.05,2.4,4.6,M('bark',planksV(5),.5),M('bark',planksV(5),.6),M('thatch2',m_soft,.2))])
small('c_plank',[Box(-.28,-.07,.28,.07,0,1.3,M('thatch2',planksV(5),.5)),Box(-.26,-.06,.3,.08,1.3,2.6,M('thatch2',planksV(5),.8))])
small('c_bread',[Ball(0,0,1.7,(.18,.12),1.9,M('wood',m_soft,.9))])
small('c_fruit',[Ball(-.06,0,1.9,.1,2.0,M('cap',m_soft,.3)),Ball(.1,.04,1.6,.09,1.8,M('cap',m_soft,.6)),Ball(-.02,0,3.9,.035,.7,M('green',m_flat,.5))])
small('c_stone',[Box(-.13,-.13,.13,.13,0,5,M('stone',rocky,.4))])
small('c_wheat',[Box(-.24,-.06,.10,.06,0,3,M('wheat',strawm,.1)),Ball(.18,0,1.6,.13,2.6,M('wheat',strawm,.8)),Box(-.06,-.07,-.02,.07,0,3.2,M('timber'))])
small('c_fish',[Ball(0,0,1.8,(.22,.09),1.9,M('water',m_soft,.6)),Box(-.32,-.03,-.2,.03,.4,3.4,M('water',m_flat,-.4))])
small('c_gold',[Cyl(0,0,.13,0,1.6,M('gold',m_flat,0),M('gold',m_flat,.8))])
small('c_bucket',[Cyl(0,0,.13,0,4.4,M('wood',planksV(1.4),.2),M('water',m_flat,1))])
small('c_sack',[Ball(0,0,2.2,.15,3.2,M('thatch2',m_soft,.6)),Ball(0,0,5.2,.06,1.1,M('thatch2',m_flat,0))])
IB=(-13,13,-16,12)
def ic(n,P,b=IB): 
    im,_,_,o=render(P,*b,shadow=False); put(n,im,0,0)
ic('i_wood',[Box(-.42,-.28+.2*i,.42,-.10+.2*i,0,3.6,M('bark',planksV(6),.6),M('bark',planksV(6),.8),M('thatch2',m_soft,.4)) for i in range(3)]+[Box(-.42,-.18+.2*i,.42,.0+.2*i,3.6,7.2,M('bark',planksV(6),.6),M('bark',planksV(6),.8),M('thatch2',m_soft,.4)) for i in range(2)])
ic('i_stone',[Box(-.38,-.30,.02,.30,0,6,M('stone',m_soft,.3)),Box(.05,-.30,.42,.30,0,5.4,M('stone',m_soft,.1)),Box(-.2,-.24,.24,.2,6,11,M('stone',m_soft,.5))])
hm=[Box(-.05,-.05,.05,.05,-12,8,TIM(1)),Box(-.32,-.13,.32,.13,8,15,M('iron',m_soft,.8))]
ic('hammer',hm,(-13,13,-24,16)) if False else None
for n,(im,o) in all_people().items(): put(n,im,o[0],o[1])
for n,(im,o) in icons().items(): put(n,im,0,0)
from people import C
import numpy as _np
_s=items['i_sad'][0].copy(); _a=_np.array(_s).astype(int); _k=(_a[...,3]>0)&(_a[...,:3].sum(-1)>200); _l=_a[...,:3].max(-1); _a[...,0]=_np.where(_k,_l*.52,_a[...,0]); _a[...,1]=_np.where(_k,_l*.86,_a[...,1]); _a[...,2]=_np.where(_k,_l*.36,_a[...,2]); items['i_sick']=(Image.fromarray(_a.clip(0,255).astype('uint8'),'RGBA'),0,0)   # hasta yüz
h=C(18,18); 
for i in range(9): h.r(7+i,7+i,2,2,'#8a5f3a'); h.r(8+i,7+i,1,1,'#a97c52')
h.r(2,3,10,6,'#aab2ba'); h.r(2,3,10,2,'#e4e9ec'); h.r(2,8,10,1,'#6c7680'); h.r(5,1,3,2,'#8a939c'); h.outline(); put('hammer',h.im,0,0)
# dışarıdan gelen (Nano Banana) çizimler: art/gelen/*.png; aynı addaki çizimin yerine geçer (al.py hazırlar)
GEL=os.path.join(HERE,'gelen'); hd={}
if os.path.exists(os.path.join(GEL,'gelen.json')):
    for n,(ox,oy,k) in json.load(open(os.path.join(GEL,'gelen.json'))).items(): items[n]=(Image.open(os.path.join(GEL,n.replace('~','_gece_')+'.png')).convert('RGBA'),ox,oy); hd[n]=k
    for n in list(hd):
        if '~' not in n and n+'~l' in items and n+'~l' not in hd: del items[n+'~l']      # gece hâli gelmediyse gündüzü kullanılır
# yerleştirme (raf yöntemi)
names=sorted(items,key=lambda n:(-items[n][0].height,-items[n][0].width)); W=2048 if hd else 1024; x=y=rh=0; pos={}
for n in names:
    im=items[n][0]
    if x+im.width+1>W: x=0; y+=rh+1; rh=0
    pos[n]=(x,y); x+=im.width+1; rh=max(rh,im.height)
at=Image.new('RGBA',(W,y+rh)); meta={}
for n in names:
    im,ox,oy=items[n]; at.paste(im,pos[n]); meta[n]=[pos[n][0],pos[n][1],im.width,im.height,round(ox,1),round(oy,1)]
    if n in hd: k=hd[n]; meta[n]=[pos[n][0],pos[n][1],round(im.width/k,2),round(im.height/k,2),round(ox/k,2),round(oy/k,2),im.width,im.height]
if not hd: json.dump(meta,open(os.path.join(OUT,'atlas0.json'),'w'),separators=(',',':'))   # kodla çizilen takımın ölçüleri: gelenler buna oturur
at.save(os.path.join(OUT,'atlas.png'),optimize=True); json.dump(meta,open(os.path.join(OUT,'atlas.json'),'w'),separators=(',',':'))
print(len(meta),'görsel',at.size,os.path.getsize(os.path.join(OUT,'atlas.png'))//1024,'KB')
