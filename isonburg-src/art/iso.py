"""ISONBURG görsel takımı: izometrik piksel çizici.
Her bina basit katılardan (kutu, çatı, silindir, koni, küre) kurulur; ışık, gölge ve doku piksel piksel hesaplanır.
Birimler: x,y kare (tile) cinsinden, z dünya pikseli. Ekran: sx=(x-y)*16, sy=(x+y)*8-z. D = 1 dünya pikselinde kaç görsel pikseli.
"""
import numpy as np
from PIL import Image
D=2
ZU=19.6                      # 1 kare yüksekliğin piksel karşılığı
LX,LY,LZ=0.10,0.56,0.82      # ışık sol alttan ve yukarıdan
NEG=-1e9

def hsh(i,j,s=0):
    i=np.asarray(np.floor(i),dtype=np.int64); j=np.asarray(np.floor(j),dtype=np.int64)
    n=(i*374761393 ^ j*668265263 ^ (s*1442695041))&0xffffffff
    n=((n^(n>>13))*1274126177)&0xffffffff
    n=n^(n>>16)
    return (n&0xffffffff)/4294967296.0
def vnoise(x,y,s=0):
    x0=np.floor(x); y0=np.floor(y); fx=x-x0; fy=y-y0
    fx=fx*fx*(3-2*fx); fy=fy*fy*(3-2*fy)
    a=hsh(x0,y0,s); b=hsh(x0+1,y0,s); c=hsh(x0,y0+1,s); d=hsh(x0+1,y0+1,s)
    return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy

def hexs(l): return np.array([[int(h[i:i+2],16) for i in (1,3,5)] for h in l],dtype=float)
RAMP={k:hexs(v) for k,v in dict(
 thatch=['#4f3416','#76501f','#a0742b','#c6993c','#e2bb55','#f4d980'],
 thatch2=['#4a3a20','#6e5830','#968044','#b9a35c','#d6c37c','#ebdda4'],
 plaster=['#7d6a50','#a38d6b','#c7b288','#e2cfa5','#f2e6c4','#fdf7e3'],
 timber=['#23150d','#382216','#4f3320','#694730','#855e40','#a27a56'],
 wood=['#3a2415','#573820','#754e2d','#93683d','#b18552','#cca271'],
 oldwood=['#3b3029','#574a3e','#756656','#92836f','#ac9d87','#c6b9a4'],
 stone=['#363b4a','#4f5564','#6c7382','#8b929f','#abb1ba','#ced3d8'],
 mossy=['#33402f','#4a5a40','#65765a','#838f78','#a3ab95','#c3c8b4'],
 sandstone=['#6a5c48','#8b7b61','#ab9a7c','#c8b898','#dfd2b4','#f1e8d0'],
 slate=['#1e2f42','#2d455c','#406077','#567a92','#7196ab','#94b4c4'],
 red=['#451a1a','#6b2822','#93392b','#b8523a','#d47250','#e99a74'],
 darkroof=['#2a1c16','#40291f','#593a2b','#734e3a','#8e664d','#a98266'],
 green=['#15351d','#1f4c29','#2c6733','#3f843d','#5ca249','#86c25c'],
 pine=['#0d2822','#153b2d','#1f5337','#2d6c43','#44874e','#66a660'],
 autumn=['#5a2a14','#83431a','#ad6322','#d08a30','#e8b04a','#f6d377'],
 redleaf=['#4a1712','#6e2318','#963420','#bb4a2a','#d86a3a','#eb9456'],
 goldleaf=['#6a4a12','#8f6a18','#b58c22','#d4ad34','#e9cb55','#f7e387'],
 frostpine=['#1c3631','#27493f','#35604f','#4f7f69','#b5ccd0','#f8fbfd'],
 snowrock=['#4d535c','#626973','#79808a','#939aa4','#c7ced6','#f6f9fb'],
 rust=['#4b3a33','#614a3f','#7a5c4c','#94715c','#ae8a70','#c7a488'],
 darkpine=['#14271f','#1c3528','#254533','#30573f','#3e6a4c','#507f5c'],
 birch=['#2d4a1f','#41672a','#5b8736','#7ea747','#a5c661','#cbe08a'],
 bark=['#22160f','#38251a','#503727','#6b4c37','#87654c','#a48266'],
 white=['#77777c','#9a9a9e','#bdbdbf','#dadad8','#eeeeea','#ffffff'],
 bone=['#6f6654','#93896f','#b5ab8e','#d3caae','#e9e2ca','#f8f4e4'],
 wheat=['#7a5418','#a17322','#c8962f','#e4b845','#f5d568','#ffec9c'],
 sprout=['#2f5a22','#437a2c','#5e9a38','#7fb84a','#a3d066','#c6e48c'],
 soil=['#33211a','#4a3124','#624331','#7b573f','#946d51','#ad8767'],
 dry=['#5a4526','#7b6236','#9b8049','#b89c60','#cfb67c','#e2cf9c'],
 cloth_r=['#5e1a1c','#8a2727','#b33a33','#d1564a','#e67c6c','#f4a898'],
 cloth_b=['#17305a','#23477f','#3463a4','#4e82c2','#76a5da','#a8c9ec'],
 cloth_t=['#0f3d3a','#175752','#22746c','#35938a','#58b3a8','#8bd3c8'],
 cloth_y=['#7a5412','#a6781c','#cf9f2c','#e8c04a','#f6da78','#fdeeae'],
 cloth_w=['#8a8474','#aaa492','#c8c3b2','#e0dccd','#f1eee3','#fcfaf4'],
 cloth_p=['#331a4a','#4b286a','#673b8a','#8656a8','#a97cc6','#cdaae0'],
 water=['#143a5e','#1d5280','#2b6fa3','#4390c0','#6fb3d6','#a8d6ea'],
 dark=['#0c0b10','#14131a','#1d1b24','#282530','#35313e','#46414f'],
 iron=['#23262e','#383d47','#525963','#717983','#959da6','#bfc6cc'],
 gold=['#6b4310','#95641a','#c08a28','#e0ae3e','#f3cf66','#ffeda0'],
 moss=['#1f3d1c','#2f5626','#447232','#5f9040','#80ad54','#a8c974'],
 cap=['#6a1414','#951d1d','#bf2e2a','#dc4a3e','#f0766a','#ffb0a4'],
 blueglow=['#1f5a7a','#2f82a4','#4bacc8','#7dd0e2','#b2ecf4','#e6fdff'],
 greenglow=['#1d6a44','#2b9460','#48be80','#7ee0a6','#b6f6cc','#eafff2'],
 glass=['#1d2a3a','#27384c','#33495f','#425b73','#547089','#6c899f'],
 fire=['#7a1f0c','#b53a12','#e2661c','#f79a30','#ffc95a','#fff0a8'],
).items()}

