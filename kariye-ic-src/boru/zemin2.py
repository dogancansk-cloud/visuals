# zeminler: gercek altigen taslardan orulmus doseme, mermer serit ve esikler fotograftan; ic narteks mermeri kapidan gorunen duzene gore
from bak2 import *; from altigen import hexmesafe; from zem import orto; from tasduvar import taban,uzat; from boya import PAR; from dado import duzle,kap
r=200; rng=np.random.default_rng(12); g_=np.load(D+'altigen.npz'); PD,PP_=g_['p'],g_['q']; Bz=lambda a,s:cv2.GaussianBlur(a,(0,0),s)
def ornekler():
    T=[]; N=int(.25*r); 
    for n in ('IMG_5718','IMG_5717'):
        x0,x1,z0,z1=-12.9,-9.4,-5.9,-.4; o,ok,re=orto(n,x0,x1,z0,z1,r); l=np.log2(np.maximum(lin(o),.0015)); (a0,s0),_=PAR[n]; l=a0+s0*l; mf=ok.astype(np.float32); lo=Bz(np.where(ok[...,None],l,0).astype(np.float32),.30*r)/np.maximum(Bz(mf,.30*r),1e-3)[...,None]; d=l-lo
        X,Z=np.meshgrid(np.arange(x0,x1,.1),np.arange(z0,z1,.1)); i,j,u,v,e=hexmesafe(X,Z,PD); S=set(zip(i.ravel(),j.ravel()))
        for a,b in S:
            c,s=np.cos(PD[4]),np.sin(PD[4]); U=a*PD[2]; V=(b+(.5 if a%2 else 0))*PD[3]; cx=PD[0]+U*c-V*s; cz=PD[1]+U*s+V*c
            if cx>-9.80 or cx<-12.6 or cz<-5.3 or cz>-1.0 or (cx<-10.7 and cz>-3.45): continue   # serit, golge disi
            px=int((cx-x0)*r); pz=int((cz-z0)*r); k=slice(pz-N,pz+N),slice(px-N,px+N)
            if pz-N<0 or px-N<0 or pz+N>o.shape[0] or px+N>o.shape[1] or not ok[k].all() or np.median(re[k])<235: continue
            T.append(d[k])
    print('gercek tas ornegi',len(T)); return T,N
def doseme(x0,x1,z0,z1,p,T,N):
    W,H=int(np.ceil((x1-x0)*r)),int(np.ceil((z1-z0)*r)); zz,xx=np.mgrid[0:H,0:W]; X=(xx+.5)/r+x0; Z=(zz+.5)/r+z0; i,j,u,v,e=hexmesafe(X,Z,p); key=(i-i.min())*4096+(j-j.min()); uq,inv=np.unique(key,return_inverse=True); inv=inv.reshape(H,W); n=len(uq); sec=rng.integers(0,len(T),n); fl=rng.integers(0,4,n); T_=np.stack([np.stack([t,t[:,::-1],t[::-1],t[::-1,::-1]]) for t in T]); c,s=np.cos(p[4]-PD[4]),np.sin(p[4]-PD[4]); u2=u*PD[2]/p[2]; v2=v*PD[3]/p[3]; pu=np.clip((u2*r+N).astype(int),0,2*N-1); pv=np.clip((v2*r+N).astype(int),0,2*N-1); D_=T_[sec[inv],fl[inv],pv,pu].astype(np.float32); ton=rng.normal(0,.10,n)[inv][...,None]; ren=(rng.normal(0,.035,(n,3)))[inv]
    der=np.exp(-(e/.011)**2)[...,None]; D_=D_+(ton+ren)*(1-der); return D_.astype(np.float32),X,Z,e
