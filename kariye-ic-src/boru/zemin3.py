# ic narteks zemini: gercek mermer ornekleriyle levhalar; parekklesion zemini bati ucunda dis nartekse baglanir
from zemin2 import *; from zem import orto; import mermer2 as m2
r=200; rng=np.random.default_rng(31); leke_=lambda H,W,k=1.0:(cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),1.3)*.14+cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),9)*1.0+cv2.GaussianBlur(rng.normal(0,1,(H,W)).astype(np.float32),(0,0),35)*2.2)[...,None]*k
def ornek():
    o,ok,_=orto('IMG_5718',-9.69,-9.43,-3.22,-1.10,r); a=LG(o); a=duzle(a,.22); o2,ok2,_=orto('IMG_5717',-9.69,-9.43,-3.22,-1.10,r); 
    q=np.load(D+'lev/IE3.npz'); yt=.62; im=q['im'].astype(np.float32); P=lambda im,s0,s1,y0,y1:im[int((yt-y0)*r):int((yt-y1)*r),int(s0*r):int(s1*r)].copy(); duz_=duzle(P(im,2.32,3.24,.24,-.40),.3); im=np.load(D+'lev/IW.npz')['im'].astype(np.float32); ben=duzle(P(im,.68,1.50,.30,-.12),.14); im=np.load(D+'lev/IE.npz')['im'].astype(np.float32); yes=duzle(P(im,.20,.98,-.61,-.685),.06); zk=np.load(D+'lev/IW.npz')['im'].astype(np.float32); zik=duzle(P(zk,4.56,5.84,-.92,-1.74),.35); return a,duz_,ben,yes,zik
LG=lambda c:np.log2(np.maximum(lin(c),.0015)).astype(np.float32); m3=lambda p:p.reshape(-1,3).mean(0)
if __name__=='__main__':
    a,dz,ben,yes,zik=ornek(); print([p.shape for p in (a,dz,ben,yes,zik)]); a=a-m3(a); dz=dz-m3(dz); ben=ben-m3(ben); yes=yes-m3(yes); zik=zik-m3(zik); aT=np.swapaxes(a,0,1)
    for ad,x0,z0 in (('Zic',-8.55,-11.95),('Zgk',-7.15,5.90)):
        m=np.load(D+'lev/'+ad+'.npz')['m']; H,W=m.shape; zz,xx=np.mgrid[0:H,0:W]; X=(xx+.5)/r+x0; Z=(zz+.5)/r+z0; gri=np.array([-2.42,-2.47,-2.58]); A=np.zeros((H,W,3),np.float32); A[:]=gri
        bant=[(-20,-7.69,'l',1.75),(-7.67,-7.42,'y',1.6),(-7.39,-7.13,'p',1.6),(-7.10,-5.90,'b',2.0),(-5.87,-5.61,'p',1.6),(-5.58,-5.33,'y',1.6),(-5.31,20,'l',1.75)] if ad=='Zic' else [(-20,20,'l',1.2)]
        for a_,b_,t,uz in bant:
            zc=z0-rng.uniform(0,uz*.4)
            while zc<z0+H/r:
                u=uz*rng.uniform(.82,1.18); s=(X>=max(a_,x0))&(X<b_)&(Z>=zc)&(Z<zc+u)
                if s.any():
                    ys,xs=np.nonzero(s); y0,y1,xa,xb=ys.min(),ys.max()+1,xs.min(),xs.max()+1; h,w=y1-y0,xb-xa; asin=(Z<zc+u)
                    if t=='l':
                        z=int(rng.choice(5,p=[.46,.26,.10,.10,.08])); d=(mermer_dok(h,w,1,1.5,.62,int(rng.integers(1e6)))[...,None]*np.array([1,.97,.93]) if z==0 else kap([None,dz,aT,a,ben][z],h,w,rng)*[0,.95,.62,.62,.85][z]); c=gri+rng.normal(0,.09)+rng.normal(0,.03,3)
                    elif t=='b':
                        z=int(rng.choice(3,p=[.55,.35,.10])); d=(mermer_dok(h,w,int(rng.integers(0,2)),1.7,.60,int(rng.integers(1e6)))[...,None]*np.array([1,.97,.93]) if z==0 else kap([None,dz,zik][z],h,w,rng)*.8); c=np.array([-2.72,-2.72,-2.86])+rng.normal(0,.08)
                    elif t=='y': d=kap(np.swapaxes(yes,0,1),h,w,rng)*1.05+leke_(h,w,.35); c=np.array([-4.25,-3.95,-4.08])
                    else: d=(mermer_dok(h,w,1,.30,1.0,int(rng.integers(1e6)))*.55+cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),6)*2.6+cv2.GaussianBlur(rng.normal(0,1,(h,w)).astype(np.float32),(0,0),1.6)*.55)[...,None]*np.array([.8,1,1.05]); c=np.array([-2.75,-3.22,-3.48])
                    A[y0:y1,xa:xb]=c+d; A[y0:y0+2,xa:xb]-=.55; A[y0:y1,xa:xa+2]-=.45
                zc+=u
        # asinma: yuruyus hattinda hafif acik ve mat
        A+=leke_(H,W,.35)+(.10*np.exp(-((X-(-6.5))/.9)**2))[...,None]; np.savez(D+'lev2/'+ad+'.npz',im=np.clip(A,-9,1.2).astype(np.float16),m=m)
    # esik: zemin2 sonucu + kenar uyumu ayni kalir
    q=np.load(D+'lev2/Zpar.npz'); P=q['im'].astype(np.float32); m=q['m']; Dz=np.load(D+'lev2/Zdis.npz')['im'].astype(np.float32); x0,z0=-9.17,5.90; H,W=m.shape; X=(np.arange(W)+.5)/r+x0
    g=Dz[int((8.0+12.6)*r):int((11.0+12.6)*r),int((-11.0+14.15)*r):int((-9.6+14.15)*r)]; hd=np.median(g.reshape(-1,3),0); md=np.median(P[int(1.8*r):int(5.5*r),int(1.5*r):int(5.0*r)].reshape(-1,3),0); mo=np.median(P[int(1.8*r):int(5.5*r)].reshape(-1,3),0); print('dis',np.round(hd,2),'par bati',np.round(md,2),'par',np.round(mo,2)); w=np.clip((-1.0-X)/7.0,0,1)**.8; hed=hd-np.array([.30,.37,.30]); P=P+((hd-md)*w[:,None]+(hed-mo)*(1-w)[:,None])[None]; np.savez(D+'lev2/Zpar.npz',im=np.clip(P,-9,1.2).astype(np.float16),m=m)
    c=np.load(D+'lev2/Zic.npz')['im'].astype(np.float32); cv2.imwrite(D+'shots/z3.jpg',np.hstack([cv2.resize(resim(c[1400:3200]),None,fx=.7,fy=.7,interpolation=cv2.INTER_AREA)])[...,::-1])
