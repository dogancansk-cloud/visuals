# temizlenmis tarama + tamamlayici yuzeyler. Her tamamlayici "levha": duz (veya egri) bir yuzey, kendi (u,v) duzlemi metre cinsinden
from k3 import *; import duvar, json
from zem import floor
GK=(-6.68,2.36); PK=(1.958,9.724)   # guney kubbe, parekklesion kubbesi eksenleri (x,z)
SUT=[(-12.83,6.45,.175,-1.17),(-9.80,6.48,.175,-1.17),(-2.77,8.65,.175,-1.05),(-2.80,10.25,.175,-1.05)]  # sutunlar: x,z,yaricap,govde ustu
def temiz():
    P,I,U=scan(); c=P[I].mean(1); n=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); n/=np.linalg.norm(n,axis=1)[:,None]+1e-12
    rm=np.zeros(len(I),bool); why=np.zeros(len(I),np.uint8)
    def R(m,k): why[m&(why==0)]=k; rm[m]=True
    fy=floor(c[:,0],c[:,2]).ravel()
    R(c[:,1]<fy+0.20,1)                                                        # zemin
    R((np.hypot(c[:,0]+12.33,c[:,2]+4.72)<.62)&(c[:,1]<-1.2),2)                # siluet
    R((np.hypot(c[:,0]-GK[0],c[:,2]-GK[1])<1.80)&(c[:,1]>2.99),3)              # guney kubbe kapagi
    R((np.hypot(c[:,0]-PK[0],c[:,2]-PK[1])<2.6)&(c[:,1]>3.22),4)               # parekklesion kubbesi
    for x,z,r,y in SUT: R((np.hypot(c[:,0]-x,c[:,2]-z)<r+.16)&(c[:,1]<y),5)    # yarim sutun govdeleri
    return ~rm,why,c,n
class Levha:
    # ad, tur, (u,v)->X fonksiyonu; w,h metre
    def __init__(s,ad,w,h,fX,maske=None,S=100): s.ad=ad; s.w=w; s.h=h; s.fX=fX; s.maske=maske
    def grid(s,r):
        W=max(1,int(np.ceil(s.w*r))); H=max(1,int(np.ceil(s.h*r))); v,u=np.mgrid[0:H,0:W]; u=(u+.5)/r; v=(v+.5)/r; X=s.fX(u,v); return u,v,X
def serit(ad,pl,ytop,ybot=None):
    from cephe import frames
    fr,Lt=frames(pl); s0=np.array([f[3] for f in fr]); ln=np.array([f[4] for f in fr])
    def fX(u,v):
        u=np.asarray(u,float); k=np.clip(np.searchsorted(s0,u,side='right')-1,0,len(fr)-1); a=np.array([f[0] for f in fr])[k]; d=np.array([f[1] for f in fr])[k]; t=(u-s0[k])[...,None]; q=a+d*t; return np.stack([q[...,0],ytop-np.asarray(v,float),q[...,1]],-1)
    y0=-3.95 if ybot is None else ybot; L=Levha(ad,Lt,ytop-y0,fX); L.ytop=ytop; L.fr=fr; L.pl=pl; L.tur='duvar'; return L
def duz(ad,p0,du,dv,w,h):
    p0=np.array(p0,float); du=np.array(du,float); dv=np.array(dv,float); L=Levha(ad,w,h,lambda u,v:p0+np.asarray(u,float)[...,None]*du+np.asarray(v,float)[...,None]*dv); L.tur='duz'; L.n=np.cross(du,dv); return L
def zemin(ad,x0,x1,z0,z1,dy=0.0):
    def fX(u,v): x=x0+np.asarray(u,float); z=z0+np.asarray(v,float); return np.stack([x,floor(x.ravel(),z.ravel()).reshape(x.shape)+dy,z],-1)
    L=Levha(ad,x1-x0,z1-z0,fX); L.tur='zemin'; L.kutu=(x0,x1,z0,z1); return L
def sutun(ad,x,z,r,ytop):
    c=2*np.pi*r
    def fX(u,v): a=np.asarray(u,float)/r; return np.stack([x+r*np.cos(a),ytop-np.asarray(v,float),z+r*np.sin(a)],-1)
    L=Levha(ad,c,ytop+3.92,fX); L.tur='sutun'; return L
def profil_kubbe(ad,cx,cz,pr):
    # pr: (r,y) dizisi, alttan tepeye; v=0 tepe. acilim: aci x yay uzunlugu -> doku icin tepeden bakan daire kullanilir
    pr=np.array(pr,float)[::-1]; sl=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(pr,axis=0),axis=1))]); R=sl[-1]
    def fX(u,v):
        a=np.asarray(u,float)-R; b=np.asarray(v,float)-R; t=np.hypot(a,b); th=np.arctan2(b,a); r=np.interp(t,sl,pr[:,0]); y=np.interp(t,sl,pr[:,1]); return np.stack([cx+r*np.cos(th),y,cz+r*np.sin(th)],-1)
    L=Levha(ad,2*R,2*R,fX); L.tur='kubbe'; L.R=R; L.sl=sl; L.pr=pr; L.c=(cx,cz); return L
