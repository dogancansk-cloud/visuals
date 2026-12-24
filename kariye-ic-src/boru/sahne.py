# son geometri: temiz tarama (kesme altlari atilmis) + levhalar; ve fotograf kaynaklari (derinlik, maske, piramit)
from geom import *; import duvar2, pickle, os
from cephe import frames
from maske import maske
def seritler():
    out=[]
    for k,(p,c,m) in duvar2.W.items():
        yt=max(c)+.10; L=serit(k,p,yt); L.kes=np.array(c,float); L.kip=np.array(m); L.s0=np.array([f[3] for f in L.fr]); L.nrm=np.array([f[2] for f in L.fr]); 
        of={'BSb':.05,'BNb':.05,'DSb':.03,'IEb':.015}.get(k,0)
        if of:
            f0=L.fX
            def fx(u,v,f0=f0,L=L,of=of): u=np.asarray(u,float); j=np.clip(np.searchsorted(L.s0,u,side='right')-1,0,len(L.fr)-1); n=L.nrm[j]; X=f0(u,v); k_=np.clip((X[...,1]+2.45)/.15,0,1) if L.ad=='BNb' else 1.; X[...,0]-=n[...,0]*of*k_; X[...,2]-=n[...,1]*of*k_; return X
            L.fX=fx
        out.append(L)
    return out
def kapi_delik(X):
    # yuruyus acikliklari: guney kapisi ve kuzeydogu kemerli kapi duvar duzleminden cikarilir
    a=(np.abs(X[...,2]-6.45)<.75)&(((np.abs(X[...,0]+6.59)<.51)&(X[...,1]<-1.10))|((np.hypot(X[...,0]+6.59,X[...,1]+1.10)<.51)))
    b=(np.abs(X[...,0]+4.75)<.12)&(((np.abs(X[...,2]+10.10)<.62)&(X[...,1]<-1.28))|(np.hypot(X[...,2]+10.10,X[...,1]+1.28)<.62))
    return a|b
def tum_levhalar():
    S=seritler(); G=[l for l in levhalar() if l.tur!='duvar' and not l.ad.startswith('KD')]
    G.append(duz('KDk',(-4.50,-.62,-9.44),(0,0,-1),(0,-1,0),1.32,3.32)); G.append(duz('KDn',(-4.730,-1.28,-10.722),(1,0,0),(0,-1,0),.230,2.66)); G.append(duz('KDs',(-4.50,-1.28,-9.478),(-1,0,0),(0,-1,0),.240,2.66))
    def kdt(u,v): a=np.pi-np.asarray(u,float)/.625; z=-10.10+.622*np.cos(a); x0=-4.740+.010*np.clip((-9.478-z)/1.244,0,1); return np.stack([x0+np.asarray(v,float)/.24*(-4.50-x0),-1.28+.622*np.sin(a),z],-1)
    k_=Levha('KDt',np.pi*.625,.24,kdt); k_.tur='egri'; G.append(k_)
    G.append(duz('NKt',(-4.605,-.824,-2.86),(0,0,1),(1,0,0),1.50,.68)); G.append(duz('NKu',(-4.605,-.824,-2.86),(0,0,1),(-.703,.7113,0),1.50,.121))
    G.append(duz('PNt',(.035,-1.834,7.149),(1,0,0),(0,0,-1),.64,.65)); G.append(duz('PNu',(-.055,-1.780,7.149),(1,0,0),(0,-1,0),.855,.056))
    G.append(duz('KK1',(-.055,-1.80,7.100),(.9714,0,-.2375),(0,-1,0),.0927,2.05)); G.append(duz('KK2',(.035,-1.80,7.078),(0,0,-1),(0,-1,0),.58,2.05)); G.append(duz('KK3',(.675,-1.80,6.50),(0,0,1),(0,-1,0),.575,2.05)); G.append(duz('KK4',(.675,-1.80,7.075),(.9835,0,-.1810),(0,-1,0),.1271,2.05))   # naos kapisi ve kucuk kapi: lento alti
    G.append(duz('BKa',(-14.07,-3.35,-1.05),(0,0,-1),(0,-1,0),2.12,.6))
    return S+G
