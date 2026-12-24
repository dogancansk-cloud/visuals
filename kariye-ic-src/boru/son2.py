# son geometri + harita (atlas) yerlesimi
from sahne import *; import scipy.sparse as sp
SZ=8192; YOG={'KG':180,'KP':185,'Zdis':120,'Zpar':95,'Zic':115,'Zesik':120,'Zgk':80,'IEb':45,'BSb':80,'BNb':80,'DSb':60,'DEk':140,'DE2k':140,'IW':170,'IWk':170,'IW2k':170,'IW2':170,'IS':170,'IE':185,'IE2':170,'IE3':170,'IN':90,'KAN':90,'KAS':90,'GKw':60,'GKe':60,'GKk':50,'BKa':90,'PNg':70,'PNk':110,'S0':110,'S1':110,'S2':90,'S3':90,'DN':170,'DS':110,'BN':110,'BS':110}
for a in ('ODk','KDk'): YOG[a]=80
for a in ('ODn','ODs','KDn','KDs'): YOG[a]=60
def ic_alan(kutu,res=.05):
    # duvar hatlariyla cevrili ic alan (yuruyus izgarasindan tasirma)
    x0,x1,z0,z1=kutu; W=int((x1-x0)/res)+1; H=int((z1-z0)/res)+1; b=np.zeros((H,W),np.uint8); p=lambda q:tuple(int(round(v)) for v in ((q[0]-x0)/res,(q[1]-z0)/res))
    for k,(pl,c,m) in duvar2.W.items():
        for a,d in zip(pl[:-1],pl[1:]): cv2.line(b,p(a),p(d),1,2)
    for a,d in (((-4.50,-9.3),(-4.50,-10.9)),((-4.50,-4.3),(-4.50,-5.6)),((-14.07,-3.2),(-14.07,-1.0)),((-8.17,8.03),(-8.17,7.3))): cv2.line(b,p(a),p(d),1,2)
    w=np.load(D+'walk.npz'); m=w['m']; X=x0+(np.arange(W)+.5)*res; Z=z0+(np.arange(H)+.5)*res; ix=np.clip(((X-float(w['x0']))/float(w['r'])).astype(int),0,m.shape[1]-1); iz=np.clip(((Z-float(w['z0']))/float(w['r'])).astype(int),0,m.shape[0]-1); s=(m[iz][:,ix]>0)&(b==0); lab=cv2.connectedComponents((b==0).astype(np.uint8),connectivity=4)[1]; k=np.unique(lab[s]); ar=np.bincount(lab.ravel()); sl=np.bincount(lab[s],minlength=len(ar)); ic=np.isin(lab,[i for i in k if i>0 and sl[i]>.15*ar[i]]); return cv2.dilate(ic.astype(np.uint8),np.ones((7,7))),ic
def kemerli(L,j,sc,yc,r,n=28):
    # kemer acikligi olan duvar parcasi: s0..s1 dikdortgeni eksi kemer
    s0=L.s0[j]; s1=s0+L.fr[j][4]; top=min(L.kes[j]+.10,L.ytop); bot=-3.95; V=[];Q=[]
    def dik(a,b,c,d): # a,b ust; c,d alt (s,y)
        k=len(V); V.extend([a,b,c,d]); Q.extend([(k,k+2,k+1),(k+1,k+2,k+3)])
    dik((s0,top),(sc-r,top),(s0,bot),(sc-r,bot)); dik((sc+r,top),(s1,top),(sc+r,bot),(s1,bot)); an=np.linspace(np.pi,0,n+1)
    for a,b in zip(an[:-1],an[1:]): dik((sc+r*np.cos(a),top),(sc+r*np.cos(b),top),(sc+r*np.cos(a),yc+r*np.sin(a)),(sc+r*np.cos(b),yc+r*np.sin(b)))
    V=np.array(V); return np.stack([V[:,0],L.ytop-V[:,1]],1),np.array(Q)
