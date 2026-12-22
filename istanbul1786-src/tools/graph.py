import cv2,numpy as np,json,networkx as nx
from skimage.morphology import skeletonize
from scipy.ndimage import map_coordinates
from scipy.spatial import cKDTree
from PIL import Image; Image.MAX_IMAGE_PIXELS=None
from warp import bw
from wv import crop
X0,Z0,st=-6300,-3900,2
im=np.array(Image.open('kauffer.webp').convert('L'));bg=cv2.medianBlur(im,41);D=cv2.GaussianBlur(cv2.subtract(bg,im),(0,0),.8).astype(np.float32)
gx=np.arange(-6300,6500,40);gz=np.arange(-3900,5800,40);mx,mz=np.meshgrid(gx,gz);q=bw(np.c_[mx.ravel(),mz.ravel()]).reshape(len(gz),len(gx),2)
def dark(P):
    a=(P[:,1]+3900)/40;b=(P[:,0]+6300)/40
    px=map_coordinates(q[...,0],[a,b],order=1,mode='nearest');py=map_coordinates(q[...,1],[a,b],order=1,mode='nearest')
    return map_coordinates(D,[py,px],order=1,mode='constant')
band=np.load('band.npy');sk=skeletonize(band>0)
ys,xs=np.nonzero(sk);idx={(y,x):i for i,(y,x) in enumerate(zip(ys,xs))}
G=nx.Graph()
for (y,x) in idx:
    for dy,dx in ((0,1),(1,0),(1,1),(1,-1)):
        t=(y+dy,x+dx)
        if t in idx:
            if dy and dx and ((y,x+dx) in idx or (y+dy,x) in idx): continue
            G.add_edge((y,x),t)
def chains(G):
    out=[];node={n for n in G if G.degree(n)!=2};seen=set()
    for n in node:
        for m in G[n]:
            if (n,m) in seen: continue
            p=[n,m];seen.add((n,m))
            while p[-1] not in node:
                nxt=[t for t in G[p[-1]] if t!=p[-2]]
                if not nxt: break
                p.append(nxt[0])
            seen.add((p[-1],p[-2]));out.append(p)
    return out
def W(p): return np.array([(x*st+X0,y*st+Z0) for y,x in p],float)
def score(P):
    if len(P)<3: return 0
    s=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=max(3,int(s[-1]/3));u=np.linspace(0,s[-1],n);Q=np.c_[np.interp(u,s,P[:,0]),np.interp(u,s,P[:,1])]
    k=np.ones(5)/5
    if n>7: Q[2:-2]=np.c_[np.convolve(Q[:,0],k,'valid'),np.convolve(Q[:,1],k,'valid')]
    t=np.gradient(Q,axis=0);t/=np.hypot(*t.T)[:,None]+1e-9;N=np.c_[-t[:,1],t[:,0]]
    off=np.arange(-14,14.1,1.);V=np.array([dark(Q+N*o) for o in off])      # [ofset, nokta]
    best=0
    for sh in (-4,-3,-2,-1,0,1,2,3,4):
        c=14+sh
        mid=V[c-1:c+2].mean(0);L=V[max(0,c-9):c-2].max(0);R=V[c+3:c+10].max(0)
        best=max(best,np.mean((L>22)&(R>22)&(mid<0.45*np.minimum(L,R))))
    # tarama gölgesi/yazı: dışarıda da çok mürekkep
    out=np.concatenate([V[:4],V[-4:]]).mean()
    return best-0.012*max(0,out-14)
E=[]
for p in chains(G):
    P=W(p);L=np.hypot(*np.diff(P,axis=0).T).sum();E.append([P,L,score(P)])
print(len(E),'toplam',sum(e[1] for e in E))
import pickle;pickle.dump(E,open('edges.pkl','wb'))
c=cv2.cvtColor(cv2.imread('kw.png',0),cv2.COLOR_GRAY2BGR)
for P,L,s in E:
    col=(0,170,0) if s>.45 else (0,170,255) if s>.28 else (0,0,230)
    cv2.polylines(c,[((P-[X0,Z0])/st).round().astype(np.int32)],False,col,3)
crop(-4800,-900,2400,2400,'g1.png',1500,c);crop(-1500,400,2000,2000,'g3.png',1500,c)
