# parekklesion panolari: gercek panolardan (acik damarli / koyu benekli) olculu yerlesimle
import pano as pn; import tasduvar as td; from tasduvar import *
YT=pn.YT; r=200
LEV=seritler()
# (s0,s1,tur) a: acik damarli, k: koyu benekli. gorunen ust kenarlardan olculdu
PNL={'PNa':[(.03,.40,'k'),(.50,1.22,'a'),(1.32,1.98,'k'),(2.20,2.66,'a')],'PNb':[(.14,.64,'a')],'PN':[(.02,.21,'k'),(.33,1.08,'a'),(5.12,5.64,'k')],'PNc':[(1.92,2.52,'a'),(2.64,3.22,'k'),(3.34,3.96,'a'),(4.09,4.70,'k')],'PE':[(.10,.73,'a')],'PSa':[(.07,.68,'k'),(.82,1.44,'a'),(1.56,2.20,'k'),(2.32,2.78,'a'),(3.20,4.54,'a'),(4.86,5.55,'a'),(9.40,10.17,'k'),(10.62,11.42,'a'),(11.86,12.60,'k'),(16.55,17.36,'a'),(17.72,18.40,'k'),(18.54,19.20,'a')]}
ZON={'PNa':[(0,2.7)],'PNb':[(0,.68)],'PN':[(0,1.27),(5.02,5.72)],'PNk':[(0,.2)],'PNc':[(1.66,4.9)],'PE':[(0,1)],'PSa':[(0,5.68),(9.27,12.94),(16.42,19.3)]}
def parca(im,s0,s1,y0,y1,yt): return im[int((yt-y0)*r):int((yt-y1)*r),int(s0*r):int(s1*r)].copy()
def duzle(p,s=.18): # parcanin kendi golge gecisini al
    g=cv2.GaussianBlur(p,(0,0),s*r,borderType=cv2.BORDER_REFLECT); return p-g+p.reshape(-1,3).mean(0)