def ell(r0,ys,ya,n=16,y0=None):
    a=np.linspace(0,np.pi/2,n); return ([(r0,y0)] if y0 is not None else [])+[(r0*np.cos(t),ys+(ya-ys)*np.sin(t)) for t in a]
def levhalar():
    L=[]
    top={'DE':.0,'DE2':.0,'DN':.0,'DN2':-.2,'DW':-.2,'DW2':-.1,'DS':.0,'IW':-.2,'IW2':-.2,'IS':-.4,'IE':-1.0,'IE2':-1.2,'IE3':-.7,'IN':-.8,'BN':.0,'BS':.1,'PNa':-2.4,'PNb':-2.4,'PN':-2.4,'PNc':-2.6,'PSa':-1.8}
    for k,p in duvar.L.items(): L.append(serit(k,p,top[k]))
    # ana kapi (dis-ic narteks) yan yuzleri, IC guney kapisi, kuzeydogu kemerli kapi, orta dogu kapisi
    L.append(duz('KAN',(-9.30,0.0,-2.865),(1,0,0),(0,-1,0),1.20,3.95)); L.append(duz('KAS',(-8.10,0.0,-1.235),(-1,0,0),(0,-1,0),1.20,3.95))
    L.append(duz('GKw',(-7.10,-1.10,7.02),(0,0,-1),(0,-1,0),1.16,2.85)); L.append(duz('GKe',(-6.08,-1.10,5.86),(0,0,1),(0,-1,0),1.16,2.85))
    def sof(u,v): a=np.pi-np.asarray(u,float)/.51; return np.stack([-6.59+.51*np.cos(a),-1.10+.51*np.sin(a),5.86+np.asarray(v,float)],-1)
    q=Levha('GKk',np.pi*.51,1.16,sof); q.tur='egri'; L.append(q)
    L.append(duz('KDk',(-4.55,-.62,-9.45),(0,0,-1),(0,-1,0),1.30,3.30)); L.append(duz('KDn',(-4.76,-.62,-10.72),(1,0,0),(0,-1,0),.22,3.3)); L.append(duz('KDs',(-4.55,-.62,-9.48),(-1,0,0),(0,-1,0),.22,3.3))
    L.append(duz('ODk',(-4.50,-.9,-4.42),(0,0,-1),(0,-1,0),1.02,3.05)); L.append(duz('ODn',(-4.78,-.9,-5.42),(1,0,0),(0,-1,0),.29,3.05)); L.append(duz('ODs',(-4.50,-.9,-4.42),(-1,0,0),(0,-1,0),.29,3.05))
    L.append(zemin('Zdis',-14.15,-9.17,-12.60,12.05)); L.append(zemin('Zesik',-9.17,-8.10,-2.90,-1.20,.008)); L.append(zemin('Zic',-8.55,-4.22,-11.95,5.92)); L.append(zemin('Zgk',-7.13,-6.05,5.88,7.05,.010)); L.append(zemin('Zpar',-9.17,13.85,5.90,12.78))
    for i,(x,z,r,y) in enumerate(SUT): L.append(sutun('S%d'%i,x,z,r,y+.02))
    L.append(profil_kubbe('KG',GK[0],GK[1],[(1.79,2.98),(1.83,3.06),(2.00,3.10),(2.02,3.9)]+ell(2.02,3.9,7.62,18)[1:]))
    L.append(profil_kubbe('KP',PK[0],PK[1],[(2.27,3.18),(2.26,4.2),(2.25,5.25)]+ell(2.25,5.25,7.12,18)[1:]))
    return L
def ucgenle(L,adim,ihtiyac=None):
    # levhayi izgara ucgenlerine cevir (hesap icin)
    W=max(1,int(np.ceil(L.w/adim))); H=max(1,int(np.ceil(L.h/adim))); u=np.linspace(0,L.w,W+1); v=np.linspace(0,L.h,H+1)
    if L.tur=='duvar':
        br=np.array([f[3] for f in L.fr]+[L.w]); u=np.unique(np.round(np.concatenate([u,br]),4)); d=np.diff(u); keep=np.ones(len(u),bool)
        for i in range(1,len(u)-1):
            if not np.isclose(u[i],br,atol=2e-3).any() and (np.abs(u[i]-br).min()<adim*.35): keep[i]=False
        u=u[keep]
    vv,uu=np.meshgrid(v,u,indexing='ij'); X=L.fX(uu,vv); nv,nu=uu.shape; a=(np.arange(nv-1)[:,None]*nu+np.arange(nu-1)[None]); q=np.stack([a,a+nu,a+1,a+1,a+nu,a+nu+1],-1).reshape(-1,3)
    return X.reshape(-1,3),q.astype(np.int32),np.stack([uu,vv],-1).reshape(-1,2)
