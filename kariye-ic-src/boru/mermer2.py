# ic narteks alt bolge: olculu yerlesim + gercek mermer ornekleri
import mermer as mm; from tasduvar import *; import tasduvar as td; from dado import duzle,kap
r=200; H0=.70; ads=mm.ads; K2U,K2A=-1.925,-2.165; K1A=-.765; ALT=-3.42
# orta bolge panolari (s0,s1,tur): z zikzak, p duz; aralari yesil serit. gorunen ust kenarlardan
ORTA={'IW':[(0,2.60,'z'),(2.92,3.96,'p'),(4.22,4.33,'p'),(4.44,5.92,'z'),(6.14,6.36,'z'),(6.70,7.68,'z')],'IWk':[(0,.6,'z')],'IW2k':[(0,.6,'z')],'IW2':[(0,1.00,'z'),(1.14,1.44,'p'),(1.50,1.80,'z'),(2.10,5.24,'z'),(5.46,5.62,'p'),(5.66,5.95,'p'),(6.03,6.84,'z')],'IS':[(.05,.80,'z'),(2.40,3.32,'z')],'IE':[(.04,1.10,'z'),(1.30,1.63,'p'),(5.97,6.42,'z')],'IE3':[(0,.95,'z'),(1.10,3.30,'z'),(3.56,3.86,'z')]}
if __name__=='__main__':
    td.SIL.clear(); td.SIL.update(mm.SIL); td.KORU.clear(); td.KAY.clear(); I,B,M,K,pos=birlesik(ads,mm.YT,r,top=H0,bot=-3.95); H,W=B.shape; Y=H0-(np.arange(H)+.5)/r; ok=M&~B; q=np.load(D+'lev2/_mermer1.npz'); A1=q['A'].astype(np.float32); R=lambda y:int(round((H0-y)*r)); X0=lambda a,s:pos[a][0]+int(s*r); rng=np.random.default_rng(8)
    P_=lambda a,s0,s1,y0,y1:I[R(y0):R(y1),X0(a,s0):X0(a,s1)].copy()
    zik=duzle(P_('IW',4.56,5.84,-.92,-1.74),.35); duzp=duzle(P_('IE3',2.32,3.24,.24,-.40),.3); benek=duzle(P_('IW',.68,1.50,.30,-.12),.14); yes=duzle(P_('IE',.10,1.08,-.59,-.70),.06); m3=lambda p:p.reshape(-1,3).mean(0); print('zikzak',np.round(m3(zik),2),'duz',np.round(m3(duzp),2),'benek',np.round(m3(benek),2),'yesil',np.round(m3(yes),2))
    zm=m3(zik); pm=zm+np.array([.05,.02,0]); duzp+=pm-m3(duzp); benek+=pm-m3(benek)+.05; yes+=(zm-np.array([1.75,1.55,1.5]))-m3(yes)   # ortak isik altinda goreli tonlar (gercek panodan)
    sk=np.load(D+'lev2/DE.npz')['im'].astype(np.float32); sk=sk[int((-.08+3.42)*r):int((-.08+3.80)*r),int(6.35*r):int(8.05*r)]; sk=sk-cv2.GaussianBlur(sk,(0,0),sigmaX=.3*r,sigmaY=.01); sk=sk+np.array([[zm]])+.1; sk+= (np.linspace(0,-.35,sk.shape[0])[:,None,None])
    S=np.zeros((H,W,3),np.float32); beyaz=zm+.55
    def cerceve(y0,y1,x0,x1):
        c=3
        for sl in ((slice(y0,y0+c),slice(x0,x1)),(slice(y1-c,y1),slice(x0,x1)),(slice(y0,y1),slice(x0,x0+c)),(slice(y0,y1),slice(x1-c,x1))): S[sl]=beyaz+rng.normal(0,.08,S[sl].shape[:2])[...,None]
        for sl in ((slice(max(y0-2,0),y0),slice(x0,x1)),(slice(y0,y1),slice(max(x0-2,0),x0)),(slice(y0,y1),slice(x1,x1+2)),(slice(y1,y1+2),slice(x0,x1))): S[sl]-=.7
    S[:]=kap(yes,H,W,rng)
    for a in ads:
        x,w,o,h=pos[a]
        for s0,s1,t in ORTA[a]:
            x0,x1=x+int(s0*r),x+min(w,int(s1*r)); y0,y1=R(K1A-.02),R(K2U+.02); real=ok[y0:y1,x0:x1]; gor=real.mean(1)>.8; vis=int(np.argmin(gor)) if not gor.all() else y1-y0; T=None
            if t=='z':
                if vis>=int(.40*r):   # kendi zikzagini dikey donemle uzat
                    p=I[y0:y0+vis,x0:x1]; g=(p-cv2.GaussianBlur(p,(0,0),.12*r)).mean(2); best=None
                    for k in range(int(.2*r),min(int(.42*r),vis-int(.12*r))):
                        a_=g[8:vis-k];b_=g[8+k:vis]; c=(a_*b_).mean()/np.sqrt((a_**2).mean()*(b_**2).mean()+1e-9)
                        if best is None or c>best[0]: best=(c,k)
                    c,k=best; print(a,(s0,s1),'gorunen %.2f m'%(vis/r),'donem %.2f m'%(k/r),'uyum %.2f'%c)
                    if c>.18:
                        src=duzle(p,.3)-m3(p)+zm; rows=np.arange(y1-y0); rr_=rows.copy(); lim=vis-10; z=rr_>=lim; rr_[z]=lim-k+(rr_[z]-lim)%k; T=src[np.clip(rr_,0,vis-1)]
                if T is None: T=kap(zik,y1-y0,x1-x0,rng)*0+np.tile(np.concatenate([zik,zik[:,::-1]],1),(2,(x1-x0)//(2*zik.shape[1])+1,1))[:y1-y0,:x1-x0]
            else: T=kap(duzp,y1-y0,x1-x0,rng)
            S[y0:y1,x0:x1]=T; cerceve(y0,y1,x0,x1)
            # alt levhalar: genis panolar ~1.05 m parcalara bolunur
            n=max(1,int(round((s1-s0)/1.05))); e=np.linspace(x0,x1,n+1).astype(int); y0,y1=R(K2A-.02),R(ALT+.02)
            for i in range(n): S[y0:y1,e[i]:e[i+1]]=kap(benek if (i+int(s0*3))%3==1 else duzp,y1-y0,e[i+1]-e[i],rng); (S.__setitem__((slice(y0,y1),slice(e[i],e[i]+2)),S[y0:y1,e[i]:e[i]+2]-.9) if i else None)
            cerceve(y0,y1,x0,x1)
    x=pos['IE'][0]; y0,y1=R(-2.27),R(ALT+.02); S[y0:y1,x+int(6.56*r):x+int(7.62*r)]=kap(duzp,y1-y0,int(7.62*r)-int(6.56*r),rng); cerceve(y0,y1,x+int(6.56*r),x+int(7.62*r)); S[y0:y1,x+int(7.66*r):x+pos['IE'][1]]=kap(yes,y1-y0,pos['IE'][1]-int(7.66*r),rng)
    # ikinci kusak: birinci kusagin gercek dokusu
    b1=A1[R(-.505):R(-.765)]; b1=b1-cv2.GaussianBlur(b1,(0,0),sigmaX=.4*r,sigmaY=.4*r)+cv2.GaussianBlur(b1,(0,0),sigmaX=.4*r,sigmaY=.4*r).mean((0,1)); b1=b1-m3(b1)+m3(yes)+.0; y0=R(K2U); S[y0:y0+b1.shape[0]]=b1; S[y0-3:y0]=beyaz; S[y0+b1.shape[0]:y0+b1.shape[0]+3]=beyaz
    # supurgelik
    f=R(ALT); hh=H-f; t=np.tile(np.concatenate([sk,sk[:,::-1]],1),(1,W//(2*sk.shape[1])+1,1))[:,:W]; t=np.concatenate([t,np.repeat(t[-1:],max(0,hh-t.shape[0]),0)],0)[:hh]; S[f:]=t
    # guney kapisi ve kuzeydogu kemeri cevresi: sove
    for a,sc,yc,ri,ro in (('IS',1.57,-1.10,.51,.735),('IE3',4.683,-1.28,.62,.83)):
        x,w,o,h=pos[a]; xs=(np.arange(w)+.5)/r; Xg,Yg=np.meshgrid(xs,Y); d=np.where(Yg>yc,np.hypot(Xg-sc,Yg-yc),np.abs(Xg-sc)); z=(d<ro)&(d>=ri-.03); T=kap(duzp,H,w,rng)+np.array([.10,-.02,-.12]); c=(np.abs(d-ro)<.012); S[:,x:x+w][z]=T[z]; S[:,x:x+w][c&(d>=ri)]=beyaz
        mir=2*sc-xs; j=np.clip((mir*r).astype(int),0,w-1); mz=z&(Yg>yc-.0)&ok[:,x:x+w][:,j]&~ok[:,x:x+w]; S[:,x:x+w][mz]=(I[:,x:x+w][:,j]-m3(I[:,x:x+w][z&ok[:,x:x+w]])+pm+.1)[mz]
    np.savez(D+'lev2/_mermerS.npz',S=S.astype(np.float16))
    # aydinlik
    band=ok&(Y[:,None]<K1A-.03)&(Y[:,None]>-2.4); band[:,X0('IE',1.66):X0('IE',5.92)]=False; band[:,X0('IE',6.55):X0('IE',7.75)]=False; df=np.clip(np.where(band[...,None],I-S,0),-2.2,2.2); up=ok&(Y[:,None]>=-.5)&(Y[:,None]<.4); upm=cv2.GaussianBlur(np.where(up[...,None],I,0),(0,0),.5*r) if False else None
    fz=.1; ds=cv2.resize(df.astype(np.float32),None,fx=fz,fy=fz,interpolation=cv2.INTER_AREA); bs=cv2.resize(band.astype(np.float32),(ds.shape[1],ds.shape[0]),interpolation=cv2.INTER_AREA); G=np.zeros_like(ds); wt=np.zeros_like(bs)
    for sg,pw in ((.3,1),(.8,.12),(2.0,.02),(6,.003),(20,.0005)): G+=pw*cv2.GaussianBlur(ds,(0,0),sg*r*fz,borderType=cv2.BORDER_CONSTANT); wt+=pw*cv2.GaussianBlur(bs,(0,0),sg*r*fz,borderType=cv2.BORDER_CONSTANT)
    G=cv2.resize(cv2.GaussianBlur(G/np.maximum(wt,1e-9)[...,None],(0,0),3),(W,H),interpolation=cv2.INTER_CUBIC); ty=np.clip((-1.0-Y)/2.8,0,1)[:,None,None]; T=S+G-.25*ty
    # Deesis duvarinin alti: ayni duvarin siva dokusu
    x0,x1=X0('IE',1.66),X0('IE',5.92); from yorgan import orgu,kopyala
    sub=slice(x0,x1); ii=I[:,sub]; oo=ok[:,sub].copy(); oo[:R(-1.24)]=False; mm_=M[:,sub]&(Y[:,None]<-1.24); lo,n=taban(ii,oo,r,.5); d=np.where(oo[...,None],ii-lo,0).astype(np.float32); L=uzat(lo,oo&(n>.2),r); kk=np.zeros_like(oo)
    for s0,s1,y0,y1 in ((2.22,2.55,-1.75,-2.35),(3.45,4.25,-1.35,-2.30),(1.72,1.95,-1.3,-1.9),(3.3,3.6,-1.5,-2.3)): kk[R(y0):R(y1),int((s0-1.66)*r):int((s1-1.66)*r)]=True
    lm=np.median(ii[kk&oo],0); sv=duzle(ii[R(-1.50):R(-2.20),int((3.80-1.66)*r):int((4.22-1.66)*r)],.10); sv=kap(sv,H,x1-x0,rng); nz=cv2.GaussianBlur(rng.normal(0,1,(H,x1-x0)).astype(np.float32),(0,0),35)*9; siva=(sv-m3(sv))*.38+cv2.GaussianBlur(rng.normal(0,1,(H,x1-x0)).astype(np.float32),(0,0),1.2)[...,None]*.16+cv2.GaussianBlur(rng.normal(0,1,(H,x1-x0)).astype(np.float32),(0,0),6)[...,None]*np.array([.75,.95,1.0])*.9+lm+nz[...,None]*.8-.35*np.clip((-2.2-Y)/1.6,0,1)[:,None,None]; T[:,sub]=siva; f=R(ALT); T[f:,sub]=(S[f:,sub]-zm-.1+lm+.15)
    dst=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(ok.astype(np.uint8),1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1]/(.06*r),0,1)
    alt=(Y[:,None]<K1A+.0)&np.ones((1,W),bool); w=np.where(alt,1-dst,0); 
    for a,s0,s1,y0 in (('IS',2.0,3.4,-.42),): z=np.zeros((H,W),bool); z[R(y0):,X0(a,s0):X0(a,s1)]=True; w=np.where(z&~alt,1-dst,w)
    x,wI,_,_=pos['IS']; j=np.arange(int(2.2*r),wI); jm=np.clip(int(3.14*r)-j,0,wI-1); r0,r1=R(-.24),R(K1A); okk=ok[r0:r1,x+j][...,None]; A1[r0:r1,x+j]=np.where(okk&(cv2.distanceTransform(ok.astype(np.uint8),cv2.DIST_L2,3)[r0:r1,x+j][...,None]>12),A1[r0:r1,x+j],A1[r0:r1,x+jm])
    A=np.where((Y[:,None]>=K1A)[...,None],A1,I); A=np.where(alt[...,None]&~ok[...,None],0,A); A=A*(1-w[...,None])+T*w[...,None]; os.makedirs(D+'lev2',exist_ok=True)
    for a in ads:
        x,wd,o,h=pos[a]; im,bos,m=yukle(a); hh=min(h,H-o); im[:hh]=A[o:o+hh,x:x+wd]; np.savez(D+'lev2/'+a+'.npz',im=im.astype(np.float16),m=m)
    np.savez(D+'lev2/_mermerT.npz',zm=zm,G=np.median(G[R(-1.2):R(-1.8),X0('IE',6.0):X0('IE',6.4)],(0,1)))
    ims=[izgarali(a,90,.62,*( (lambda q:(q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']))(np.load(D+'lev2/'+a+'.npz')) )) for a in ads]; yigin([np.hstack(ims[:2]),np.hstack(ims[2:5]),ims[5],ims[6]],'m2.jpg')