def levha_ag(L):
    # doner: uv (metre), ucgenler
    if L.tur=='duvar':
        U_=[];Q=[]; off=0
        for j,(a,d,nr,s,l) in enumerate(L.fr):
            t=min(L.kes[j]+.10,L.ytop)
            if L.ad=='IS' and j==0: u,q=kemerli(L,j,-6.59+8.16,-1.10,.51)
            elif L.ad=='BN' and j==1: u,q=kemerli(L,j,float(L.s0[1]+(-3.40+6.59)*l/abs(-3.40+7.90)),-1.10,.51)
            elif L.ad=='IE3' and j==2: u,q=kemerli(L,j,float(L.s0[2]+(10.10-9.35)),-1.28,.62)
            else: n=max(1,int(np.ceil(l/1.2))); m=3; ss=np.linspace(s,s+l,n+1); yy=np.linspace(t,-3.95,m+1); g=np.stack(np.meshgrid(ss,L.ytop-yy),-1).reshape(-1,2); a_=(np.arange(m)[:,None]*(n+1)+np.arange(n)[None]).ravel(); q=np.concatenate([np.stack([a_,a_+n+1,a_+1],1),np.stack([a_+1,a_+n+1,a_+n+2],1)]); u=g
            U_.append(u); Q.append(q+off); off+=len(u)
        return np.concatenate(U_),np.concatenate(Q)
    if L.tur=='zemin':
        ad=.30; nx=int(np.ceil(L.w/ad)); nz=int(np.ceil(L.h/ad)); u=np.linspace(0,L.w,nx+1); v=np.linspace(0,L.h,nz+1); vv,uu=np.meshgrid(v,u,indexing='ij'); a=(np.arange(nz)[:,None]*(nx+1)+np.arange(nx)[None]); M,_=ic_alan(L.kutu); keep=np.zeros((nz,nx),bool)
        for j in range(nz):
            for i in range(nx): keep[j,i]=M[int(v[j]/.05):int(np.ceil(v[j+1]/.05))+1,int(u[i]/.05):int(np.ceil(u[i+1]/.05))+1].any()
        if L.ad in ('Zesik','Zgk'): keep[:]=True
        a=a[keep]; q=np.concatenate([np.stack([a,a+nx+1,a+1],1),np.stack([a+1,a+nx+1,a+nx+2],1)]); return np.stack([uu,vv],-1).reshape(-1,2),q
    if L.tur=='kubbe':
        na=64; t=np.unique(np.concatenate([L.sl,np.linspace(0,L.R,16)])); t=t[t>1e-6]; U_=[[L.R,L.R]]; 
        for k in t: a=np.arange(na)/na*2*np.pi; U_+=list(np.stack([L.R+k*np.cos(a),L.R+k*np.sin(a)],1))
        Q=[(0,1+(i+1)%na,1+i) for i in range(na)]
        for j in range(len(t)-1):
            for i in range(na): a,b=1+j*na+i,1+j*na+(i+1)%na; c,d=a+na,b+na; Q+=[(a,b,c),(b,d,c)]
        return np.array(U_),np.array(Q)
    n=max(1,int(np.ceil(L.w/(.10 if L.tur in('sutun','egri') else .6)))); m=max(1,int(np.ceil(L.h/.9))); u=np.linspace(0,L.w,n+1); v=np.linspace(0,L.h,m+1); vv,uu=np.meshgrid(v,u,indexing='ij'); a=(np.arange(m)[:,None]*(n+1)+np.arange(n)[None]).ravel(); return np.stack([uu,vv],-1).reshape(-1,2),np.concatenate([np.stack([a,a+n+1,a+1],1),np.stack([a+1,a+n+1,a+n+2],1)])
if __name__=='__main__':
    q=np.load(D+'son1.npz'); isl,A,uvA,c,N,re=[q[k] for k in ('isl','A','uvA','c','N','re')]; PP,II,src,ok,why,ads=pickle.load(open(D+'sahne.pkl','rb')); P,I,U=scan(); Ik=I[ok]; ni=isl.max()+1
    # ada yogunlugu: alan agirlikli fotograf cozunurlugu
    CH=[]; ozel=[((-9.6,-8.9),(-1.6,2.2),(-3.4,-.8),470,'Pantokrator'),((-5.2,-4.2),(-.9,2.2),(-3.4,-.9),430,'Metokhites'),((13.0,14.6),(-.5,3.5),(8.0,11.6),330,'Anastasis'),((-4.9,-4.2),(-2.2,3.2),(.2,4.7),300,'Deesis'),((-5.1,-4.5),(-2.4,.4),(-4.5,-2.9),330,'Petrus'),((-5.1,-4.5),(-2.4,.4),(-1.5,.4),330,'Pavlus')]
    uvp=U*np.array([8192.,6816.]); 
    for k in range(ni):
        t=np.where(isl==k)[0]; a=A[t].sum()
        if a<1e-4: continue
        o=np.argsort(re[t]); cs=np.cumsum(A[t][o])/a; r75=re[t][o][min(len(t)-1,np.searchsorted(cs,.70))]; frac=(A[t]*(re[t]>150)).sum()/a; d=np.interp(r75,[0,80,150,250,350,500],[118,125,165,235,300,345]); ad=''
        for bx,by,bz,dd,nm in ozel:
            s=(c[t,0]>bx[0])&(c[t,0]<bx[1])&(c[t,1]>by[0])&(c[t,1]<by[1])&(c[t,2]>bz[0])&(c[t,2]<bz[1]); f=(A[t]*s).sum()/a
            if f>.30 and dd>d: d=dd; ad=nm
        s=np.sqrt(a/uvA[t].sum()); vs=np.unique(Ik[t]); CH.append(dict(tip='t',tri=t,vs=vs,uv=uvp[vs]*s,d=float(d),ad=ad or 'ada%d'%k,alan=a))
    LL=tum_levhalar()
    for i,L in enumerate(LL):
        u,qv=levha_ag(L); X=L.fX(u[:,0],u[:,1]); a=np.linalg.norm(np.cross(X[qv[:,1]]-X[qv[:,0]],X[qv[:,2]]-X[qv[:,0]]),axis=1).sum()/2; CH.append(dict(tip='l',li=i,q=qv,uv=u,X=X,d=float(YOG.get(L.ad,140)),ad=L.ad,alan=a))
    tek=sum(ch['alan']*ch['d']**2 for ch in CH); print('parca',len(CH),'istenen doku %.1f M / %.1f M'%(tek/1e6,SZ*SZ/1e6)); 
    for nm in ('Pantokrator','Metokhites','Anastasis','Deesis','Petrus','Pavlus'): print(nm,[(round(ch['alan'],1),ch['d']) for ch in CH if ch['ad']==nm])
    pickle.dump(CH,open(D+'son2.pkl','wb'))
