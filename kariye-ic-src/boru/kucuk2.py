# kucuk parcalar: kapilar, sutunlar, arka serit dolgulari
from bak2 import *; from zemin2 import mermer_dok; from dado import duzle,kap; from tasduvar import taban,uzat; from cephe import strip
r=200; rng=np.random.default_rng(21); Bz=lambda a,s:cv2.GaussianBlur(a.astype(np.float32),(0,0),s); LG=lambda c:np.log2(np.maximum(lin(c),.0015)).astype(np.float32); m3=lambda p:p.reshape(-1,3).mean(0)
def kay(ad,A,m): np.savez(D+'lev2/'+ad+'.npz',im=np.clip(A,-9,1.6).astype(np.float16),m=m)
def itcek(im,ok,ek=.0):
    # push-pull doldurma
    P=[(np.where(ok[...,None],im,0).astype(np.float32),ok.astype(np.float32))]
    while min(P[-1][1].shape)>2:
        a,w=P[-1]; h2,w2=(a.shape[0]+1)//2,(a.shape[1]+1)//2; b=cv2.resize(a,(w2,h2),interpolation=cv2.INTER_AREA); v=cv2.resize(w,(w2,h2),interpolation=cv2.INTER_AREA); P.append((np.where(v[...,None]>1e-6,b/np.maximum(v,1e-6)[...,None],0)*np.minimum(v*4,1)[...,None],np.minimum(v*4,1)))
    a,w=P[-1]; o=a/np.maximum(w,1e-6)[...,None]; g=w>1e-6; o[~g]=o[g].mean(0) if g.any() else 0
    for a,w in P[-2::-1]: u=cv2.resize(o,(a.shape[1],a.shape[0]),interpolation=cv2.INTER_LINEAR); u=cv2.GaussianBlur(u,(0,0),1.0); o=a+u*(1-w[...,None]) if a is not P[0][0] else np.where(ok[...,None],im,u)
    return o
def leke(H,W,k=1.0): return (Bz(rng.normal(0,1,(H,W)),1.3)*.14+Bz(rng.normal(0,1,(H,W)),9)*1.0+Bz(rng.normal(0,1,(H,W)),35)*2.2)[...,None]*k
def ahsap(h,w,cift,taban_l=(-6.1,-6.55,-6.75)):
    # gercek bati kapisi kanadi (tarama), parlama ve mavi yansima duzlenmis
    a=WD[:, :int(.80*r)] if not cift else WD; l=a.mean(2,keepdims=True); d=l-Bz(l[...,0],.22*r)[...,None]; o=cv2.resize(np.clip(d,-1.2,1.2),(w,h),interpolation=cv2.INTER_AREA)
    if o.ndim==2: o=o[...,None]
    return o*.9+np.array(taban_l,np.float32)+leke(h,w,.35)+np.linspace(.25,-.25,h)[:,None,None]
def kapi_dn():
    L=[l for l in seritler() if l.ad=='DN'][0]; u,v,X=L.grid(r); q=np.load(D+'lev2/DN.npz'); A=q['im'].astype(np.float32); m=q['m']; H,W=m.shape; c=Cam.load(D+'foto/photo-15236_cam.npz'); f=foto('photo-15236'); k=f.shape[1]/c.W; y=L.ytop-v; s=u
    # cercevenin perspektif egimini duzelt
    s2=s+np.clip((-1.40-y)/2.35,0,1)*.045
    ec=2.105; aynala=(y<-1.365)&(s>ec); s3=np.where(aynala,2*ec-s,s); s3=s3+np.where(y<-1.36,np.clip((-1.40-y)/2.35,0,1)*.045,0); Xs=L.fX(s3,v); uv,z=c.scaled(k).proj(Xs.reshape(-1,3)); o=samp(f,uv[:,0],uv[:,1],cv2.INTER_CUBIC).reshape(H,W,3); l=LG(np.clip(o,0,255)); (a0,s0),(a1,s1)=PAR['photo-15236']; F_=a0+s0*l
    # beyaz cerceve notr olsun
    notr=lambda a,g:a+(a.mean(2,keepdims=True)-a)*g
    cer=((s>1.40)&(s<2.81)&(y<-1.17)); R_=np.abs(s-ec)
    ust=(y<=-1.17)&(y>-1.365)&(R_<.80); yan=(R_<.695)&(y<=-1.36)&(R_>=.52); ustic=(y<=-1.36)&(y>-1.535)&(R_<.53); alt=(R_<.72)&(y<-3.70); M=(ust|yan|ustic|alt)
    G=notr(F_,.75); G=np.minimum(G,-.15)-.35
    ac=(R_<.525)&(y<=-1.52)&(y>-3.71); t=np.clip((-1.5-y)/2.2,0,1)[...,None]; gun=np.array([-.05,-.03,.02])*(1-t)+np.array([-.75,-.72,-.62])*t; yer=np.clip((-3.18-y)/.12,0,1)[...,None]; gun=gun-yer*.35+leke(H,W,.10)*yer; kenar=np.clip((.525-R_)/.05,0,1)[...,None]; gun=gun-(1-kenar)*.5
    esik=(y<=-3.71)&(R_<.72); 
    w=Bz(M,1.2)[...,None]; A=A*(1-w)+G*w; w=Bz(ac,1.0)[...,None]; A=A*(1-w)+gun*w
    if esik.any(): e=np.array([-2.0,-2.05,-2.15])+leke(H,W,.5)-np.clip((-3.72-y)/.2,0,1)[...,None]*.5; w=Bz(esik,1.0)[...,None]; A=A*(1-w)+e*w
    # kapi disindaki, gorevliden kalan eski dolgu yerleri zaten tas; kemer altinda ince gecis
    kay('DN',A,m); return A,m