def temiz2(S):
    import scipy.sparse as sp
    P,I,U=scan(); ok,why,c,n=temiz()
    def at(m,k): why[m&ok&(why==0)]=k; ok[m]=False
    for L in S:
        N=len(L.fr)
        for j,(a,d,nr,s,l) in enumerate(L.fr):
            if L.kip[j]!='d': continue
            q=c[:,[0,2]]-a; u=q@d; v=q@nr; dt=np.abs(n[:,0]*nr[0]+n[:,2]*nr[1]); u0=-.06 if j else .04; u1=l+.06 if j<N-1 else l-.04
            at((u>u0)&(u<u1)&(((np.abs(v)<.07)&(dt>.25))|((np.abs(v)<.27)&(dt>.45)))&(c[:,1]<L.kes[j]),6)
    at((c[:,0]>-12.6)&(c[:,0]<-10.3)&((c[:,2]<-11.98)|((c[:,2]<-11.5)&(c[:,0]>-12.2)&(c[:,0]<-11.5)))&(c[:,1]<-.25),7)                              # kuzey kapisi ici
    at((c[:,0]>-9.12)&(c[:,0]<-7.95)&(c[:,2]>-3.05)&(c[:,2]<-1.1)&(c[:,1]<-.50)&(np.abs(n[:,1])<.6),7)   # ana kapi gecidi: kanat kirintilari
    at((c[:,0]>-4.75)&(c[:,0]<-4.2)&(c[:,2]>-5.5)&(c[:,2]<-4.35)&(c[:,1]<-1.05)&(np.abs(n[:,1])<.6),7)
    at((c[:,0]>-4.74)&(c[:,0]<-3.9)&(c[:,2]>-2.87)&(c[:,2]<-1.35)&(c[:,1]<-.825),7)   # naos kapisi acikligi
    V3=P[I]; vy=V3[:,:,1].min(1); vx=V3[:,:,0].max(1)
    at((c[:,0]>-4.76)&(c[:,0]<-3.9)&(c[:,2]>-2.90)&(c[:,2]<-1.32)&(vy<-.835)&(vx>-4.66)&(c[:,1]<-.74),7); at((c[:,0]>-4.78)&(c[:,2]>-2.92)&(c[:,2]<-1.30)&(vx>-4.70)&(vx<-3.9)&(c[:,1]<-.90),7)
    at((c[:,0]>-9.205)&(c[:,0]<-7.95)&(((c[:,2]>-2.96)&(c[:,2]<-2.80))|((c[:,2]>-1.30)&(c[:,2]<-1.14)))&(c[:,1]<-.72)&(np.abs(n[:,1])<.6),7)   # ana kapi sove kosesi
    rk=np.hypot(c[:,2]+10.10,c[:,1]+1.28); at((np.abs(c[:,0]+4.50)<.36)&(((rk<.66)&(c[:,1]>-1.28))|((np.abs(c[:,2]+10.10)<.66)&(c[:,1]<=-1.28))),7)   # kuzeydogu kemerli kapi ici
    at((c[:,0]>.03)&(c[:,0]<.66)&(c[:,2]>6.0)&(c[:,2]<7.12)&(c[:,1]<-1.80),7); at((c[:,0]>-.10)&(c[:,0]<.80)&(c[:,2]>6.3)&(c[:,2]<7.16)&(c[:,1]<-2.36),7)   # kucuk kapi
    for L in S:
        if L.ad!='BNb': continue
        for a,d,nr,s,l in L.fr: q=c[:,[0,2]]-a; u=q@d; v=q@nr; at((u>-.10)&(u<l+.10)&(np.abs(v)<.30)&(c[:,1]<-2.38),7)   # giris ayaginin erimis alt ucu
    at((c[:,0]>-.04)&(c[:,0]<.71)&(c[:,2]>6.0)&(c[:,2]<7.03)&(c[:,1]<-1.02),7)   # kucuk kapi ici kirintilari
    # kopuk kucuk parcalar
    key=np.round(P*1e4).astype(np.int64); _,inv=np.unique(key,axis=0,return_inverse=True); J=inv.ravel()[I[ok]]; m=J.max()+1; g=sp.coo_matrix((np.ones(2*len(J)),(np.r_[J[:,0],J[:,1]],np.r_[J[:,1],J[:,2]])),shape=(m,m)); nc,lab=sp.csgraph.connected_components(g,directed=False)
    A=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1)/2; ar=np.bincount(lab[J[:,0]],A[ok],minlength=nc); idx=np.where(ok)[0]; kk=ar[lab[J[:,0]]]<.6; why[idx[kk]]=8; ok[idx[kk]]=False; print('kopuk parca',(ar<.6).sum()-(ar==0).sum(),'kalan parca',np.round(np.sort(ar[ar>=.6])[::-1][:12],1))
    return ok,why,c,n
