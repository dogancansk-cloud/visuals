# arka yuzey: kabuk parcalari + duvar ustu uzantilari + ozel seritler; renk en yakin gercek yuzeyden
from arka import *; from zem import floor; from sahne import seritler; from renk1 import lin; from scipy.spatial import cKDTree
def dortgen(a,b,y0,y1,ad=.16):
    a=np.array(a,float);b=np.array(b,float); l=np.linalg.norm(b-a); n=max(1,int(np.ceil(l/ad))); m=max(1,int(np.ceil((y1-y0)/ad))); t=np.linspace(0,1,n+1); y=np.linspace(y0,y1,m+1); yy,tt=np.meshgrid(y,t,indexing='ij'); q=a[None,None]+(b-a)[None,None]*tt[...,None]; X=np.stack([q[...,0],yy,q[...,1]],-1).reshape(-1,3); i=(np.arange(m)[:,None]*(n+1)+np.arange(n)[None]).ravel(); return X,np.concatenate([np.stack([i,i+n+1,i+1],1),np.stack([i+1,i+n+1,i+n+2],1)])
def aday():
    V=[];T=[];off=0
    def ekle(X,q):
        nonlocal off
        V.append(X); T.append(q+off); off+=len(X)
    b=np.load(D+'arka2.npz'); s=(b['gor']>=1); J=b['J'][s]; u,inv=np.unique(J,return_inverse=True); ekle(b['P'][u],inv.reshape(-1,3)); nk=len(J)
    for L in seritler():
        for j,(a,d,n,s0,l) in enumerate(L.fr):
            if L.kip[j]!='d': continue
            c=L.kes[j]; nb=[L.kes[k] for k in (j-1,j+1) if 0<=k<len(L.kes)]; h=.34 if (not nb or c>=max(nb)-.12) else .16   # pencere alti parcalarda kisa
            for of in (.05,.10): p=a-n*of; ekle(*dortgen(p-d*.03,p+d*(l+.03),c-.04,c+h+of*1.5))
    for a,b_,y0,y1 in (((-4.80,-.55),(-4.80,-1.04),-3.95,.62),((-4.735,-1.0),(-4.735,-1.42),-3.95,.62),((-4.255,4.70),(-4.255,.20),-3.0,.9),((-4.25,.255),(-4.86,.235),-3.95,.62),((-4.66,-9.2),(-4.64,-10.97),-.66,.80),((-4.70,-10.99),(-5.32,-11.02),-3.9,.6),((-5.24,-10.9),(-5.24,-11.92),-3.9,.4),((-5.25,-11.93),(-7.5,-11.90),-3.9,.5),((-7.50,-11.9),(-7.55,-10.87),-3.9,.4),((-7.45,-10.84),(-8.33,-10.83),-3.9,.6),((-9.02,11.9),(-9.02,10.7),-1,1.25),((-9.35,11.98),(-8.98,11.86),-1,1.25),((-3.12,7.55),(-3.12,11.75),1.0,3.35),((-3.30,7.55),(-3.30,8.35),.3,2.6),((-3.30,10.75),(-3.30,11.75),.3,2.6)): ekle(*dortgen(a,b_,y0,y1))
    return np.concatenate(V),np.concatenate(T).astype(np.int32),nk
def renkler(P,key='e'):
    VX,TR,VU,TP,TC,Y=model(key); TT=[cv2.resize(np.array(Image.open(D+'son_%s%d.png'%(key,k))),None,fx=.125,fy=.125,interpolation=cv2.INTER_AREA) for k in (0,1)]; c=VX[TR].mean(1); u=VU[TR].mean(1); C=np.zeros((len(TR),3),np.float32)
    for k in (0,1): t=TT[k]; s=TP==k; C[s]=lin(np.stack([cv2.remap(t[...,i],(u[s,0]*t.shape[1]-.5).astype(np.float32)[:,None],(u[s,1]*t.shape[0]-.5).astype(np.float32)[:,None],cv2.INTER_LINEAR)[:,0] if s.sum()<32000 else np.concatenate([cv2.remap(t[...,i],(a[:,0]*t.shape[1]-.5).astype(np.float32)[:,None],(a[:,1]*t.shape[0]-.5).astype(np.float32)[:,None],cv2.INTER_LINEAR)[:,0] for a in np.array_split(u[s],len(u[s])//30000+1)]) for i in range(3)],1))
    kt=cKDTree(c); d,i=kt.query(P,k=9); return np.median(C[i],1)*.80
if __name__=='__main__':
    P,J,nk=aday(); qk=np.load(D+'kabuk.npz'); Pn,Jn,_=bol(qk['pos'],qk['idx'][qk['naos']],.5); kal=0; print('aday',len(J),'kabuk',nk); (VX,TR,VU,TP,TC,Y)=model('e'); VX,TR,_=bol(VX,TR,.35); w=np.load(D+'walk2.npz'); m=w['m']; zn=w['zone']; x0,z0,r=float(w['x0']),float(w['z0']),float(w['r']); pts=[(x0+(i+.5)*r,z0+(j+.5)*r) for j in range(4,m.shape[0],10) for i in range(4,m.shape[1],10) if m[j,i] and zn[j,i] in (1,2,3)]; W,H=420,320; gor=np.zeros(len(J),np.int64); tas=np.zeros(len(J),np.int64); once=0; sonra=0; top=0
    for k,(x,z) in enumerate(pts):
        y=float(floor(np.array([x]),np.array([z])).ravel()[0])+1.6
        for n in range(16):
            yaw=n%8*45+(k%3)*15; pit=(6,46)[n//8]+(k%5-2)*5; a,p=np.radians(yaw),np.radians(pit); f=np.array([np.cos(p)*np.cos(a),np.sin(p),np.cos(p)*np.sin(a)]); cam=look((x,y,z),(x+f[0],y+f[1],z+f[2]),74,W,H); uv,zz=cam.proj(VX); zb,tid,_,_=raster(uv,zz,TR,W,H,.04); uv2,z2=cam.proj(P); zs,ts,_,_=raster(uv2,z2,J,W,H,.04); uv3,z3=cam.proj(Pn); _,tn,_,_=raster(uv3,z3,Jn,W,H,.04); h=(tid<0)&(tn<0); yk=cv2.erode(np.where(h,99,zb).astype(np.float32),np.ones((25,25)))>1.0; s=h&yk; g=s&(ts>=0); on=(ts>=0)&(tid>=0)&(zs<zb-.003)&(zs>.5); np.add.at(tas,ts[on],1); np.add.at(gor,ts[g],1); once+=s.sum(); kal+=(s&~g).sum(); top+=W*H
    print('nokta',len(pts),'gorunen',(gor>0).sum(),'one tasan',((gor>0)&(tas>0)).sum(),'ozel serit tasan',(tas[nk:]>0).sum(),'/',len(J)-nk); sec=(gor>0); q=J[sec]; u,inv=np.unique(q,return_inverse=True); PP=P[u]; C=renkler(PP); C16=np.concatenate([np.clip(C,0,1)*65535,np.full((len(C),1),65535)],1).astype(np.uint16); np.savez(D+'arka_son.npz',P=PP,I=inv.reshape(-1,3),C=C16); print('secilen ucgen',sec.sum(),'kose',len(PP),'delik %.4f%%'%(100*once/top),'kapanmayan %.4f%%'%(100*kal/top))