# ---------- dokular: (u,v dünya pikseli) -> basamak farkı ----------
def m_flat(u,v,s): return np.zeros_like(u)
def m_soft(u,v,s): return (vnoise(u*.5,v*.5,s)-.5)*1.1+(hsh(u*D,v*D,s)-.5)*.35
def m_plaster(u,v,s): return (vnoise(u*.35,v*.35,s)-.5)*1.0-(hsh(u*D,v*D,s+3)>.95)*1.0
def brick(bw=5.0,bh=3.0,mort=1.35,var=1.7):
    def f(u,v,s):
        row=np.floor(v/bh); uu=u+(row%2)*bw*.5+hsh(row,0,s)*1.0; col=np.floor(uu/bw)
        m=((v%bh)<.5)|((uu%bw)<.5)
        return np.where(m,-mort,(hsh(col,row,s)-.5)*var+(((v%bh)>=bh-.5)*.5)+(hsh(u*D,v*D,s)-.5)*.3)
    return f
def rubble(u,v,s):
    r=np.floor(v/3.5); bw=4.5+hsh(r,5,s)*2; uu=u+hsh(r,1,s)*6; c=np.floor(uu/bw)
    jit=(vnoise(u*.6,v*.6,s)-.5)*1.4
    m=(((v+jit)%3.5)<.5)|(((uu+jit)%bw)<.5)
    return np.where(m,-1.2,(hsh(c,r,s)-.5)*2.0+(vnoise(u,v,s+2)-.5)*.6)
def planksV(w=2.5):
    def f(u,v,s):
        c=np.floor(u/w); return np.where((u%w)<.5,-1.3,(hsh(c,0,s)-.5)*1.3+(hsh(u*D,np.floor(v/2.5),s+1)-.5)*.6)
    return f
def planksH(w=2.5):
    def f(u,v,s):
        c=np.floor(v/w); return np.where((v%w)<.5,-1.2,(hsh(c,0,s)-.5)*1.0+(hsh(np.floor(u/3),v*D,s+1)-.5)*.7)
    return f