def kur(adim=.12):
    P,I,U=scan(); LL=tum_levhalar(); S=[l for l in LL if l.tur=='duvar']; ok,why,c,n=temiz2(S); Ik=I[ok]; Vs=[P];Is=[Ik];src=[np.full(len(Ik),-1)]; off=len(P); lid=[]
    for i,L in enumerate(LL):
        X,q,uv=ucgenle(L,adim)
        if L.tur=='duvar': # parca kesme yuksekligi ustunu at
            cu=uv[q].mean(1); j=np.clip(np.searchsorted(L.s0,cu[:,0],side='right')-1,0,len(L.kes)-1); y=L.ytop-cu[:,1]; q=q[y<L.kes[j]+.10]; q=q[~kapi_delik(X[q].mean(1))]
        if L.tur=='zemin': pass
        Vs.append(X); Is.append(q+off); src.append(np.full(len(q),i)); off+=len(X)
    return np.concatenate(Vs),np.concatenate(Is).astype(np.int32),np.concatenate(src),LL,ok,why
FOTOS=['IMG_5718','IMG_5717','IMG_5719','IMG_5715','IMG_5716','photo-15236','photo-15248','photo-15252','IMG_4759','IMG_5931','IMG_5932','IMG_5933','IMG_5934','IMG_5705','IMG_5706','IMG_5707','IMG_5708','IMG_5709','IMG_5710','IMG_5711','IMG_5712','IMG_5713','IMG_5714']
class Foto:
    def __init__(s,n,PP,II):
        s.ad=n; s.cam=Cam.load(D+'foto/'+n+'_cam.npz'); im=foto(n); s.k=im.shape[1]/s.cam.W; s.full=s.cam.scaled(s.k); s.pir=pir(im,6)
        uv,z=s.cam.proj(PP); s.zb,tid,_,_=raster(uv,z,II,s.cam.W,s.cam.H,.08); zi=np.where(np.isfinite(s.zb),s.zb,99).astype(np.float32); d=cv2.dilate(zi,np.ones((5,5)))-cv2.erode(zi,np.ones((5,5))); e=(d>.12+.03*zi); s.kenar=cv2.dilate(e.astype(np.uint8),np.ones((5,5)))>0
        m=maske(n,s.cam.W,s.cam.H); s.mk=cv2.dilate(m.astype(np.uint8),np.ones((5,5))); g=cv2.cvtColor(cv2.resize(im,(s.cam.W,s.cam.H),interpolation=cv2.INTER_AREA),cv2.COLOR_RGB2GRAY); s.doy=cv2.GaussianBlur((g>250).astype(np.float32),(0,0),6)
        yy,xx=np.mgrid[0:s.cam.H,0:s.cam.W]; s.kose=np.hypot((xx-s.cam.W/2)/(s.cam.W/2),(yy-s.cam.H/2)/(s.cam.H/2)).astype(np.float32)
    def olc(s,X,N,tol=.05):
        # gorunurluk + cozunurluk (px/m)
        uv,z=s.cam.proj(X); W,H=s.cam.W,s.cam.H; ok=(z>.15)&(uv[:,0]>3)&(uv[:,1]>3)&(uv[:,0]<W-4)&(uv[:,1]<H-4); V=s.cam.C-X; d=np.linalg.norm(V,axis=1); cs=np.abs((V*N).sum(1))/np.maximum(d,1e-6); u=np.where(ok,uv[:,0],0); v=np.where(ok,uv[:,1],0)
        i=np.round(u).astype(int); j=np.round(v).astype(int); zb=np.minimum(s.zb[j,i],99); ok&=np.abs(z-zb)<tol+.012*z/np.maximum(cs,.15); ok&=~s.kenar[j,i]; ok&=s.mk[j,i]==0
        r=s.full.K[0,0]/np.maximum(z,.1)*np.sqrt(np.clip(cs,0,1)); return ok,r,cs,uv*s.k+(s.k-1)/2,z,s.doy[j,i],s.kose[j,i]
def normaller(PP,II):
    n=np.cross(PP[II[:,1]]-PP[II[:,0]],PP[II[:,2]]-PP[II[:,0]]); V=np.zeros_like(PP)
    for k in range(3): np.add.at(V,II[:,k],n)
    return V/(np.linalg.norm(V,axis=1)[:,None]+1e-12)
if __name__=='__main__':
    PP,II,src,LL,ok,why=kur(); print('koseler',PP.shape,'ucgen',II.shape,'atilan',np.bincount(why)); pickle.dump((PP,II,src,ok,why,[l.ad for l in LL]),open(D+'sahne.pkl','wb'))