def sutunlar():
    # govde dokusu: IMG_5716 / 5715 on yuzunden, silindir acilimi
    P_={}
    for i,ad in ((0,'IMG_5716'),(1,'IMG_5716')):
        x,z,rr,yt=SUT[i]; c=Cam.load(D+'foto/'+ad+'_cam.npz'); f=foto(ad); k=f.shape[1]/c.W; cs=c.scaled(k); rr=.186; dr=np.array([cs.C[0]-x,cs.C[2]-z]); dr/=np.linalg.norm(dr); tn=np.array([-dr[1],dr[0]]); h=int((yt-.02+3.72)*r); y=yt-.03-(np.arange(h)+.5)/r; th=np.linspace(-1.0,1.0,int(2.0*rr*r)); T,Y=np.meshgrid(th,y); Xg=np.stack([x+rr*(np.cos(T)*dr[0]+np.sin(T)*tn[0]),Y,z+rr*(np.cos(T)*dr[1]+np.sin(T)*tn[1])],-1); uv,zz=cs.proj(Xg.reshape(-1,3)); o=samp(f,uv[:,0],uv[:,1],cv2.INTER_CUBIC).reshape(h,len(th),3); (a0,s0),_=PAR[ad]; P_[i]=a0+s0*LG(np.clip(o,0,255)); print('sutun',i,'px/m %.0f'%(cs.K[0,0]/zz.mean()),np.round(m3(P_[i]),2))
    cv2.imwrite(D+'shots/s0.jpg',np.hstack([resim(P_[0]),resim(P_[1])[:P_[0].shape[0]]])[...,::-1])
    for i,(x,z,rr,yt) in enumerate(SUT):
        q=np.load(D+'lev/S%d.npz'%i); m=q['m']; H,W=m.shape; p=P_[i%2]; g=Bz(p,1)*0+cv2.GaussianBlur(p,(0,0),sigmaX=.09*r,sigmaY=.45*r); d=p-g; n=3; w_=W//n+1; e=[]
        for j in range(n): t=d[:, ::(1 if j%2==0 else -1)]; e.append(cv2.resize(t,(w_,t.shape[0]),interpolation=cv2.INTER_LINEAR))
        d=np.concatenate(e,1)[:,:W]; hh=d.shape[0]; d=np.concatenate([d,d[::-1][:max(0,H-hh)]],0)[:H]; mn=cv2.GaussianBlur(p.mean(1,keepdims=True),(0,0),sigmaX=.1,sigmaY=.3*r); mn=np.concatenate([mn,np.repeat(mn[-1:],max(0,H-hh),0)],0)[:H]
        u,v,X=([l for l in levhalar() if l.ad=='S%d'%i][0]).grid(r); 
        # yon isigi: dis nartekste bati pencereleri (−x), parekklesionda dogu (+x) hafif aydinlik
        a=u/rr; yon=np.cos(a)*(-1 if i<2 else 1); A=d*1.0+mn+(yon*.28)[...,None]+mermer_dok(H,W,0,.5,.35,5+i)[...,None]*.5
        t=m3(mn); hedef=np.array([-3.05,-3.15,-3.45]) if i<2 else np.array([-3.35,-3.42,-3.55]); A+=hedef-t; yy=yt+.02-v; f=floor(X[...,0],X[...,2]); A-=(.7*np.exp(-np.maximum(yy-f,0)/.05))[...,None]; A-=(.5*np.exp(-np.maximum(yt-yy,0)/.03))[...,None]; kay('S%d'%i,A,m)
