import json,cv2,numpy as np,pickle
from dom import *
from shapely.geometry import Polygon,box
from shapely.ops import unary_union
from scipy import ndimage as ndi
p2=2.;W,H=int((X1-X0)/p2),int((Z1-Z0)/p2)
def tp(P): return ((np.array(P)-[X0,Z0])/p2).round().astype(np.int32)
land=[]
for a,i,r in json.load(open('raw/land.json')):
    q=Polygon(r).buffer(0)
    if not q.is_empty: land.append(q)
A=box(X0-50,Z0-50,X1+50,Z1+50); land=unary_union(land).intersection(A)
m=np.zeros((H,W),np.uint8)
for g in (land.geoms if hasattr(land,'geoms') else [land]):
    cv2.fillPoly(m,[tp(g.exterior.coords)],1)
    for h in g.interiors: cv2.fillPoly(m,[tp(h.coords)],0)
# v2'nin deniz verisi (batı kısmı için; indirilen kara çokgenleri yalnız doğu/kuzey)
meta=json.load(open('/tmp/v/istanbul3d-v2/data/meta.json')); old=np.ones((H,W),np.uint8)
for poly in meta['sea']:
    for j,r in enumerate(poly): cv2.fillPoly(old,[tp(np.array(r).reshape(-1,2))],0 if j==0 else 1)
mod=m.copy(); xe=int((6400-X0)/p2); mod[:,:xe]=old[:,:xe]      # 1 = kara (bugün)
mod[int((5750-Z0)/p2):,:xe]=old[int((5750-Z0)/p2)-5,:xe]
T=json.load(open('traced.json')); b=np.zeros((H,W),np.uint8)
EU,BE,AS=T['SUR_ICI'],T['BEYOGLU'],T['ASYA']
for L in (EU,BE,AS): cv2.polylines(b,[tp(L)],False,1,2)
cuts=[(EU[0],BE[0]),(BE[-1],AS[0]),(EU[-1],(EU[-1][0],Z1)),(AS[-1],(AS[-1][0],Z1))]
for c in cuts: cv2.line(b,tuple(int(v) for v in tp([c[0]])[0]),tuple(int(v) for v in tp([c[1]])[0]),1,2)
f=1-b; mm=np.zeros((H+2,W+2),np.uint8); s=tuple(int(v) for v in tp([(1000,3000)])[0]); cv2.floodFill(f,mm,s,2); SK=(f==2)
print('Kauffer denizi km2',SK.sum()*p2*p2/1e6,'temas',SK[0].any(),SK[:,0].any(),SK[:,-1].any(),SK[-1].any())
bb=np.zeros((H,W),np.uint8)
for a,i,r in json.load(open('raw/land.json')):
    for q,w in zip(r,r[1:]+r[:1]):
        if np.hypot(q[0]-w[0],q[1]-w[1])<700 and max(q[1],w[1])<-1500: cv2.line(bb,tuple(int(v) for v in tp([q])[0]),tuple(int(v) for v in tp([w])[0]),1,2)
cv2.line(bb,tuple(int(v) for v in tp([BE[-1]])[0]),tuple(int(v) for v in tp([AS[0]])[0]),1,2)
# kıyı uçlarını Kauffer çizgisine bağla
for e in (BE[-1],AS[0]):
    n=min((q for a,i,r in json.load(open('raw/land.json')) for q in r if q[1]<e[1]-30),key=lambda q:np.hypot(q[0]-e[0],q[1]-e[1])); print('bag',e,n); cv2.line(bb,tuple(int(v) for v in tp([e])[0]),tuple(int(v) for v in tp([n])[0]),1,2)
f=1-bb; mm=np.zeros((H+2,W+2),np.uint8); cv2.floodFill(f,mm,tuple(int(v) for v in tp([(4600,-3000)])[0]),2); NB=(f==2); print('Bogaz km2',NB.sum()*4/1e6,NB[:,-1].any(),NB[-1].any())
yy,xx=np.mgrid[0:H,0:W]; X=xx*p2+X0;Z=yy*p2+Z0
def side(a,b_): return (b_[0]-a[0])*(Z-a[1])-(b_[1]-a[1])*(X-a[0])
north=(side(BE[-1],AS[0])<0)&(X>2600); halic=(side(EU[0],BE[0])<8*300)&(Z<-3150)&(X<-1500)&(X>-4500); west=(X<EU[-1][0]+4)&(Z>3000)
sea=SK|NB|((mod==0)&(halic|west))
sea=ndi.binary_closing(sea,iterations=6); 
# küçük parçaları temizle
l,n=ndi.label(sea); a=np.bincount(l.ravel()); keep=np.nonzero(a>4000)[0]; sea=np.isin(l,keep[keep>0])
l,n=ndi.label(~sea); a=np.bincount(l.ravel()); small=[i for i in range(1,n+1) if a[i]<150]; sea|=np.isin(l,small)
# Kız Kulesi adacığı
cv2q=np.zeros((H,W),np.uint8); cv2.circle(cv2q,tuple(int(v) for v in tp([(2108,265)])[0]),int(17/p2),1,-1); sea&=(cv2q==0)
np.save('gen/sea2.npy',sea)
cs,hi=cv2.findContours(sea.astype(np.uint8),cv2.RETR_CCOMP,cv2.CHAIN_APPROX_NONE)
P=[]
for i,c in enumerate(cs):
    if hi[0][i][3]<0 and len(c)>40:
        r=[cv2.approxPolyDP(c,1.1,True).reshape(-1,2)];j=hi[0][i][2]
        while j>=0:
            if len(cs[j])>12: r.append(cv2.approxPolyDP(cs[j],1.1,True).reshape(-1,2))
            j=hi[0][j][0]
        P.append([[round(float(v),1) for q in k for v in (q[0]*p2+X0,q[1]*p2+Z0)] for k in r if len(k)>2])
json.dump(P,open('gen/sea.json','w'));print('cokgen',len(P),[len(p[0])//2 for p in P])
v=np.where(sea,np.uint8(150),np.uint8(235)); v=cv2.cvtColor(v,cv2.COLOR_GRAY2BGR); e=cv2.Canny((mod*255).astype(np.uint8),50,150)>0; v[e]=(0,0,255)
cv2.imwrite('sea.png',cv2.resize(v,None,fx=.2,fy=.2,interpolation=cv2.INTER_AREA))
