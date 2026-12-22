import numpy as np,pickle,json,cv2,networkx as nx
from scipy.spatial import cKDTree
from shapely.geometry import LineString,Point,Polygon,MultiPolygon
from shapely.strtree import STRtree
from shapely.ops import unary_union,linemerge
from wv import crop
from dom import *
E=pickle.load(open('edges.pkl','rb')); sea=np.load('gen/sea2.npy')
def issea(x,z): return sea[np.clip(((np.asarray(z)-Z0)/2).astype(int),0,sea.shape[0]-1),np.clip(((np.asarray(x)-X0)/2).astype(int),0,sea.shape[1]-1)]
L=[]
for P,l,s in E:
    P=np.array(P);d=np.hypot(*(P[-1]-P[0]));st=d/max(l,1)
    if s>.45 or (s>.3 and l>30) or (s>.22 and l>60 and st>.95):
        if l<8 and s<.6: continue
        if issea(P[:,0],P[:,1]).mean()>.3: continue
        L.append(LineString(P).simplify(2.0))
print('ilk',len(L),sum(l.length for l in L))
def ends(L):
    G=nx.Graph()
    for i,l in enumerate(L):
        a=tuple(np.round(np.array(l.coords[0])/3).astype(int));b=tuple(np.round(np.array(l.coords[-1])/3).astype(int));G.add_edge(a,b,i=i)
    return G
def direction(l,end):
    c=np.array(l.coords); 
    if end: c=c[::-1]
    # uçtan dışarı yön: 25 m geriden uca
    s=0
    for i in range(1,len(c)):
        s+=np.hypot(*(c[i]-c[i-1]))
        if s>25: break
    v=c[0]-c[i];return c[0],v/(np.hypot(*v)+1e-9)
for rnd,(rmax,cmin) in enumerate([(26,.2),(48,.6),(80,.86),(125,.95)]):
    tr=STRtree(L);pts=np.array([l.coords[k] for l in L for k in (0,-1)]);kt=cKDTree(pts);add=[]
    for i,l in enumerate(L):
        for k in (0,1):
            p,v=direction(l,k)
            if len([j for j in kt.query_ball_point(p,7) if j//2!=i])>0: continue
            best=None
            for j in tr.query(Point(p).buffer(rmax)):
                if j==i: continue
                q=np.array(L[j].interpolate(L[j].project(Point(p))).coords[0]);cand=[q]+[np.array(L[j].coords[t]) for t in (0,-1)]
                for q in cand:
                    d=np.hypot(*(q-p))
                    if d<1 or d>rmax: continue
                    c=np.dot(q-p,v)/d
                    if c<cmin: continue
                    w=d*(2.2-c)
                    if best is None or w<best[0]: best=(w,q)
            if best is not None and best[0]>0: add.append(LineString([p,best[1]]))
    L+=[a for a in add if a.length>2]
    # parça bileşen boyu
    G=nx.Graph();tr=STRtree(L)
    for i,l in enumerate(L):
        G.add_node(i)
        for j in tr.query(l.buffer(5)):
            if j>i and L[j].distance(l)<5: G.add_edge(i,j)
    keep=[];mn=[25,45,90,170][rnd]
    for c in nx.connected_components(G):
        if sum(L[i].length for i in c)>mn: keep+=list(c)
    L=[L[i] for i in keep];print(rnd,len(add),len(L),round(sum(l.length for l in L)))
pickle.dump(L,open('gen/net0.pkl','wb'))
c=cv2.cvtColor(cv2.imread('kw.png',0),cv2.COLOR_GRAY2BGR)
for l in L: cv2.polylines(c,[((np.array(l.coords)-[-6300,-3900])/2).round().astype(np.int32)],False,(0,0,230),3)
crop(-5000,-1900,4600,4600,'n1.png',1800,c);crop(2200,-900,2600,2200,'n2.png',1300,c)
