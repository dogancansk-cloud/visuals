# eski sayfadan gelen penceresiz duvarlara pencere: düşey yüzleri düzlem düzlem toplar, dış yana koyu dörtgenler koyar
import numpy as np,cv2,math
from scipy import ndimage as ndi
from ground import ground
WIN=(74,78,88)
def pencere(v,i,c,X0,Z0,W,H,disla=((-895,1422,170),(411,1215,190),(83,1655,75),(-195,2000,100),(460,1486,40),(-152,1838,45))):
    P=v[i];m=np.zeros((H*2,W*2),np.uint8) if False else None
    cen=P.mean(1);x0,z0=cen[:,0].min()-20,cen[:,2].min()-20;w,h=int((cen[:,0].max()-x0+20)*2),int((cen[:,2].max()-z0+20)*2);M=np.zeros((h,w),np.uint8)
    for t in ((P[:,:,[0,2]]-[x0,z0])*2).round().astype(np.int32): cv2.fillPoly(M,[t],1)
    lb,n=ndi.label(M,np.ones((3,3)));dt=cv2.distanceTransform(np.pad(M,1),cv2.DIST_L2,5)[1:-1,1:-1]/2;kal=ndi.maximum(dt,lb,np.arange(n+1));q=lb[((cen[:,2]-z0)*2).astype(int),((cen[:,0]-x0)*2).astype(int)]
    N=np.cross(P[:,1]-P[:,0],P[:,2]-P[:,0]);ar=np.linalg.norm(N,axis=1)/2;nn=N/np.maximum(np.linalg.norm(N,axis=1),1e-9)[:,None];dark=c[i[:,0]].astype(int).sum(1)/3<100
    dk=np.bincount(q,dark,n+1)/np.maximum(np.bincount(q,minlength=n+1),1);ok=(np.abs(nn[:,1])<.08)&(ar>4)&(kal[q]>3.2)&(dk[q]<.04)&~dark
    for a,b,r in disla: ok&=np.hypot(cen[:,0]-a,cen[:,2]-b)>r
    J=np.nonzero(ok)[0];th=np.arctan2(nn[J,2],nn[J,0])%math.pi;d=cen[J,0]*np.cos(th)+cen[J,2]*np.sin(th);key={}
    for j,a,b in zip(J,th,d): key.setdefault((q[j],round(a/.03),round(b/.35)),[]).append(j)
    VV=[];II=[];nw=0;uz=0
    for (cl,_,_),js in key.items():
        T=P[js].reshape(-1,3);a=math.atan2(nn[js[0],2],nn[js[0],0]);nx,nz=math.cos(a),math.sin(a);tx,tz=-nz,nx;s=T[:,0]*tx+T[:,2]*tz;D=float(np.median(T[:,0]*nx+T[:,2]*nz));A=ar[js].sum()
        # aynı düzlemdeki ayrı duvar parçaları
        iv=sorted((s[3*k:3*k+3].min(),s[3*k:3*k+3].max(),T[3*k:3*k+3,1].min(),T[3*k:3*k+3,1].max(),ar[js[k]]) for k in range(len(js)));G=[]
        for e in iv:
            if G and e[0]<G[-1][1]-.2: g=G[-1];G[-1]=(g[0],max(g[1],e[1]),min(g[2],e[2]),max(g[3],e[3]),g[4]+e[4])
            else: G.append(e)
        for s0,s1,y0,y1,A in G:
            L=s1-s0
            if L<3.2 or A<.45*L*3: continue
            TT=[(s[3*k:3*k+3],T[3*k:3*k+3,1]) for k in range(len(js)) if s[3*k:3*k+3].min()>=s0-.1 and s[3*k:3*k+3].max()<=s1+.1]
            def dik(t):                                    # t'deki düşey çizginin duvardaki alt ve üst ucu
                lo,hi=1e9,-1e9
                for a_,b_ in TT:
                    if not a_.min()<=t<=a_.max(): continue
                    for e0,e1 in((0,1),(1,2),(2,0)):
                        d_=a_[e1]-a_[e0]
                        if abs(d_)<1e-6: continue
                        k_=(t-a_[e0])/d_
                        if -1e-6<=k_<=1+1e-6: y_=b_[e0]+k_*(b_[e1]-b_[e0]);lo=min(lo,y_);hi=max(hi,y_)
                return lo,hi
            mid=lambda t:(D*nx+t*tx,D*nz+t*tz);ts=np.linspace(s0+.4,s1-.4,5);gx=np.array([mid(t) for t in ts])
            def dis(sg):
                p=gx+sg*.9*np.array([nx,nz]);iz=((p[:,1]-z0)*2).astype(int);ix=((p[:,0]-x0)*2).astype(int);k_=(iz>=0)&(iz<h)&(ix>=0)&(ix<w);return np.mean([(M[a_,b_]==0) if o_ else True for a_,b_,o_ in zip(iz.clip(0,h-1),ix.clip(0,w-1),k_)])
            yon=[sg for sg in(1,-1) if dis(sg)>.7]
            if len(yon)!=1: continue
            sg=yon[0];uz+=1;k=max(1,int(L/3.5))
            for e in range(k):
                t=s0+(e+.5)*L/k;hw=min(.6,L/k*.25);la,ha=dik(t-hw);lb_,hb=dik(t+hw);y1=min(ha,hb);g0=mid(t);yb=max(la,lb_,float(ground(*g0)));Hh=y1-yb
                if Hh<2.8 or y1<0: continue
                rows=[(yb+1.1,yb+min(2.9,Hh-.6))] if Hh<=6 else [(yb+1.1,yb+2.9),(y1-2.5,y1-.9)]
                if Hh>10: rows.insert(1,((yb+y1-1.4)/2+.3,(yb+y1+2)/2))
                for (a0,a1) in rows:
                    o=D+sg*.06;pp=[(o*nx+u*tx,y,o*nz+u*tz) for u,y in((t-hw,a0),(t+hw,a0),(t+hw,a1),(t-hw,a1))]
                    e1,e2=np.subtract(pp[1],pp[0]),np.subtract(pp[2],pp[0]);cr=np.cross(e1,e2);F=[(0,1,2),(0,2,3)] if cr[0]*nx*sg+cr[2]*nz*sg>0 else [(0,2,1),(0,3,2)]
                    b0=4*nw;VV+=pp;II+=[tuple(b0+q_ for q_ in f_) for f_ in F];nw+=1
    print('pencere',nw,'duvar',uz);return np.array(VV),np.array(II),np.repeat([WIN],len(VV),0)