if __name__=='__main__':
    C,M,_,_,_,_=strip([(-14.07,-3.1),(-14.07,-1.1)],r,-3.95,0,.3,.35); WD=LG(C[int(.72*r):int(3.52*r),int(.21*r):int(1.79*r)])
    DN,mD=kapi_dn(); sutunlar()
    # ana kapi kanatlari
    im,bos,m=yukle('KAS'); H,W=bos.shape; ok=m&~bos; s=(np.arange(W)+.5)/r; Y=-(np.arange(H)+.5)/r; k=slice(int(.75*r),int(3.75*r)),slice(int(.97*r),int(1.19*r)); mer=im[k]; mc=cv2.GaussianBlur(mer,(0,0),sigmaX=.1*r,sigmaY=.5*r); md=mer-mc+m3(mer); A=np.zeros((H,W,3),np.float32); t=np.concatenate([md[::-1],md,md[::-1]],0); o=int(2.25*r); tt=np.concatenate([t[:, ::-1],t],1); rep=np.tile(tt,(1,W//tt.shape[1]+1,1))[o:o+H,:W]; rep=rep if rep.shape[0]==H else np.concatenate([rep,rep[::-1][:H-rep.shape[0]]],0); A[:]=rep-.25
    leaf=(s>.345)&(s<.955); real=ok&leaf[None]&(Y[:,None]<-.66); lm=np.median(im[ok[:]&(s>.4)&(s<.88)&(Y[:,None]<-1)],0); L_=np.zeros_like(A); L_[:]=lm; L_+=leke(H,W,.4); lw=int(.61*r); A[(Y<-.62)][:,leaf]=0
    Z=np.zeros((H,W),bool); Z[Y<-.62]=leaf; A=np.where(Z[...,None],L_,A); dst=np.clip(cv2.distanceTransform(ok.astype(np.uint8),cv2.DIST_L2,5)/(.03*r),0,1)[...,None]; gz=ok&((s>.345)[None]); gz&=~((s<.06)[None]); w=np.where(gz[...,None],dst,0); A=A*(1-w)+im*w; A=np.where((Z&~ok)[...,None],L_,A); A[(np.abs(Y+.635)<.02)]-=.8
    fl=np.array([-3.80]); A[Y<-3.80]-=.6; kay('KAS',A,m); q=np.load(D+'lev/KAN.npz'); kay('KAN',A[:,::-1],q['m'])
    # ic narteks kuzey duvari: gri siva
    im,bos,m=yukle('IN'); H,W=bos.shape; L=[l for l in seritler() if l.ad=='IN'][0]; Y=L.ytop-(np.arange(H)+.5)/r; ok=m&~bos; s=(np.arange(W)+.5)/r; ok&=(Y[:,None]>-2.50); ok[:, (s>.62)&(s<1.5)]=False; ok[(Y<-1.15)&(Y>-9)][:, :]; sv=ok&(im.mean(2)<-1.2); g=np.median(im[(ok)&(Y[:,None]<-1.7)&(s>4.6)&(s<5.2)],0); O=np.zeros_like(im); O[:]=g; O+=leke(H,W,.55); O-=(.45*np.clip((-1.6-Y)/2.2,0,1))[:,None,None]; dst=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(ok.astype(np.uint8),1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1]/(.12*r),0,1)[...,None]; A=O*(1-dst)+im*dst; A=A+(np.where(np.abs(Y+3.62)<.008,-.8,0))[:,None,None]; print('IN siva',np.round(g,2)); kay('IN',A,m)
    # Petrus alti
    S=np.load(D+'lev2/IE.npz')['im'].astype(np.float32); yt=[l for l in seritler() if l.ad=='IE'][0].ytop; im,bos,m=yukle('IE2'); H,W=bos.shape; L=[l for l in seritler() if l.ad=='IE2'][0]; o=int(round((yt-L.ytop)*r)); a=S[o:o+H,int(6.30*r):int(6.30*r)+W]; 
    if a.shape[1]<W: a=np.concatenate([a,a[:,::-1][:,:W-a.shape[1]]],1)
    if a.shape[0]<H: a=np.concatenate([a,np.repeat(a[-1:],H-a.shape[0],0)],0)
    kay('IE2',a,m)
    # guney kapisi soveleri + kemer ici: IS cercevesinin mermeri
    S=np.load(D+'lev2/IS.npz')['im'].astype(np.float32); fr=S[int((.62+1.4)*r):int((.62+3.2)*r),int(.86*r):int(1.02*r)]; fm=m3(fr); print('sove',np.round(fm,2))
    for i,ad in enumerate(('GKw','GKe','GKk')):
        m=np.load(D+'lev/'+ad+'.npz')['m']; H,W=m.shape; dz_=np.load(D+'lev/IE3.npz')['im'].astype(np.float32); dz_=duzle(dz_[int((.62-.24)*r):int((.62+.40)*r),int(2.32*r):int(3.24*r)].copy(),.3); A=kap(dz_-m3(dz_),H,W,rng)*1.15+mermer_dok(H,W,0 if ad!='GKk' else 1,1.6,.45,40+i)[...,None]*np.array([1,.97,.93])+fm-.40+leke(H,W,.35); 
        if ad!='GKk':
            for c_ in (1.02,1.98): A[int(c_*r):int(c_*r)+2]-=.8
            A[:,int(.13*r):int(.13*r)+2]-=.5; A[:,W-int(.13*r):W-int(.13*r)+2]-=.5; A-=(.4*np.exp(-(H-np.arange(H))/(.08*r)))[:,None,None]
        kay(ad,A,m)
    # kapali kapi kanatlari
    for ad,cift in (('ODk',False),('KDk',True)): m=np.load(D+'lev/'+ad+'.npz')['m']; H,W=m.shape; kay(ad,ahsap(H,W,cift),m)
    for ad in ('ODn','ODs','KDn','KDs'): m=np.load(D+'lev/'+ad+'.npz')['m']; H,W=m.shape; kay(ad,mermer_dok(H,W,0,.6,.7,60)[...,None]+fm-1.1+leke(H,W,.3),m)
    im,bos,m=yukle('PNg'); H,W=bos.shape; s=(np.arange(W)+.5)/r; A=np.zeros((H,W,3),np.float32); A[:]=np.array([-3.15,-3.10,-3.05]); A+=leke(H,W,.6)+mermer_dok(H,W,0,.8,.7,71)[...,None]; a,b=.603,1.263; x0,x1=int(a*r),int(b*r); A[:,x0:x1]=ahsap(H,x1-x0,False); A[:,x0-3:x0+3]-=1.2; A[:,x1-3:x1+3]-=1.2; kay('PNg',A,m)
    im,bos,m=yukle('BKa'); H,W=bos.shape; ok=m&~bos; A=itcek(im,ok); sx=(np.arange(W)+.5)/r; es=np.array([-2.6,-2.65,-2.75]); k_=np.clip((sx-1.18)/.08,0,1)[None,:,None]; A=A*(1-k_)+(np.array([-6.0,-6.4,-6.6])*(np.arange(H)<.30*r)[:,None,None]+es*(np.arange(H)>=.30*r)[:,None,None])*k_; A=np.minimum(A,-.9); ok=ok&(sx<1.2)[None]; A=np.where(ok[...,None],A,A+leke(H,W,.5)); kay('BKa',A,m)
    for ad in ('IEb','BSb','BNb'): im,bos,m=yukle(ad); H,W=bos.shape; ok=m&~bos; A=itcek(im,ok); A=np.where(ok[...,None],A,A+leke(H,W,.6)); kay(ad,A,m)
    # dis narteks guneydogu kosesi arka serit: guney duvarin tasi
    m=np.load(D+'lev/DSb.npz')['m']; H,W=m.shape; S=np.load(D+'lev2/DS.npz')['im'].astype(np.float32); yS=[l for l in seritler() if l.ad=='DS'][0].ytop; yB=[l for l in seritler() if l.ad=='DSb'][0].ytop; a=S[int((yS+.45)*r):,int(1.98*r):int(1.98*r)+min(W,int(1.55*r))]; o=int((yB+.45)*r); A=np.zeros((H,W,3),np.float32); hh=min(H-o,a.shape[0]); a=np.concatenate([a,a[:,::-1]],1)[:,:W]; A[o:o+hh]=a[:hh]; A[o+hh:]=a[hh-1:hh]; k=a[:o][::-1]; A[:o]=k[-o:] if k.shape[0]>=o else np.resize(k,(o,W,3)); kay('DSb',A,m)
    ims=[]
    for a,yt in (('DN',-.08),('KAN',0),('KAS',0),('S0',-1.15),('S1',-1.15),('S2',-1.03),('IN',-.45),('IE2',-2.15),('GKw',-1.1),('GKk',0),('ODk',-.9),('KDk',-.62),('ODn',-.9),('PNg',-1.5),('BKa',-3.35),('BSb',1),('BNb',1),('DSb',.5),('IEb',.65)): q=np.load(D+'lev2/'+a+'.npz'); ims.append(izgarali(a,110,yt,q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']))
    def sat(I): h=max(i.shape[0] for i in I); return np.hstack([cv2.copyMakeBorder(i,0,h-i.shape[0],0,4,cv2.BORDER_CONSTANT,value=(255,255,255)) for i in I])
    yigin([sat(ims[:9]),sat(ims[9:])],'k2.jpg')
