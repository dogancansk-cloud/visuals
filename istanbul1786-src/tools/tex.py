# zemin dokusu: uzak için tek resim, yakın için 1,6 km'lik karolar
import numpy as np,cv2,pickle,json,os,glob
from dom import *;from zones import CEM,BOSTAN,VINE,WOOD as KORU,FIELD
C=pickle.load(open('gen/city.pkl','rb'));OCC=np.load('gen/occ.npy',mmap_mode='r');FH,W=OCC.shape;SEA2=np.load('gen/sea2.npy').astype(np.uint8)
k=json.load(open('k.json'));ow=lambda P:np.c_[(np.asarray(P,float)[:,0]/84013-.001)*84034,-(np.asarray(P,float)[:,1]/111050-.016)*110574];TOPK={q:k['topkapi'][q] for q in('courts','gardens')}
from scipy.spatial import cKDTree
_r=np.random.default_rng(5);_g=np.stack(np.meshgrid(np.arange(X0,X1,115.),np.arange(Z0,Z1,115.)),-1).reshape(-1,2);_g=_g+_r.uniform(-50,50,_g.shape);VT=cKDTree(_g);VC=np.array([(206,190,132),(190,184,116),(176,180,108),(214,196,148),(168,172,100),(196,172,128)],float)[_r.integers(0,6,len(_g))];VA=_r.uniform(0,3.14,len(_g))
SF={}
def soft(L_,bl):
    kk_=id(L_)
    if kk_ not in SF:
        m=np.zeros((FH//10,W//10),np.uint8);[cv2.fillPoly(m,[((np.asarray(P,float)-[X0,Z0])/10).round().astype(np.int32)],255) for P in L_];SF[kk_]=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),bl/10)
    a=(np.arange(W,dtype=np.float32)/10)[None].repeat(H,0);b=((np.arange(H,dtype=np.float32)+Y0)/10)[:,None].repeat(W,1);return cv2.remap(SF[kk_],a,b,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
GR={}
def noise(s,sd):
    if (s,sd) not in GR: GR[(s,sd)]=cv2.GaussianBlur(np.random.default_rng(sd).random((FH//s+3,W//s+3)).astype(np.float32),(0,0),1.0)*1.0
    g=GR[(s,sd)];a=(np.arange(W,dtype=np.float32)/s)[None].repeat(H,0);b=((np.arange(H,dtype=np.float32)+Y0)/s)[:,None].repeat(W,1);n=cv2.remap(g,a,b,cv2.INTER_LINEAR);return (n-.5)*3.2
A=np.array
def mix(img,col,al):
    for q in range(3): img[...,q]+=(col[q]-img[...,q])*al
O='site/data/g/';[os.remove(f) for f in glob.glob(O+'*')];TS=1600;n=0;GT=[];FAR=[];PREV=[]
for J in range(0,FH,TS):
    M=80;Y0=max(0,J-M);Y1_=min(FH,J+TS+M);H=Y1_-Y0;occ=np.array(OCC[Y0:Y1_])
    def px(P): return ((np.asarray(P,float)-[X0,Z0+Y0])*8).round().astype(np.int32)
    sea=cv2.resize(SEA2[Y0//2:(Y1_+1)//2],(W,H),interpolation=cv2.INTER_NEAREST)
    n1,n2,n3=noise(160,1),noise(40,2),noise(7,4)
    A=np.array
    def mix(img,col,al): 
        for q in range(3): img[...,q]+= (col[q]-img[...,q])*al
    img=np.zeros((H,W,3),np.float32);base=A([196,190,132.]);img[:]=base
    mix(img,(168,176,104),np.clip(.45+n1*.7+n2*.25,0,1));mix(img,(214,196,150),np.clip(n1*-.6+n2*.4-.05,0,.7))
    def mask(L,blur=0):
        m=np.zeros((H,W),np.uint8);[cv2.fillPoly(m,[px(P)],255,shift=3) for P in L];return (cv2.GaussianBlur(m,(0,0),blur) if blur else m).astype(np.float32)/255
    xx=np.arange(W,dtype=np.float32)[None];zz=(np.arange(H,dtype=np.float32)+Y0)[:,None]
    fm=np.clip((soft(FIELD,70)+n1*.18+n2*.16-.42)*7,0,1);a,b=np.meshgrid(np.arange(0,W,8)+4.+X0,np.arange(Y0,Y0+H+8,8)+4.+Z0);wx=a+18*np.sin(b/47.);wz=b+18*np.sin(a/61.);_,vi=VT.query(np.c_[wx.ravel(),wz.ravel()]);vi=vi.reshape(a.shape)
    tone=VC[vi].astype(np.float32);ang=VA[vi].astype(np.float32);tone=cv2.resize(tone,(W+0,a.shape[0]*8),interpolation=cv2.INTER_LINEAR)[:H];ang=cv2.resize(ang,(W,a.shape[0]*8),interpolation=cv2.INTER_NEAREST)[:H];stp=np.sin((xx*np.cos(ang)+zz*np.sin(ang))*1.1)*5
    for q in range(3): img[...,q]+=((tone[...,q]+stp)-img[...,q])*fm*.8
    del tone,ang,stp,fm
    m=mask(VINE,1.5);d=((xx%7<2.4)|(zz%9<1.5));mix(img,(190,170,118),m*.9);mix(img,(120,142,70),m*d*.75)
    m=mask(BOSTAN,1);r=((xx*.8+zz*.6)%6<3.2);mix(img,(150,128,88),m*.95);mix(img,(112,148,66),m*r*.85)
    mix(img,(136,146,92),np.clip((mask(CEM,14)+n2*.12-.4)*6,0,1)*.8);mix(img,(128,146,82),np.clip((soft(KORU,80)+n1*.22+n2*.2-.45)*5,0,1)*.75)
    # yerleşim zemini: toprak; ev aralarında bahçe yeşili
    h=(occ==3).astype(np.uint8);s=cv2.GaussianBlur(cv2.boxFilter((h>0).astype(np.float32),-1,(61,61)),(0,0),6);al=np.clip(s*6,0,1)
    mix(img,(198,176,138),al*.95);dt=cv2.distanceTransform(((occ!=3)&(occ!=5)&(occ!=9)).astype(np.uint8),cv2.DIST_L2,3);g=np.clip((dt-1.6)/2.2,0,1)*np.clip(s*7,0,1)*np.clip(.75+n2*.5,0,1);mix(img,(142,158,86),g*.85);mix(img,(108,134,62),g*np.clip(n3*1.6,0,1)*.6)
    # saray bahçesi ve meydanlar
    sp=C['saray'];sp=[np.array(q.exterior.coords) for q in (sp.geoms if hasattr(sp,'geoms') else [sp])];mix(img,(150,168,94),mask(sp,2)*.85)
    mix(img,(216,200,166),mask(C['SQ'],1.5)*.9)
    for q in ('courts','gardens'):
        try: L=[ow(p['p'] if isinstance(p,dict) and 'p' in p else p['o'] if isinstance(p,dict) else p) for p in TOPK[q]];mix(img,(220,204,170) if q=='courts' else (134,160,84),mask(L,1)*.7)
        except Exception as e: print(q,e)
    # sokaklar
    st=np.zeros((H,W),np.uint8)
    for w,P,c in C['streets']: cv2.polylines(st,[px(P)],False,255 if c==0 else 215,max(2,round(w)),cv2.LINE_AA,3)
    for q in C['oldlanes']: cv2.fillPoly(st,[px(q)],225,cv2.LINE_AA,3)
    mix(img,(224,208,176),cv2.GaussianBlur(st,(0,0),.7).astype(np.float32)/255*.92)
    # kıyı ve deniz dibi
    ds=cv2.distanceTransform(1-sea,cv2.DIST_L2,5);mix(img,(222,206,166),np.clip(1-ds/9,0,1)*(1-sea)*.8)
    img+= (n3*5+n2*4)[...,None];img[sea>0]=(120,168,176);img=np.clip(img,0,255).astype(np.uint8)
    # yapı dibi gölgesi
    sh=cv2.GaussianBlur(h.astype(np.float32),(0,0),2.2);img=(img*(1-.28*np.clip(sh*1.3,0,1)*(1-sea))[...,None]).astype(np.uint8)
    bgr=img[J-Y0:J-Y0+TS,:,::-1];oc=occ[J-Y0:J-Y0+TS];se=sea[J-Y0:J-Y0+TS]
    FAR.append(cv2.resize(bgr,(2280,max(1,round(bgr.shape[0]*2280/W))),interpolation=cv2.INTER_AREA))
    for i in range(0,W,TS):
        t=bgr[:,i:i+TS]
        if (se[:,i:i+TS]==0).mean()<.004: continue
        u=cv2.copyMakeBorder(t,0,TS-t.shape[0],0,TS-t.shape[1],cv2.BORDER_REPLICATE);sz=1536 if (oc[:,i:i+TS]==3).mean()>.02 else 768;cv2.imwrite(O+'g_%d_%d.jpg'%(i//TS,J//TS),cv2.resize(u,(sz,sz),interpolation=cv2.INTER_AREA),[1,80]);GT.append('%d_%d'%(i//TS,J//TS));n+=1
    del img,sh,ds,st,h,al,g,dt;print(J,flush=True)
    
F=cv2.resize(np.vstack(FAR),(2048,int(2048*FH/W)),interpolation=cv2.INTER_AREA);cv2.imwrite(O+'far.jpg',F,[1,86])
m=json.load(open('site/data/meta.json'));m['gt']=GT;m['gts']=TS;json.dump(m,open('site/data/meta.json','w'),separators=(',',':'));print('karo',n);cv2.imwrite('tx.jpg',cv2.imread(O+'g_2_5.jpg'));os.system('du -sh site/data/g site/data')