def logs(u,v,s):
    t=(v%3.0)/3.0; r=np.floor(v/3.0)
    return np.where(t<.17,-1.8,np.sin(t*np.pi)*1.3-.6+(hsh(np.floor(u/4),r,s)-.5)*.7)
def thatchm(u,v,s):
    j=vnoise(u*.9,0*u,s)*2.6; t=((v+j)%5.0)/5.0
    st=hsh(u*1.6,np.floor((v+j)/5.0)*3+np.floor(t*2),s)
    return (st-.5)*1.5+(t-.55)*1.5-(t<.10)*1.0+.25
def shingle(w=3.0,h=2.6,var=1.5):
    def f(u,v,s):
        r=np.floor(v/h); uu=u+(r%2)*w*.5; c=np.floor(uu/w)
        return np.where((v%h)>=h-.55,-1.4,(hsh(c,r,s)-.5)*var)-((uu%w)<.5)*.7
    return f
def leafy(u,v,s): return (vnoise(u*.42,v*.42,s)-.5)*2.6+(hsh(u*D,v*D,s)-.5)*1.1
def rocky(u,v,s): return (vnoise(u*.3,v*.3,s)-.5)*2.0+(vnoise(u*.9,v*.9,s+1)-.5)*1.0
def strawm(u,v,s): return (hsh(u*D,np.floor(v/3),s)-.5)*2.0
def stripes(w=3.0):
    def f(u,v,s): return (hsh(u*D,v*D,s)-.5)*.3
    return f
class Mat:
    def __init__(s,ramp,f=m_flat,bias=0.,alt=None,altw=3.0,em=None,cast=True):
        s.r=RAMP[ramp]; s.f=f; s.bias=bias; s.alt=RAMP[alt] if alt else None; s.altw=altw
        s.em=np.array([int(em[i:i+2],16) for i in (1,3,5)],float) if em else None
def M(*a,**k): return Mat(*a,**k)

# ---------- katılar ----------
class Prim:
    cast=True
    def blank(s,A): 
        z=np.full(A.shape,NEG); o=np.zeros(A.shape); return [z,o.copy(),o.copy(),o.copy(),o.copy(),o.copy(),np.zeros(A.shape,int)]
    def put(s,R,m,z,n,u,v,mi):
        m=m&(z>R[0])
        R[0][m]=np.broadcast_to(z,m.shape)[m]
        for k in range(3): R[1+k][m]=np.broadcast_to(n[k],m.shape)[m]
        R[4][m]=np.broadcast_to(u,m.shape)[m]; R[5][m]=np.broadcast_to(v,m.shape)[m]; R[6][m]=mi
class Box(Prim):
    def __init__(s,x0,y0,x1,y1,z0,z1,mat,top=None,right=None):
        s.p=(x0,y0,x1,y1,z0,z1); s.mats=[mat,top or mat,right or mat]
    def hit(s,A,S):
        x0,y0,x1,y1,z0,z1=s.p; R=s.blank(A)
        q=(S+z1)/8; x=(q+A)/2; y=(q-A)/2
        s.put(R,(x>=x0)&(x<=x1)&(y>=y0)&(y<=y1),np.full(A.shape,float(z1)),(0,0,1),x*16,y*16,1)
        x=y1+A; z=8*(x+y1)-S; s.put(R,(x>=x0)&(x<=x1)&(z>=z0)&(z<=z1),z,(0,1,0),x*16,z,0)
        y=x1-A; z=8*(x1+y)-S; s.put(R,(y>=y0)&(y<=y1)&(z>=z0)&(z<=z1),z,(1,0,0),y*16+100,z,2)
        return R
    def inside(s,x,y,z):
        x0,y0,x1,y1,z0,z1=s.p; return (x>x0)&(x<x1)&(y>y0)&(y<y1)&(z>z0)&(z<z1)
