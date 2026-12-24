# naos kapisi soveleri, kose yarik arkalari, Petrus alti, ic narteks kuzey duvari, esik
from kucuk2 import *
rng=np.random.default_rng(77)
def yeni(ad): im,bos,m=yukle(ad); return im,m&~bos,m
if __name__=='__main__':
    # sove dokusu: gercek cerceve yamasi
    imN,okN,_=yeni('NKn'); imS,okS,_=yeni('NKs')
    for ad,im,ok in (('NKn',imN,okN),('NKs',imS,okS)): print(ad,'gercek pay %.2f'%ok.mean(),np.round(np.median(im[ok],0),2))
    L=[l for l in seritler() if l.ad=='NKn'][0]; yt=L.ytop
    # yama: NKn dis yuzu (son parca), en genis gecerli dikdortgen
    pn=imN[int((yt+.98)*r):int((yt+1.30)*r),int(.80*r):int(.955*r)]; ps=imS[int((yt+.95)*r):int((yt+1.45)*r),int(.02*r):int(.19*r)]; kn=okN[int((yt+.98)*r):int((yt+1.30)*r),int(.80*r):int(.955*r)].mean(); ks=okS[int((yt+.95)*r):int((yt+1.45)*r),int(.02*r):int(.19*r)].mean(); print('yama gecerlilik',round(kn,2),round(ks,2)); p=duzle(ps.copy(),.05); mu=m3(p); 
    im1=np.load(D+'lev/IE.npz')['im'].astype(np.float32); ys_=duzle(im1[int((.62+.61)*r):int((.62+.685)*r),int(.20*r):int(.98*r)].copy(),.06); ys_=np.clip(ys_-m3(ys_),-1.1,.55); L0={l.ad:l for l in seritler()}
    for ad,im,ok,s0,s1,ters in (('NKs',imS,okS,.02,.185,False),('NKn',imN,okN,.80,.955,True)):
        m=np.load(D+'lev/'+ad+'.npz')['m']; H,W=m.shape; s=(np.arange(W)+.5)/r; u=np.where(ters,.965-s,s); Y=L0[ad].ytop-(np.arange(H)+.5)/r; k0,k1=int(s0*r),int(s1*r); a=im[:,k0:k1]; g=ok[:,k0:k1]&(Y[:,None]>-1.62); pr=(a*g[...,None]).sum(0)/np.maximum(g.sum(0),1)[:,None]; pr=np.minimum(pr,np.median(pr,0)+.55); up=np.where(ters,.965-(np.arange(k0,k1)+.5)/r,(np.arange(k0,k1)+.5)/r); o_=np.argsort(up); up,pr=up[o_],pr[o_]; uu=np.where(u>up[-1],2*up[-1]-u,u); uu=np.clip(uu,up[0],up[-1]); prof=np.stack([np.interp(uu,up,pr[:,c]) for c in range(3)],1); mu=np.median(pr,0); print(ad,'cerceve',np.round(mu,2))
        A=np.where((u<.292)[:,None],prof,mu-.35-.45*np.clip((u[:,None]-.3)/.6,0,1))[None]+kap(ys_,H,W,rng)*.75+leke(H,W,.4); A=A-(.25*np.clip((-1.2-Y)/2.4,0,1))[:,None,None]; A[:,np.abs(u-.292)<.004]-=.6
        ok2=ok&((u<.30)[None])&(im.mean(2)<mu.mean()+1.2); d=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(ok2.astype(np.uint8),1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1]/(.05*r),0,1)[...,None]; kay(ad,A*(1-d)+im*d,m)
    from son3 import ton
    tn=lambda x,y,z: ton(np.array([[x,y,z]],np.float32))[0]
    bir=lambda h,w: np.ones((h,w),bool); ol=lambda a: int(np.ceil(a*r)); ham=lambda C:(lambda g:(g.mean(2,keepdims=True)+.08+2.4)/1.07-2.4+(g-g.mean(2,keepdims=True))/1.09)(LG(C))
    # naos kapisi lento alti ve silmenin alt kenari (silme dokusu taramadan)
    H,W=ol(.68),ol(1.5); kay('NKt',mermer_dok(H,W,0,1.2,.5,61)[...,None]*.8+mu-.85+leke(H,W,.35)-(.35*np.linspace(0,1,H))[:,None,None],bir(H,W))
    C=cv2.imread(D+'lento_ornek.jpg')[...,::-1][236:306,600:1080].astype(np.float32); H,W=ol(.121),ol(1.5); a=cv2.resize(ham(C),(ol(.96),H),interpolation=cv2.INTER_AREA)[::-1]; a=np.concatenate([a,a[:,::-1]],1)[:,:W]; kay('NKu',a-tn(-4.65,-.78,-2.1)-(.5*np.exp(-np.arange(H)/(.02*r)))[:,None,None],bir(H,W))
    # kucuk kapi: mermer cerceve, ic yuzler, lento alti
    t0=tn(.3,-2.2,7.1); so,sa,le=np.array([-1.84,-1.68,-1.61])-t0,np.array([-1.72,-1.66,-1.57])-t0,np.array([-2.05,-2.02,-1.95])-t0
    for ad,w,h,col,k in (('KK1',.0927,2.05,so,71),('KK4',.1271,2.05,sa,72)):
        H,W=ol(h),ol(w); x=(np.arange(W)+.5)/W; x=x if ad=='KK1' else 1-x; pr=-.45*np.exp(-((x-.52)/.05)**2)+.12*np.exp(-((x-.62)/.05)**2)-.40*np.exp(-((x-.80)/.05)**2)-.35*np.clip((x-.9)/.1,0,1); A=mermer_dok(H,W,1,1.4,.35,k)[...,None]*.6+col+leke(H,W,.35)+pr[None,:,None]; A=A-(.55*np.exp(-(H-20-np.arange(H)).clip(0)/(.06*r)))[:,None,None]-(.15*np.clip(np.arange(H)/H,0,1))[:,None,None]; kay(ad,A,bir(H,W))
    for ad,w,h,k in (('KK2',.58,2.05,73),('KK3',.575,2.05,74)):
        H,W=ol(h),ol(w); d=(np.arange(W)+.5)/W; d=d if ad=='KK2' else 1-d; A=mermer_dok(H,W,0,1.0,.4,k)[...,None]*.6+np.array([-2.55,-2.52,-2.50])-t0+leke(H,W,.35)-(1.5*np.clip(d,0,1)**.8)[None,:,None]; kay(ad,A,bir(H,W))
    H,W=ol(.65),ol(.64); kay('PNt',mermer_dok(H,W,0,1.0,.4,62)[...,None]*.6+np.array([-2.9,-2.9,-2.9])-t0+leke(H,W,.3)-(1.6*np.clip(np.linspace(0,1,H)*1.2,0,1))[:,None,None],bir(H,W))
    H,W=ol(.056),ol(.855); y_=(np.arange(H)+.5)/H; pr=-.45*np.exp(-((y_-.45)/.12)**2)-.35*np.clip((y_-.8)/.2,0,1); kay('PNu',mermer_dok(H,W,0,1.4,.35,75)[...,None]*.6+le+leke(H,W,.3)+pr[:,None,None],bir(H,W))
    for ad in ('IEc','IEd'): im,ok,m=yeni(ad); H,W=m.shape; A=itcek(im,ok); kay(ad,np.where(ok[...,None],A,A+leke(H,W,.4)),m)
    # Petrus alti: panonun zemini + yesil kusak + alt levha
    im,ok,m=yeni('IE2'); H,W=m.shape; L=[l for l in seritler() if l.ad=='IE2'][0]; yt=L.ytop; Y=yt-(np.arange(H)+.5)/r; s=(np.arange(W)+.5)/r; S=np.load(D+'lev2/IE.npz')['im'].astype(np.float32); LI=[l for l in seritler() if l.ad=='IE'][0]; yi=LI.ytop; si=float(LI.s0[4]); print('IE pavlus parcasi s0',round(si,2)); o=int(round((yi-yt)*r)); A=np.zeros((H,W,3),np.float32); B=S[o:o+H]; B=np.concatenate([B,np.repeat(B[-1:],max(0,H-B.shape[0]),0)],0)
    # Pavlus panosu s: si+(.29+.69)..; Petrus panosu .27-1.09. ayni genislik: kaydirarak kopyala
    pav=6.66; kay_=pav-.28; j=np.clip(((s+kay_)*r).astype(int),0,B.shape[1]-1); A=B[:,j].copy(); zem=np.load(D+'lev/IE.npz')['im'].astype(np.float32)[int((.62+1.55)*r):int((.62+1.80)*r),int(6.71*r):int(6.86*r)]; zem=duzle(zem.copy(),.06); zem=np.clip(zem-m3(zem),-.6,.6)+m3(zem); pano=((s>.285)&(s<1.075)); z=(Y>-2.17); zz=z[:,None]&pano[None]; A=np.where(zz[...,None],m3(zem)+kap(zem-m3(zem),H,W,rng)*.8+leke(H,W,.3),A); kay('IE2',A,m)
    # parekklesion girisindeki ayaklarin gorunmeyen alt kismi: guney/kuzey pano ornegi ve bati bolumu tasi
    def dolu(ad):
        q=np.load(D+'lev2/'+ad+'.npz'); a=q['im'].astype(np.float32); mm=q['m']; H_=mm.shape[0]; son=H_-1-np.argmax(mm[::-1],0); ii=np.minimum(np.arange(H_)[:,None],np.maximum(son-3,0)[None]); return np.take_along_axis(a,ii[...,None],0)
    P1=dolu('PSa'); y1=-2.53; P2=dolu('PNa'); y2=L0['PNa'].ytop; BN=dolu('BN'); yb=L0['BN'].ytop; yP={'BSb':L0['PSa'].ytop,'BNb':L0['PNa'].ytop}
    for ad,(pa,pb),src,ys,s0,(ta,tb) in (('BSb',(.77,1.74),P1,y1,.76,(0,.77)),('BNb',(0,1.13),P2,y2,.86,(1.13,1.80))):
        q=np.load(D+'lev2/'+ad+'.npz'); im,ok,m=yeni(ad); H,W=m.shape; yt_=L0[ad].ytop; Y=yt_-(np.arange(H)+.5)/r; s=(np.arange(W)+.5)/r; A=itcek(im,ok); g=ok&(Y[:,None]>-2.92); T=A.copy()
        js=np.clip(((s-pa+s0)*r).astype(int),0,src.shape[1]-1); iy=np.clip(((yP[ad]-Y)*r).astype(int),0,src.shape[0]-1); pz=(s>=pa)&(s<pb); T[:,pz]=np.where((Y<ys-.02)[:,None,None],src[iy][:,js][:,pz],T[:,pz])
        jb=np.clip(((s-ta+1.2)*r).astype(int),0,BN.shape[1]-1); ib=np.clip(((yb-Y)*r).astype(int),0,BN.shape[0]-1); tz=(s>=ta)&(s<tb); T[:,tz]=np.where((Y<yb-.05)[:,None,None],BN[ib][:,jb][:,tz],T[:,tz])
        d=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(g.astype(np.uint8),1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1]/(.10*r),0,1)[...,None]; kay(ad,T*(1-d)+im*d,m)
    # ic narteks kuzey duvari: ust siva rengiyle surekli
    im,ok,m=yeni('IN'); H,W=m.shape; L=[l for l in seritler() if l.ad=='IN'][0]; Y=L.ytop-(np.arange(H)+.5)/r; s=(np.arange(W)+.5)/r; ok&=(Y[:,None]>-2.45); ok[:,(s>.62)&(s<1.5)]=False; ok&=(im.mean(2)>-4.6); lo=itcek(cv2.GaussianBlur(np.where(ok[...,None],im,0).astype(np.float32),(0,0),.06*r)/np.maximum(cv2.GaussianBlur(ok.astype(np.float32),(0,0),.06*r),1e-3)[...,None],ok); gm=np.median(im[ok&(Y[:,None]>-1.9)],0); hed=np.maximum(gm,np.array([-2.75,-2.88,-2.92])); print('siva',np.round(gm,2)); f=np.clip((-1.6-Y)/.9,0,1)[:,None,None]; O=cv2.GaussianBlur(lo,(0,0),.25*r)*(1-f)+(hed-.30*np.clip((-2.0-Y)/1.9,0,1)[:,None,None])*f; O=O+leke(H,W,.75)+mermer_dok(H,W,0,2.2,.22,9)[...,None]*.5; d=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(ok.astype(np.uint8),1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1]/(.09*r),0,1)[...,None]; A=O*(1-d)+im*d; kay('IN',A,m)
    # kuzeydogu kemer ici
    q=np.load(D+'lev2/IE3.npz')['im'].astype(np.float32); y3=[l for l in seritler() if l.ad=='IE3'][0]; fr=q[int((y3.ytop+1.6)*r):int((y3.ytop+3.0)*r),int((float(y3.s0[2])+.03)*r):int((float(y3.s0[2])+.11)*r)]; fm=m3(fr); print('KD cerceve',np.round(fm,2)); 
    for ad in ('KDt','KDn','KDs','ODn','ODs'):
        if ad in ('KDt','KDn','KDs'): H,W=(int(np.ceil(.24*r)),int(np.ceil(np.pi*.625*r))) if ad=='KDt' else (int(np.ceil(2.66*r)),int(np.ceil((.230 if ad=='KDn' else .240)*r))); m=np.ones((H,W),bool)
        else: m=np.load(D+'lev/'+ad+'.npz')['m']; H,W=m.shape
        kay(ad,mermer_dok(H,W,0 if ad!='KDt' else 1,1.0,.5,60)[...,None]+fm-.75+leke(H,W,.35),m)
    # esik: parlama lekesini kis
    q=np.load(D+'lev2/Zesik.npz'); A=q['im'].astype(np.float32); m=q['m']; md=np.median(A[m],0); l=A.mean(2); lb=cv2.GaussianBlur(l,(0,0),.05*r); asiri=np.maximum(lb-(md.mean()+.35),0); A-=asiri[...,None]*.92; az=np.maximum((md.mean()-.9)-lb,0); A+=az[...,None]*.8; A=np.minimum(A,md+.45); A=A.mean(2,keepdims=True)+(A-A.mean(2,keepdims=True))*.55; kay('Zesik',A,m)
    # dis narteks: bati kapisi onundeki levha ile ana kapi onundeki mermer basamagin yansimalarini yumusat
    q=np.load(D+'lev2/Zdis.npz'); A=q['im'].astype(np.float32); m=q['m']; x0,z0=-14.15,-12.6
    for (xa,xb,za,zb),dg,al,us in (((-14.15,-13.35,-3.02,-1.08),.55,.30,.25),((-9.80,-9.15,-3.38,1.62),.40,.45,.40)):
        k=slice(max(0,int((za-z0)*r)),int((zb-z0)*r)),slice(max(0,int((xa-x0)*r)),min(A.shape[1],int((xb-x0)*r))); P=A[k]; mk=m[k]; md=np.median(P[mk],0); l=P.mean(2); lb=cv2.GaussianBlur(l,(0,0),.05*r); y_=lb-md.mean(); hed=np.where(y_>0,us*np.tanh(y_/us),al*np.tanh(y_/al)); P=P+(hed-y_)[...,None]; P=P.mean(2,keepdims=True)+(P-P.mean(2,keepdims=True))*dg; P=np.clip(P,P.mean(2,keepdims=True)-1,md.mean()+.7); h_,w_=l.shape; ke=np.minimum.reduce([np.arange(h_)[:,None]*np.ones((1,w_)),(h_-1-np.arange(h_))[:,None]*np.ones((1,w_)),(w_-1-np.arange(w_))[None]*np.ones((h_,1)) if xa<-14 else np.arange(w_)[None]*np.ones((h_,1))]); P=P-(.55*(ke<1.5))[...,None]; A[k]=P; print('levha',np.round(md,2))
    kay('Zdis',A,m); cv2.imwrite(D+'shots/z4.jpg',np.vstack([cv2.resize(resim(A[int((-3.6+12.6)*r):int((-.6+12.6)*r),:int(1.3*r)]),None,fx=1.5,fy=1.5),cv2.resize(resim(A[int((-3.6+12.6)*r):int((-.6+12.6)*r),-int(1.3*r):]),None,fx=1.5,fy=1.5)])[...,::-1])
    ims=[]
    for a,yt in (('NKs',-.75),('NKn',-.75),('IE2',-1.92),('IN',-.45),('KDt',0),('IEc',.65),('IEd',.65),('Zesik',0),('BSb',1),('BNb',1),('NKu',0),('KK1',0),('KK2',0),('KK3',0),('KK4',0),('PNt',0),('PNu',0)): q=np.load(D+'lev2/'+a+'.npz'); ims.append(izgarali(a,150,yt,q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']))
    h=max(i.shape[0] for i in ims); cv2.imwrite(D+'shots/ek1.jpg',np.hstack([cv2.copyMakeBorder(i,0,h-i.shape[0],0,6,cv2.BORDER_CONSTANT,value=(255,255,255)) for i in ims])[...,::-1])