def mermer_dok(H,W,yon=0,ol=1.0,sert=1.0,sd=0):
    q=np.random.default_rng(sd); n=lambda s,h,w:cv2.resize(cv2.GaussianBlur(q.normal(0,1,(h//4+8,w//4+8)).astype(np.float32),(0,0),s/4)*s/2,(w,h)); zz,xx=np.mgrid[0:H,0:W].astype(np.float32); t=(xx if yon==0 else zz)+n(90*ol,H,W)*26*ol+n(26*ol,H,W)*5*ol; L=int(t.max()-t.min())+10; b=q.normal(0,1,L).astype(np.float32); b=(cv2.GaussianBlur(b[None],(0,0),16*ol)[0]*5.5*.6+cv2.GaussianBlur(b[None],(0,0),5*ol)[0]*3.2*.5+cv2.GaussianBlur(b[None],(0,0),1.6)[0]*1.6*.22); d=np.interp(t.ravel()-t.min(),np.arange(L),b).reshape(H,W); return (d*.34*sert+n(3,H,W)*.05+n(40,H,W)*.10).astype(np.float32)
if __name__=='__main__':
    T,N=ornekler()
    for ad,x0,z0,p in (('Zdis',-14.15,-12.60,PD),('Zpar',-9.17,5.90,PP_)):
        im,bos,m=yukle(ad); H,W=bos.shape; ok=m&~bos; D_,X,Z,e=doseme(x0,x0+W/r,z0,z0+H/r,p,T,N); D_=D_[:H,:W];X=X[:H,:W];Z=Z[:H,:W]
        # aydinlik: fotografcinin golgesi ve parlama disinda, cok yumusak
        g=ok.copy()
        if ad=='Zdis': g&=~((X<-10.55)&(Z>-3.6)&(Z<-1.45)); g&=(X<-9.85)&(X>-13.35); g&=(np.abs(Z)<9.0)
        else: g&=(Z>7.6)&(Z<11.7)&(X>-1.5)&(X<5.5)
        lum=im.mean(2); md=np.median(im[g],0); print(ad,'ortalama log2',np.round(md,2)); g&=np.abs(lum-md.mean())<1.1; f=.1; a=cv2.resize(np.where(g[...,None],im-md,0).astype(np.float32),None,fx=f,fy=f,interpolation=cv2.INTER_AREA); b=cv2.resize(g.astype(np.float32),(a.shape[1],a.shape[0]),interpolation=cv2.INTER_AREA); G=np.zeros_like(a); w=np.full(b.shape,1e-3,np.float32)
        for s,pw in ((.8,1),(1.8,.1)): G+=pw*cv2.GaussianBlur(a,(0,0),s*r*f,borderType=cv2.BORDER_CONSTANT); w+=pw*cv2.GaussianBlur(b,(0,0),s*r*f,borderType=cv2.BORDER_CONSTANT)
        L=cv2.resize(G/w[...,None],(W,H),interpolation=cv2.INTER_CUBIC)*.75+md; 
        if ad=='Zpar': L=L+np.array([.12,.02,-.16])*.8+.25   # cam bariyer ve ekran mavisi: dis nartekse yaklastir
        A=D_*1.0+L
        # duvar diplerinde hafif temas golgesi sonradan eklenir
        if ad=='Zdis':
            dt=np.clip(cv2.distanceTransform(ok.astype(np.uint8),cv2.DIST_L2,5)/(.06*r),0,1)
            def koy(z,yum=.05):
                w=cv2.GaussianBlur(z.astype(np.float32),(0,0),yum*r*.4)*dt; return w[...,None]
            z=((X>-9.80)&(Z>-3.38)&(Z<1.62)&(X<-9.18)); real=im.copy(); w=koy(z,.02); A=A*(1-w)+real*w
            z=((X<-13.35)&(Z>-3.02)&(Z<-1.08)); w=koy(z,.02); dm=(L-md)*0; A=A*(1-w)+real*w; z2=z&(dt<1); A[z2]=A[z2]
            # esik levhasinin fotografta gorunmeyen kismi
            zz=z&(w[...,0]<.5); 
            if zz.any(): A[zz]=np.median(real[z&~zz],0)+mermer_dok(H,W,1,1,.8,3)[zz][:,None]
        A=np.clip(A,-9,1.2); np.savez(D+'lev2/'+ad+'.npz',im=A.astype(np.float16),m=m)
    # ic narteks: kapidan gorunen duzen (x olculeri IMG_5718/5717)
    for ad,x0,z0 in (('Zic',-8.55,-11.95),('Zesik',-9.17,-2.90),('Zgk',-7.15,5.90)):
        im,bos,m=yukle(ad); H,W=bos.shape; zz,xx=np.mgrid[0:H,0:W]; X=(xx+.5)/r+x0; Z=(zz+.5)/r+z0; gri=np.array([-2.30,-2.33,-2.42]); A=np.zeros((H,W,3),np.float32); A[:]=gri; ye=np.load(D+'lev2/_mermerS.npz')['S'] if False else None
        bant=[(-20,-7.69,'l',1.9),(-7.67,-7.42,'y',1.6),(-7.39,-7.13,'p',1.6),(-7.10,-5.90,'b',2.15),(-5.87,-5.61,'p',1.6),(-5.58,-5.33,'y',1.6),(-5.31,20,'l',1.9)]
        if ad!='Zic': bant=[(-20,20,'l',.95 if ad=='Zesik' else 1.2)]
        k=0
        for a,b,t,uz in bant:
            zc=z0-rng.uniform(0,uz*.4)
            while zc<z0+H/r:
                u=uz*rng.uniform(.86,1.14); s=(X>=max(a,x0))&(X<b)&(Z>=zc)&(Z<zc+u); k+=1
                if s.any():
                    ys,xs=np.nonzero(s); y0,y1,xa,xb=ys.min(),ys.max()+1,xs.min(),xs.max()+1; h,w=y1-y0,xb-xa
                    if t in 'lb': d=mermer_dok(h,w,int(rng.integers(0,2)) if t=='b' else 1,1.25,1.0,k)[...,None]*np.array([1,.97,.92])+(rng.normal(0,.10)+(-.22 if t=='b' else 0)); c=gri
                    elif t=='y': d=(mermer_dok(h,w,0,.35,1.3,k)*.9+cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),4)*1.3)[...,None]; c=np.array([-4.15,-3.80,-3.95])
                    else: d=(mermer_dok(h,w,1,.4,1.2,k)*.8+cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),5)*1.6)[...,None]*np.array([.8,1,1]); c=np.array([-2.55,-3.10,-3.35])
                    A[y0:y1,xa:xb]=c+d; q=1; A[y0:y0+q+1,xa:xb]-=.9; A[y0:y1,xa:xa+q+1]-=.9
                zc+=u
        L=0
        if ad=='Zesik':
            ok=m&~bos; dt=np.clip(cv2.distanceTransform(cv2.copyMakeBorder(ok.astype(np.uint8),1,1,1,1,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[1:-1,1:-1]/(.05*r),0,1)[...,None]; o2=ok&(im.mean(2)>-5); of=np.median(im[o2]-A[o2],0) if o2.any() else 0; A=(A+of)*(1-dt)+im*dt; print('esik gercek oran',ok.mean(),'fark',np.round(of,2))
        np.savez(D+'lev2/'+ad+'.npz',im=A.astype(np.float16),m=m)
    a=[np.load(D+'lev2/'+k+'.npz')['im'].astype(np.float32) for k in ('Zdis','Zic','Zpar','Zesik')]; S=lambda i,f:cv2.resize(resim(i),None,fx=f,fy=f,interpolation=cv2.INTER_AREA); v1=S(a[0],.3); v2=S(a[1],.3); v3=S(a[2],.3); v4=S(a[3],1.0); h=max(v1.shape[0],v2.shape[0]); p=lambda i:cv2.copyMakeBorder(i,0,h-i.shape[0],0,8,cv2.BORDER_CONSTANT,value=(255,255,255)); L=np.hstack([p(v1),p(v2),p(v4)]); cv2.imwrite(D+'shots/z1.jpg',L[...,::-1]); cv2.imwrite(D+'shots/z2.jpg',v3[...,::-1]); print(L.shape,v3.shape)