class Gable(Prim):
    """beşik çatı; axis: mahya yönü"""
    def __init__(s,x0,y0,x1,y1,z0,h,axis,mat,end,thick=2.6):
        s.p=(x0,y0,x1,y1,z0,h); s.ax=axis; s.th=thick; s.mats=[mat,end,mat]
    def hit(s,A,S):
        x0,y0,x1,y1,z0,h=s.p; R=s.blank(A); X0=(S/8+A)/2; Y0=(S/8-A)/2
        if s.ax=='x':
            yc=(y0+y1)/2; hw=(y1-y0)/2; k=h/hw
            z=(z0+h-k*(Y0-yc))/(1+k/16); y=Y0+z/16; x=y+A
            s.put(R,(y>=yc)&(y<=y1)&(x>=x0)&(x<=x1),z,(0,k/ZU,1),x*16,(y-yc)/hw*np.hypot(h,hw*20),0)
            if k<16:
                z=(z0+h+k*(Y0-yc))/(1-k/16); y=Y0+z/16; x=y+A
                s.put(R,(y<yc)&(y>=y0)&(x>=x0)&(x<=x1),z,(0,-k/ZU,1),x*16,(yc-y)/hw*np.hypot(h,hw*20),0)
            y=x1-A; z=8*(x1+y)-S; zm=z0+h-k*np.abs(y-yc); m=(y>=y0)&(y<=y1)&(z>=z0-.01)&(z<=zm)
            s.put(R,m&(zm-z>s.th),z,(1,0,0),y*16+100,z,1); s.put(R,m&(zm-z<=s.th),z,(1,0,0),y*16,(zm-z),2)
        else:
            xc=(x0+x1)/2; hw=(x1-x0)/2; k=h/hw
            z=(z0+h-k*(X0-xc))/(1+k/16); x=X0+z/16; y=x-A
            s.put(R,(x>=xc)&(x<=x1)&(y>=y0)&(y<=y1),z,(k/ZU,0,1),y*16,(x-xc)/hw*np.hypot(h,hw*20),0)
            if k<16:
                z=(z0+h+k*(X0-xc))/(1-k/16); x=X0+z/16; y=x-A
                s.put(R,(x<xc)&(x>=x0)&(y>=y0)&(y<=y1),z,(-k/ZU,0,1),y*16,(xc-x)/hw*np.hypot(h,hw*20),0)
            x=y1+A; z=8*(x+y1)-S; zm=z0+h-k*np.abs(x-xc); m=(x>=x0)&(x<=x1)&(z>=z0-.01)&(z<=zm)
            s.put(R,m&(zm-z>s.th),z,(0,1,0),x*16,z,1); s.put(R,m&(zm-z<=s.th),z,(0,1,0),x*16,(zm-z),2)
        return R
    def inside(s,x,y,z):
        x0,y0,x1,y1,z0,h=s.p
        d=np.abs(y-(y0+y1)/2)/((y1-y0)/2) if s.ax=='x' else np.abs(x-(x0+x1)/2)/((x1-x0)/2)
        return (x>x0)&(x<x1)&(y>y0)&(y<y1)&(z>z0)&(z<z0+h*(1-d))
class Pyramid(Prim):
    def __init__(s,x0,y0,x1,y1,z0,h,mat): s.p=(x0,y0,x1,y1,z0,h); s.mats=[mat]
    def hit(s,A,S):
        x0,y0,x1,y1,z0,h=s.p; R=s.blank(A); X0=(S/8+A)/2; Y0=(S/8-A)/2
        xc=(x0+x1)/2; yc=(y0+y1)/2; hx=(x1-x0)/2; hy=(y1-y0)/2
        for ax,sg in (('y',1),('x',1),('y',-1),('x',-1)):
            hw=hy if ax=='y' else hx; k=h/hw*sg; c=yc if ax=='y' else xc; Q=Y0 if ax=='y' else X0
            if 1+k/16<=0.02: continue
            z=(z0+h-k*(Q-c))/(1+k/16); x=X0+z/16; y=Y0+z/16
            dx=(x-xc)/hx; dy=(y-yc)/hy
            if ax=='y': m=(dy*sg>=np.abs(dx))&(dy*sg<=1); n=(0,k/ZU,1); u=x*16; d=dy*sg
            else: m=(dx*sg>=np.abs(dy))&(dx*sg<=1); n=(k/ZU,0,1); u=y*16+50; d=dx*sg
            s.put(R,m,z,n,u,d*np.hypot(h,hw*20),0)
        return R
    def inside(s,x,y,z):
        x0,y0,x1,y1,z0,h=s.p
        d=np.maximum(np.abs(x-(x0+x1)/2)/((x1-x0)/2),np.abs(y-(y0+y1)/2)/((y1-y0)/2)); return (d<1)&(z>z0)&(z<z0+h*(1-d))
