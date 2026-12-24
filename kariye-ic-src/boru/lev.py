# levhalarin (duz duvar, zemin...) goruntusunu kaynaklardan uret: renk + bosluk maskesi
from boya import *; from cephe import strip; import sys,time
def tarama_orto(L,r):
    # duvar seridi / zemin icin taramadan dik izdusum
    P,I,U=scan(); T=tex(); _,_,X=L.grid(r); H,W=X.shape[:2]
    if L.tur=='duvar':
        C,M,Dp,TI,fr,Lt=strip(L.pl,r,-3.95,L.ytop,.16,.14); C=C[:H,:W]; M=M[:H,:W]; 
        if C.shape[:2]!=(H,W): C=cv2.copyMakeBorder(C,0,H-C.shape[0],0,W-C.shape[1],cv2.BORDER_REPLICATE); M=cv2.copyMakeBorder(M.astype(np.uint8),0,H-M.shape[0],0,W-M.shape[1],cv2.BORDER_CONSTANT)>0
        return C,M
    if L.tur=='zemin':
        x0,x1,z0,z1=L.kutu; c=P[I].mean(1); fy=floor(c[:,0],c[:,2]); s=(np.abs(c[:,1]-fy)<.10)&(c[:,0]>x0-.2)&(c[:,0]<x1+.2)&(c[:,2]>z0-.2)&(c[:,2]<z1+.2); J=I[s]
        if len(J)==0: return np.zeros((H,W,3),np.uint8),np.zeros((H,W),bool)
        uv=np.stack([(P[:,0]-x0)*r-.5,(P[:,2]-z0)*r-.5],1); z=1000-P[:,1]; zb,tid,b1,b2=raster(uv,z,J,W,H); m=tid>=0; t=np.where(m,tid,0); b0=1-b1-b2; q=U[J[t,0]]*b0[...,None]+U[J[t,1]]*b1[...,None]+U[J[t,2]]*b2[...,None]; h,w=T.shape[:2]; C=cv2.remap(T,(q[...,0]*w-.5).astype(np.float32),(q[...,1]*h-.5).astype(np.float32),cv2.INTER_LINEAR); C[~m]=0; return C,m
    return None,None
def normal_grid(X):
    dy=np.gradient(X,axis=0) if X.shape[0]>1 else np.zeros_like(X); dx=np.gradient(X,axis=1) if X.shape[1]>1 else np.zeros_like(X); n=np.cross(dx,dy); return n/(np.linalg.norm(n,axis=2,keepdims=True)+1e-12)
def gecerli(L,X,u,v):
    m=np.ones(X.shape[:2],bool)
    if L.tur=='duvar': j=np.clip(np.searchsorted(L.s0,u,side='right')-1,0,len(L.kes)-1); m&=(L.ytop-v)<L.kes[j]+.10; m&=~kapi_delik(X); m&=X[...,1]>floor(X[...,0],X[...,2])-.03
    if L.tur=='kubbe': m&=np.hypot(u-L.R,v-L.R)<L.R
    return m
def uret(L,r,ek=()):
    u,v,X=L.grid(r); H,W=X.shape[:2]; N=normal_grid(X); m=gecerli(L,X,u,v)
    if L.tur=='duvar': j=np.clip(np.searchsorted(L.s0,u,side='right')-1,0,len(L.fr)-1); N=np.stack([L.nrm[j][...,0],np.zeros_like(u),L.nrm[j][...,1]],-1); ak=np.where(L.kes[j]>.5,0,np.clip(((L.ytop-v)-(L.kes[j]-.25))/.25,0,1))
    else: ak=np.zeros_like(u)
    if L.tur=='kubbe': ak=np.zeros_like(u)
    C0,M0=tarama_orto(L,r); c0=l0=v0=None
    if C0 is not None:
        cl=lin(C0); s=.055*r; k_=np.ones((max(3,int(.07*r)|1),)*2,np.uint8); Mk=cv2.morphologyEx(M0.astype(np.uint8),cv2.MORPH_CLOSE,k_); mf=M0.astype(np.float32); b=cv2.GaussianBlur(mf,(0,0),s); lo=np.stack([cv2.GaussianBlur(cl[...,k]*mf,(0,0),s) for k in range(3)],-1)/np.maximum(b,1e-3)[...,None]; dst=np.clip((cv2.distanceTransform(cv2.copyMakeBorder(Mk,1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1]/r-.09)/.12,0,1)*M0
        # uydurma (bulanik) yerler: ayrintisi olmayan ve sinira yakin bolgeler
        g=np.log2(cv2.cvtColor(C0,cv2.COLOR_RGB2GRAY).astype(np.float32)+8); hp=np.abs(g-cv2.GaussianBlur(g,(0,0),r*.012)); e=cv2.GaussianBlur(hp*mf,(0,0),r*.05)/np.maximum(cv2.GaussianBlur(mf,(0,0),r*.05),1e-3); L.ayr=e; bul=np.clip((.028-e)/.012,0,1); kenar=cv2.GaussianBlur((1-mf),(0,0),r*.45); bul=bul*np.clip(kenar/.10,0,1); L.bul=bul; v0=(dst*(1-bul)).reshape(-1); c0=cl.reshape(-1,3); l0=lo.reshape(-1,3)
    idx=np.where(m.reshape(-1))[0]; o,ok,wf=F(X.reshape(-1,3)[idx],N.reshape(-1,3)[idx],float(r),None if c0 is None else c0[idx],None if l0 is None else l0[idx],None if v0 is None else np.where(v0[idx]>.02,v0[idx],0),akis=ak.reshape(-1)[idx],ek=ek,egik=.4 if L.tur=='zemin' else 1.0)
    im=np.zeros((H*W,3),np.float32); bos=np.ones(H*W,bool); im[idx]=np.where(ok[:,None],o,0); bos[idx]=~ok; return im.reshape(H,W,3),bos.reshape(H,W),m
def goster(im,bos,m): c=srgb(omuz(im.reshape(-1,3))).reshape(im.shape).astype(np.uint8); c[bos&m]=(0,150,70); c[~m]=(20,20,30); return c
if __name__=='__main__':
    t=time.time(); LL=tum_levhalar(); A={l.ad:l for l in LL}; kaynaklar(); print('kaynaklar',round(time.time()-t)); r=int(sys.argv[2]); ims=[]
    for k in sys.argv[3:]:
        t=time.time(); im,bos,m=uret(A[k],r); g=goster(im,bos,m); g=cv2.copyMakeBorder(g,16,2,0,0,cv2.BORDER_CONSTANT,value=(255,255,255)); cv2.putText(g,k+'  bos %.0f%%'%(100*(bos&m).sum()/m.sum()),(3,12),0,.42,(0,0,0),1); ims.append(g); print(k,im.shape,round(time.time()-t,1))
    W=max(i.shape[1] for i in ims); cv2.imwrite(D+'shots/'+sys.argv[1],np.vstack([cv2.copyMakeBorder(i,0,0,0,W-i.shape[1],cv2.BORDER_CONSTANT,value=(255,255,255)) for i in ims])[...,::-1],[1,88]); print(W)
