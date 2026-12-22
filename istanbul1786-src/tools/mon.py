import numpy as np,time,fast_simplification as fs
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
import json
k=json.load(open('k.json'));C0=k['meta']['centre']
t0=time.time();OUT=[]
for f in (4,8,9,10,25,26,27,28):
    d=np.load('dump/m%d.npz'%f);p=d['p'].astype(np.float64);c=d['c'];i=d['i'].reshape(-1,3).astype(np.int64)
    if len(c)==1: c=np.repeat(c,len(p),0)
    c=np.clip(c,0,1)**(1/2.2)*255
    q=np.round(p*50).astype(np.int64);cq=np.round(c/12).astype(np.int64)
    key=np.c_[q,cq];u,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.ravel()
    P=u[:,:3]/50.;C=np.zeros((len(u),3));np.add.at(C,inv,c);C/=np.bincount(inv)[:,None]
    F=inv[i];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])]
    n,l=connected_components(coo_matrix((np.ones(len(F)*2),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),shape=(len(P),len(P))),directed=False)
    fl=l[F[:,0]];o=np.argsort(fl,kind='stable');F=F[o];fl=fl[o];b=np.r_[0,np.nonzero(np.diff(fl))[0]+1,len(fl)]
    a0=len(F);a1=0;tiny=0
    for s,e in zip(b[:-1],b[1:]):
        T=F[s:e];v,ii=np.unique(T,return_inverse=True);V=P[v];ii=ii.reshape(-1,3);ext=np.ptp(V,axis=0);sz=np.linalg.norm(ext);col=C[v].mean(0)
        if sz<1.3 or (sz<1.9 and len(ii)>8): tiny+=len(ii);continue
        nt=len(ii)
        # hedef: boya göre üçgen (kubbe r=13 -> ~160, küçük kubbecik ~40, kutular dokunulmaz)
        tgt=int(max(12,8.5*sz**.75)) if nt>14 else nt
        if f==9: tgt=int(max(tgt,nt*.45))
        if nt>tgt*1.15:
            try:
                V2,I2=fs.simplify(V.astype(np.float32),ii.astype(np.int32),target_count=tgt,agg=5)
                if len(I2)>3: V,ii=V2.astype(float),I2
            except Exception as ex: pass
            OUT.append((V,ii,np.repeat(col[None],len(V),0)))
        else: OUT.append((V,ii,C[v]))
        a1+=len(ii)
    print(f,'ucgen',a0,'->',a1,'atilan',tiny,'parca',len(b)-1,round(time.time()-t0),flush=True)
h={}
for V,I,c in OUT:
    b=int(np.linalg.norm(np.ptp(V,axis=0))//3)*3; q=h.setdefault(b,[0,0]);q[0]+=1;q[1]+=len(I)
print(sorted(h.items())[:14])
n=0;Vs=[];Is=[];Cs=[]
for V,I,c in OUT: Vs.append(V);Is.append(I+n);Cs.append(c);n+=len(V)
V=np.vstack(Vs);I=np.vstack(Is);C=np.vstack(Cs)
# sahne -> E,N -> harita x,z ; y deniz seviyesine
E=V[:,0]+C0[0];N=-V[:,2]+C0[1]
lon=E/84013+28.978;lat=N/111050+41.0075
X=(lon-28.979)*84034;Z=-(lat-41.0235)*110574;Y=V[:,1]+33.2
np.savez_compressed('gen/mon_old.npz',v=np.c_[X,Y,Z].astype(np.float32),i=I.astype(np.int32),c=np.clip(C,0,255).astype(np.uint8));print('toplam',len(I),len(V),V.min(0),V.max(0))