def kap(p,h,w,rng): # aynali doseme
    H,W=p.shape[:2]; q=np.concatenate([p,p[:,::-1]],1); q=np.concatenate([q,q[::-1]],0); oy=rng.integers(0,max(1,2*H)); ox=rng.integers(0,max(1,2*W)); q=np.roll(q,(-oy,-ox),(0,1)); n=(h//q.shape[0]+1,w//q.shape[1]+1); return np.tile(q,(n[0],n[1],1))[:h,:w]
if __name__=='__main__':
    im,bos,m=yukle('PSa'); yt=YT['PSa']; ac=duzle(parca(im,10.70,11.36,-2.80,-3.44,yt)); ko=duzle(parca(im,11.90,12.44,-2.80,-3.40,yt)); pem=duzle(parca(im,10.75,11.40,-3.50,-3.585,yt),.05); serit=parca(im,10.85,11.40,-3.585,-3.86,yt); serit=serit-serit.mean(1,keepdims=True)+np.median(serit,1,keepdims=True); mean=lambda p:np.round(p.reshape(-1,3).mean(0),2); print('acik',mean(ac),'koyu',mean(ko),'pembe',mean(pem)); beyaz=mean(ac)+.45
    rng=np.random.default_rng(4); pem_m=pem.reshape(-1,3).mean(0)
    for a in YT:
        q=np.load(D+'lev2/'+a+'.npz'); A=q['im'].astype(np.float32); im,bos,m=yukle(a); H,W=bos.shape; yt=YT[a]; ok=m&~bos
        for z in pn.SIL.get(a,[]): ok[max(0,int((yt-z[2])*r)):max(0,int((yt-z[3])*r)),int(z[0]*r):int(z[1]*r)]=False
        S=np.zeros_like(A); u,v,X=[l for l in LEV if l.ad==a][0].grid(r); fl=floor(X[...,0],X[...,2])[-1]; Y=yt-(np.arange(H)+.5)/r
        S[:]=pem_m; nz_=lambda sg,am:(cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),sg)*am)[...,None]; S+=nz_(1.4,.16)+nz_(8,.9)+nz_(30,3.0)*np.array([1,.9,.8],np.float32)
        for s0,s1,t in PNL.get(a,[]):
            x0,x1=int(s0*r),min(W,int(s1*r)); y0,y1=int((yt+2.745)*r),int((yt+3.475)*r); y0=max(y0,0); p=kap(ac if t=='a' else ko,y1-y0,x1-x0,rng); S[y0:y1,x0:x1]=p; c=3
            for sl in ((slice(y0,y0+c),slice(x0,x1)),(slice(y1-c,y1),slice(x0,x1)),(slice(y0,y1),slice(x0,x0+c)),(slice(y0,y1),slice(x1-c,x1))): S[sl]=beyaz+rng.normal(0,.06,S[sl].shape[:2])[...,None]
        y0=int((yt+3.585)*r); hh=H-y0; st=cv2.resize(serit,(serit.shape[1],serit.shape[0])); st=np.concatenate([st,np.repeat(st[-1:],max(0,hh-st.shape[0]),0)],0)[:hh]; S[y0:]=kap(np.concatenate([st,st],1),hh,W,np.random.default_rng(0))*0+np.tile(np.concatenate([st,st[:,::-1]],1),(1,W//(2*st.shape[1])+1,1))[:,:W]
        # aydinlik: gercekle farkin yumusak uzantisi
        band=ok&(Y[:,None]<-2.62); df=np.clip(np.where(band[...,None],im-S,0),-2,2); f=.1; dfs=cv2.resize(df.astype(np.float32),None,fx=f,fy=f,interpolation=cv2.INTER_AREA); bs=cv2.resize(band.astype(np.float32),(dfs.shape[1],dfs.shape[0]),interpolation=cv2.INTER_AREA); G=np.zeros_like(dfs); wt=np.zeros_like(bs)
        for sg,pw in ((.25,1),(.6,.15),(2.0,.02),(8,.002)): n=cv2.GaussianBlur(bs,(0,0),sg*r*f,borderType=cv2.BORDER_CONSTANT); G+=pw*cv2.GaussianBlur(dfs,(0,0),sg*r*f,borderType=cv2.BORDER_CONSTANT); wt+=pw*n
        G=cv2.resize(G/np.maximum(wt,1e-7)[...,None],(W,H),interpolation=cv2.INTER_CUBIC); G=G-.0
        dst=np.clip(cv2.distanceTransform(ok.astype(np.uint8),cv2.DIST_L2,5)/(.05*r),0,1); zs=np.zeros((H,W),bool)
        for s0,s1 in ZON.get(a,[]): zs[:,int(s0*r):min(W,int(s1*r))]=True
        zs&=(Y[:,None]<-2.60); w=np.where(zs,1-dst,0)[...,None]; A=A*(1-w)+(S+G)*w
        if a in ('PNk','PNc'): # dikey sureklilik: kapi kanadi, sove, siva
            sx=slice(int(.2*r),W) if a=='PNk' else slice(0,int(1.66*r)); yk=int((yt+(2.90 if a=='PNk' else 2.60))*r); ref=A[max(0,yk-20):yk,sx]; o2=ok[max(0,yk-20):yk,sx]; col=(ref*o2[...,None]).sum(0)/np.maximum(o2.sum(0),1)[:,None]; g=o2.sum(0)>3; xs=np.arange(col.shape[0]); 
            for c in range(3): col[:,c]=np.interp(xs,xs[g],col[g,c])
            col=cv2.GaussianBlur(col[None].astype(np.float32),(0,0),3)[0]
            nz=cv2.GaussianBlur(rng.normal(0,1,(H-yk,col.shape[0])).astype(np.float32),(0,0),1.5)*.12+cv2.GaussianBlur(rng.normal(0,1,(H-yk,col.shape[0])).astype(np.float32),(0,0),14)*1.2; A[yk:,sx]=np.where((dst[yk:,sx][...,None]>.95)&(a=='PNx'),A[yk:,sx],col[None]+nz[...,None])
        np.savez(D+'lev2/'+a+'.npz',im=A.astype(np.float16),m=m)
    ims=[]
    for a in ('PNa','PNb','PN','PNk','PNc'): q=np.load(D+'lev2/'+a+'.npz'); ims.append(izgarali(a,150,YT[a],q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']))
    q=np.load(D+'lev2/PSa.npz'); s=izgarali('PSa',150,YT['PSa'],q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']); yigin([np.hstack(ims[:2]),np.hstack(ims[2:4]),ims[4],s[:,:1500],s[:,1450:]],'b5.jpg')
