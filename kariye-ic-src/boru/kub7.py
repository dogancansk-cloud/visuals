from lev import *; from bak2 import resim; from k3 import _c; import gc
L={l.ad:l for l in tum_levhalar()}['KP']; r=200; u,v,X=L.grid(r); H,W=u.shape; tt=np.hypot(u-L.R,v-L.R); m=tt<L.R; N=normal_grid(X); ix=np.where(m.ravel())[0]; PPs,IIs,_,_,_,_=pickle.load(open(D+'sahne.pkl','rb')); O=np.zeros((H,W,3),np.float32); al=np.zeros((H,W),np.float32)
XX=X.reshape(-1,3)[ix].astype(np.float32); NN=N.reshape(-1,3)[ix].astype(np.float32); del X,N
for n in ('IMG_5713','IMG_5710'):
    s=F2(n,PPs,IIs); o=np.zeros((H*W,3),np.float32); w=np.zeros(H*W,np.float32)
    for i in range(0,len(ix),500000):
        q=s.renk(XX[i:i+500000],NN[i:i+500000],float(r),0.0,.8)
        if q is not None: o[ix[i+q[0]]]=q[3]; w[ix[i+q[0]]]=q[1]
    o=o.reshape(H,W,3); ok=(w.reshape(H,W)>.004)&(tt<np.interp(-3.42,-L.pr[:,1],L.sl)); ok=cv2.morphologyEx(ok.astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9)))
    if n=='IMG_5713': ok=cv2.morphologyEx(ok,cv2.MORPH_CLOSE,np.ones((9,9)))
    n_,lab,st,_=cv2.connectedComponentsWithStats(ok); ok=lab==1+int(np.argmax(st[1:,4])); a=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(ok.astype(np.uint8),2,2,2,2,cv2.BORDER_CONSTANT),cv2.DIST_L2,5)[2:-2,2:-2]/24,0,1)
    if al.max()>0:
        k=(al>.95)&(a>.95); d=np.median((O-o)[k],0); print('ton farki',np.round(d,2)); o=o+d; na=a*(1-al)
    else: na=a
    O+=o*na[...,None]; al+=na; s.pir=None; _c.clear(); del s; gc.collect()
O=O/np.maximum(al,1e-3)[...,None]; ok=al>.9; print('bos',1-(ok&m).sum()/m.sum())
# kutupsalda kenari yansitarak tamamla
nth=6000; th=(np.arange(nth)+.5)/nth*2*np.pi; ht=int(L.R*r); t=np.arange(ht)+.5; TH,T=np.meshgrid(th,t); px=(L.R*r+T*np.cos(TH)-.5).ravel(); py=(L.R*r+T*np.sin(TH)-.5).ravel(); P=samp(O,px,py).reshape(ht,nth,3); K=samp(ok.astype(np.float32),px,py).reshape(ht,nth)>.98
son=ht-1-np.argmax(K[::-1],0)-4; y=np.arange(ht)[:,None]*np.ones((1,nth),int); yy=np.where(y>son[None],np.maximum(2*son[None]-y,0),y); F_=P[yy,np.arange(nth)[None]]; 
b=cv2.GaussianBlur(np.concatenate([F_[:,-60:],F_,F_[:,:60]],1),(0,0),sigmaX=8,sigmaY=1.5)[:,60:-60]; w=np.clip((y-son[None])/40.,0,1)[...,None]*.7; F_=F_*(1-w)+b*w; F_-=(np.clip((y-son[None])/200.,0,1)*.25)[...,None]
a=np.degrees(np.arctan2(v-L.R,u-L.R))%360; Fp=np.concatenate([F_[:,-4:],F_,F_[:,:4]],1); G=samp(Fp,(a/360*nth-.5+4).ravel(),(tt*r-.5).ravel()).reshape(H,W,3); w=np.clip(cv2.distanceTransform(ok.astype(np.uint8),cv2.DIST_L2,5)/20,0,1)[...,None]; C=np.where(ok[...,None],O,G)*w+G*(1-w); C[~m]=G[~m]
np.savez(D+'lev2/KP.npz',im=np.clip(C,-9,1.4).astype(np.float16),m=m); cv2.imwrite(D+'shots/kp7.jpg',cv2.resize(resim(C,np.zeros_like(m),m),(1100,1100),interpolation=cv2.INTER_AREA)[...,::-1]); print(C.shape)