class Cyl(Prim):
    def __init__(s,xc,yc,r,z0,z1,mat,top=None): s.p=(xc,yc,r,z0,z1); s.mats=[mat,top or mat]
    def hit(s,A,S):
        xc,yc,r,z0,z1=s.p; R=s.blank(A)
        q=(S+z1)/8; x=(q+A)/2; y=(q-A)/2
        s.put(R,(x-xc)**2+(y-yc)**2<=r*r,np.full(A.shape,float(z1)),(0,0,1),x*16,y*16,1)
        d=(A-(xc-yc))/2; t=r*r/2-d*d; u=np.sqrt(np.maximum(t,0)); z=8*(xc+yc+2*u)-S
        ang=np.arctan2(u-d,u+d); r=max(r,1e-6)
        s.put(R,(t>=0)&(z>=z0)&(z<=z1),z,((u+d)/r,(u-d)/r,0),ang*r*16,z,0)
        return R
    def inside(s,x,y,z):
        xc,yc,r,z0,z1=s.p; return ((x-xc)**2+(y-yc)**2<r*r)&(z>z0)&(z<z1)
class Cone(Prim):
    """koni; rag: kenar düzensizliği (yapraklar için)"""
    def __init__(s,xc,yc,r,z0,h,mat,rag=0.,seed=0,r1=0.): s.p=(xc,yc,r,z0,h); s.mats=[mat]; s.rag=rag; s.seed=seed; s.r1=r1
    def rad(s,z,ang=None):
        xc,yc,r,z0,h=s.p; q=s.r1+(r-s.r1)*(1-(z-z0)/h)
        if s.rag and ang is not None: q=q*(1+s.rag*(vnoise(ang*3.2+7,z*.35,s.seed)-.5)*2)
        return q
    def hit(s,A,S):
        xc,yc,r,z0,h=s.p; R=s.blank(A); X0=(S/8+A)/2; Y0=(S/8-A)/2; done=np.zeros(A.shape,bool)
        z=z0+h
        while z>=z0:
            x=X0+z/16; y=Y0+z/16; dx=x-xc; dy=y-yc; rho=np.hypot(dx,dy); ang=np.arctan2(dy,dx)
            m=(~done)&(rho<=s.rad(z,ang))
            if m.any():
                rr=np.maximum(rho,1e-6); s.put(R,m,np.full(A.shape,z),(dx/rr*(h/ZU),dy/rr*(h/ZU),r),ang*r*16+40,(h-(z-z0))*1.15,0); done|=m
            z-=.5
        return R
    def inside(s,x,y,z):
        xc,yc,r,z0,h=s.p; return (z>z0)&(z<z0+h)&(np.hypot(x-xc,y-yc)<s.rad(z))
class Ball(Prim):
    """küre/elipsoit; r tek sayı ya da (rx,ry); half: yalnız üst yarı"""
    def __init__(s,xc,yc,zc,r,rz,mat,half=False):
        rx,ry=r if isinstance(r,tuple) else (r,r); s.p=(xc,yc,zc,rx,ry,rz); s.half=half; s.mats=[mat]
    def hit(s,A,S):
        xc,yc,zc,rx,ry,rz=s.p; R=s.blank(A); X=(S/8+A)/2-xc; Y=(S/8-A)/2-yc
        a=1/(256*rx*rx)+1/(256*ry*ry)+1/(rz*rz); b=2*X/(16*rx*rx)+2*Y/(16*ry*ry)-2*zc/(rz*rz); c=X*X/(rx*rx)+Y*Y/(ry*ry)+zc*zc/(rz*rz)-1
        d=b*b-4*a*c; z=(-b+np.sqrt(np.maximum(d,0)))/(2*a); x=X+z/16; y=Y+z/16
        m=(d>=0)
        if s.half: m&=z>=zc
        s.put(R,m,z,(x/(rx*rx),y/(ry*ry),(z-zc)/(rz*rz)*ZU),A*16+60,S+60,0)
        return R
    def inside(s,x,y,z):
        xc,yc,zc,rx,ry,rz=s.p; q=((x-xc)/rx)**2+((y-yc)/ry)**2+((z-zc)/rz)**2<1
        return q&(z>=zc) if s.half else q

