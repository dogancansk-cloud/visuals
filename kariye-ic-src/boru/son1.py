# ucgen basina en iyi fotograf cozunurlugu + ada bilgisi
from boya import *; import scipy.sparse as sp, gc
from k3 import _c
if __name__=='__main__':
    PP,II,src,ok,why,ads=pickle.load(open(D+'sahne.pkl','rb')); P,I,U=scan(); Ik=I[ok]; n=len(Ik); g=sp.coo_matrix((np.ones(2*n),(np.r_[Ik[:,0],Ik[:,1]],np.r_[Ik[:,1],Ik[:,2]])),shape=(len(P),len(P))); nc,lab=sp.csgraph.connected_components(g,directed=False); isl=lab[Ik[:,0]]; uq,isl=np.unique(isl,return_inverse=True); c=P[Ik].mean(1); N=np.cross(P[Ik[:,1]]-P[Ik[:,0]],P[Ik[:,2]]-P[Ik[:,0]]); A=np.linalg.norm(N,axis=1)/2; N/=2*A[:,None]+1e-12
    cr=lambda a,b:a[:,0]*b[:,1]-a[:,1]*b[:,0]; uvA=np.abs(cr(U[Ik[:,1]]-U[Ik[:,0]],U[Ik[:,2]]-U[Ik[:,0]]))/2*8192*6816; print('ada',len(uq),'alan %.0f m2'%A.sum(),'eski yogunluk px/m',np.round(np.sqrt(np.percentile(uvA/np.maximum(A,1e-9),[5,25,50,75,95]))))
    re=np.zeros(n,np.float32); kim=np.full(n,-1)
    for k,f in enumerate(FOTOS):
        s=F2(f,PP,II); q=s.renk(c,N,100.,1.0,1.0)
        if q is not None: i,w,r,_,_=q; r=r*np.clip(w*40,0,1); z=r>re[i]; re[i[z]]=r[z]; kim[i[z]]=k
        s.pir=None; _c.pop(('f',f),None); del s; gc.collect()
    np.savez(D+'son1.npz',isl=isl,A=A,uvA=uvA,c=c,N=N,re=re,kim=kim)
    e=[0,1,50,100,150,200,300,450,900]; h=np.histogram(re,e,weights=A)[0]; print('fotograf cozunurlugu (px/m) -> m2',[(e[i],e[i+1],round(h[i])) for i in range(len(h))]); ar=np.bincount(isl,A); o=np.argsort(-ar); print('en buyuk adalar',[(int(i),round(ar[i],1)) for i in o[:20]])