BAY=np.array([[0,2],[3,1]])/4.0-.375
def render(prims,L,Rr,T,B,seed=1,amb=.40,dif=.66,outline=(28,18,16,225),shadow=True,selfshadow=True,edge=True,zmin=-.05):
    """görsel, gölge, ışıklı hâl ve sol üst köşe ofseti döndürür"""
    W=int((Rr-L)*D); H=int((B-T)*D)
    sx=(np.arange(W)+.5)/D+L; sy=(np.arange(H)+.5)/D+T
    SX,SY=np.meshgrid(sx,sy); A=SX/16.
    Z=np.full(A.shape,NEG); N=[np.zeros(A.shape) for _ in range(3)]; U=np.zeros(A.shape); V=np.zeros(A.shape); I=np.full(A.shape,-1); MI=np.zeros(A.shape,int)
    for i,p in enumerate(prims):
        R=p.hit(A,SY); m=(R[0]>Z)&(R[0]>=zmin)
        Z[m]=R[0][m]; I[m]=i; MI[m]=R[6][m]; U[m]=R[4][m]; V[m]=R[5][m]
        for k in range(3): N[k][m]=R[1+k][m]
    hit=I>=0
    nl=np.sqrt(N[0]**2+N[1]**2+N[2]**2)+1e-9; n=[c/nl for c in N]
    ll=(LX*LX+LY*LY+LZ*LZ)**.5
    dot=np.maximum(0,(n[0]*LX+n[1]*LY+n[2]*LZ)/ll)
    zt=max(0,-T)+4
    casters=[p for p in prims if p.cast]
    def march(px,py,pz,mask,start=1.2,step=1.3):
        sh=np.zeros(mask.shape,bool); idx=np.nonzero(mask)
        if len(idx[0])==0: return sh
        x=px[idx]; y=py[idx]; z=pz[idx]; s=np.zeros(x.shape,bool); t=start
        kx=LX/LZ/ZU; ky=LY/LZ/ZU
        while t<zt:
            for p in casters: s|=p.inside(x+kx*t,y+ky*t,z+t)
            t+=step
        sh[idx]=s; return sh
    X=(SY+Z)/16+A/2; Y=(SY+Z)/16-A/2
    lit=np.ones(A.shape)
    if selfshadow:
        sh=march(X+n[0]*.02,Y+n[1]*.02,np.where(hit,Z,0)+n[2]*.4,hit); lit=np.where(sh,.18,1.)
    br=amb+dif*dot*lit
    img=np.zeros((H,W,4),float); lim=np.zeros((H,W,4),float); haslit=False
    bay=np.tile(BAY,(H//2+1,W//2+1))[:H,:W]
    # iç kenarlar
    ed=np.zeros(A.shape)
    if edge:
        for dx,dy in ((1,0),(0,1),(-1,0)):
            J=np.roll(np.roll(I,-dx,1),-dy,0); ZZ=np.roll(np.roll(Z,-dx,1),-dy,0)
            ed+=((J!=I)&(J>=0)&hit&(ZZ-Z>3.0))*1.0
    for i,p in enumerate(prims):
        for mi,mt in enumerate(p.mats):
            m=(I==i)&(MI==mi)
            if not m.any(): continue
            r=mt.r; u=U[m]; v=V[m]
            lev=br[m]*4.5-.55+mt.f(u,v,seed*7+i)+mt.bias+bay[m]*.45-np.minimum(ed[m],1)*.9
            q=np.clip(np.round(lev),0,len(r)-1).astype(int)
            col=r[q]
            if mt.alt is not None:
                a2=(np.floor(u/mt.altw)%2)==1; col=np.where(a2[:,None],mt.alt[q],col)
            img[m,:3]=col; img[m,3]=255
            lc=col
            if mt.em is not None:
                haslit=True; k=np.clip(.86+(vnoise(u,v,seed)-.5)*.35,0,1.1)[:,None]; lc=np.clip(mt.em*k,0,255)
            lim[m,:3]=lc; lim[m,3]=255
    if outline:
        a=img[...,3]>0; o=np.zeros_like(a)
        o[:-1]|=a[1:]; o[1:]|=a[:-1]; o[:,:-1]|=a[:,1:]; o[:,1:]|=a[:,:-1]; o&=~a
        img[o]=outline; lim[o]=outline
    shi=None
    if shadow:
        gx=SY/16+A/2; gy=SY/16-A/2
        s=march(gx,gy,np.zeros(A.shape),np.ones(A.shape,bool),start=.4,step=1.0)
        foot=np.zeros(A.shape,bool)
        for p in casters: foot|=p.inside(gx,gy,np.full(A.shape,.6))
        s|=foot; shi=np.zeros((H,W,4),float); shi[s]=(14,26,30,92)
    im=Image.fromarray(img.astype('uint8'),'RGBA'); li=Image.fromarray(lim.astype('uint8'),'RGBA') if haslit else None
    si=Image.fromarray(shi.astype('uint8'),'RGBA') if shi is not None else None
    return im,si,li,(-L,-T)
