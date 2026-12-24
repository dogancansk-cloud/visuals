# ornekle tamamlama (PatchMatch): bosluklar ayni yukseklikteki gercek dokudan orulur
import numpy as np, cv2, numba as nb
@nb.njit(cache=True,fastmath=True)
def _d(S,W,y,x,sy,sx,R,best,H,Wd):
    s=0.0; n=0.0
    for j in range(-R,R+1):
        yy=y+j; ys=sy+j
        if yy<0 or yy>=H: continue
        for i in range(-R,R+1):
            xx=x+i
            if xx<0 or xx>=Wd: continue
            w=W[yy,xx]
            if w<=0: continue
            xs=sx+i; a=S[yy,xx,0]-S[ys,xs,0]; b=S[yy,xx,1]-S[ys,xs,1]; c=S[yy,xx,2]-S[ys,xs,2]; s+=w*(a*a+b*b+c*c); n+=w
        if n>0 and s>best*(2*R+1)**2*1.0 and s>best*n*4: return 1e9
    return s/max(n,1e-6)
@nb.njit(cache=True,fastmath=True)
def _ara(S,W,ok,ys,xs,ny,nx,nd,idx,R,dy,it,cy,cx,nc,seed,Wd,H,lam):
    np.random.seed(seed); n=len(ys); rng=range(n) if it%2==0 else range(n-1,-1,-1); d=1 if it%2==0 else -1
    for k in rng:
        y=ys[k];x=xs[k]; b=_d(S,W,y,x,ny[k],nx[k],R,1e8,H,Wd)+lam*abs(ny[k]-y); by=ny[k];bx=nx[k]
        for (a,c) in ((d,0),(0,d)):
            yy=y-a;xx=x-c
            if 0<=yy<H and 0<=xx<Wd and idx[yy,xx]>=0:
                q=idx[yy,xx]; sy=ny[q]+a; sx=nx[q]+c
                if R<=sy<H-R and R<=sx<Wd-R and ok[sy,sx] and abs(sy-y)<=dy:
                    e=_d(S,W,y,x,sy,sx,R,b,H,Wd)+lam*abs(sy-y)
                    if e<b: b=e;by=sy;bx=sx
        r=Wd
        while r>=1:
            sy=by+np.random.randint(-min(int(r),dy),min(int(r),dy)+1); sx=bx+np.random.randint(-int(r),int(r)+1)
            if R<=sy<H-R and R<=sx<Wd-R and ok[sy,sx] and abs(sy-y)<=dy:
                e=_d(S,W,y,x,sy,sx,R,b,H,Wd)+lam*abs(sy-y)
                if e<b: b=e;by=sy;bx=sx
            r*=.5
        for t in range(4): # butun kaynaktan rastgele
            q=np.random.randint(0,nc); sy=cy[q];sx=cx[q]
            if abs(sy-y)<=dy:
                e=_d(S,W,y,x,sy,sx,R,b,H,Wd)+lam*abs(sy-y)
                if e<b: b=e;by=sy;bx=sx
        ny[k]=by;nx[k]=bx;nd[k]=b
@nb.njit(cache=True,fastmath=True)
def _oyla(S,hole,ys,xs,ny,nx,nd,R,H,Wd,sig,O,Wt):
    O[:]=0;Wt[:]=0
    for k in range(len(ys)):
        w=np.exp(-nd[k]/sig)+1e-6
        for j in range(-R,R+1):
            yy=ys[k]+j
            if yy<0 or yy>=H: continue
            for i in range(-R,R+1):
                xx=xs[k]+i
                if xx<0 or xx>=Wd or not hole[yy,xx]: continue
                g=w*np.exp(-(i*i+j*j)/(2.0*(R*.6)**2))
                for c in range(3): O[yy,xx,c]+=g*S[ny[k]+j,nx[k]+i,c]
                Wt[yy,xx]+=g
def tamamla(S,bos,kaynak,gec,dy_m,r,olcek=(12.5,25,50,100),R=4,iters=(14,8,6,4),lam=0.0,seed=1,ilk=None):
    # S: ayrinti goruntusu (H,W,3) float; bos: doldurulacak; kaynak: kopya alinabilir; gec: goruntu icinde gecerli alan. doner: her bos piksel icin kaynak (y,x) tam cozunurlukte
    NY=NX=None; prev=None
    for li,rr in enumerate(olcek):
        f=rr/r; H,W=max(8,int(round(S.shape[0]*f))),max(8,int(round(S.shape[1]*f))); g=(gec&~bos).astype(np.float32); gs=cv2.resize(g,(W,H),interpolation=cv2.INTER_AREA); s=cv2.resize(S*g[...,None],(W,H),interpolation=cv2.INTER_AREA)/np.maximum(gs,1e-3)[...,None]; s=s.astype(np.float32); hole=(cv2.resize((bos&gec).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)>.02)|(gs<.5); hole&=cv2.resize(gec.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)>.2
        src=(cv2.resize((kaynak&gec&~bos).astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)>.98); ok=cv2.erode(src.astype(np.uint8),np.ones((2*R+1,2*R+1)),borderValue=0)>0; ok[:R]=ok[-R:]=False; ok[:,:R]=ok[:,-R:]=False
        if ok.sum()<50: continue
        gv=cv2.resize(gec.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA)>.2; Wm=gv.astype(np.float32); hd=cv2.dilate(hole.astype(np.uint8),np.ones((3,3)))>0; hd&=gv; ys,xs=np.where(hd); idx=np.full((H,W),-1,np.int32); idx[ys,xs]=np.arange(len(ys)); cy,cx=np.where(ok); dy=max(1,int(round(dy_m*rr))); rng=np.random.default_rng(seed+li); n=len(ys)
        if NY is None:
            ny=np.zeros(n,np.int32); nx=np.zeros(n,np.int32); ordr=np.argsort(cy); cys=cy[ordr]
            for k in range(n):
                a=np.searchsorted(cys,ys[k]-dy); b=np.searchsorted(cys,ys[k]+dy,side='right')
                if b<=a: q=np.argmin(np.abs(cy-ys[k])); 
                else: q=ordr[rng.integers(a,b)]
                ny[k]=cy[q]; nx[k]=cx[q]
        else:
            fy=NY.shape[0]; a=np.clip((ys*(prev[0]/H)).astype(int),0,prev[0]-1); b=np.clip((xs*(prev[1]/W)).astype(int),0,prev[1]-1); oy=NY[a,b]; ox=NX[a,b]; ny=np.round(oy*(H/prev[0])+(ys-a*(H/prev[0]))).astype(np.int32); nx=np.round(ox*(W/prev[1])+(xs-b*(W/prev[1]))).astype(np.int32); bad=(oy<0)|(ny<R)|(ny>=H-R)|(nx<R)|(nx>=W-R); ny[bad]=R;nx[bad]=R; bad|=~ok[ny,nx]
            if bad.any():
                q=rng.integers(0,len(cy),bad.sum()); t=cy[q]; ny[bad]=t; nx[bad]=cx[q]
        nd=np.full(n,1e8); sig0=None; O=np.zeros((H,W,3),np.float32); Wt=np.zeros((H,W),np.float32)
        nd[:]=1.0; _oyla(s,hole,ys,xs,ny,nx,nd,R,H,W,1.0,O,Wt); m=hole&(Wt>0); s[m]=O[m]/Wt[m][:,None]
        for it in range(iters[li]):
            for z in range(2): _ara(s,Wm,ok,ys,xs,ny,nx,nd,idx,R,dy,it*2+z,cy,cx,len(cy),int(rng.integers(1<<30)),W,H,lam)
            sig=np.percentile(nd,60)+1e-6; _oyla(s,hole,ys,xs,ny,nx,nd,R if it<iters[li]-1 else 1,H,W,sig,O,Wt); m=hole&(Wt>0); s[m]=O[m]/Wt[m][:,None]
        NY=np.full((H,W),-1.0); NX=np.full((H,W),-1.0); NY[ys,xs]=ny; NX[ys,xs]=nx; prev=(H,W); print('   olcek',rr,(H,W),'bos',n,'hata %.4f'%np.median(nd))
    return NY,NX,prev
def tasi(S,bos,gec,NY,NX,prev,R=2):
    # kaba eslemeyi tam cozunurluge tasi ve pikselleri dogrudan kopyala (kucuk ortalamayla)
    H,W=S.shape[:2]; ys,xs=np.where(bos&gec); fy=H/prev[0]; fx=W/prev[1]; out=S.copy(); acc=np.zeros((len(ys),3),np.float32); ws=np.zeros(len(ys),np.float32)
    ya=(ys+.5)/fy-.5; xa=(xs+.5)/fx-.5
    for dy in (0,1):
        for dx in (0,1):
            a=np.clip(np.floor(ya).astype(int)+dy,0,prev[0]-1); b=np.clip(np.floor(xa).astype(int)+dx,0,prev[1]-1); v=NY[a,b]>=0; w=(1-np.abs(ya-a))*(1-np.abs(xa-b)); w=np.clip(w,0,1)**3*v; sy=np.clip(np.round((NY[a,b]+.5)*fy-.5+(ys-((a+.5)*fy-.5))).astype(int),0,H-1); sx=np.clip(np.round((NX[a,b]+.5)*fx-.5+(xs-((b+.5)*fx-.5))).astype(int),0,W-1); g=~bos[sy,sx]&gec[sy,sx]; w=w*np.where(g,1,1e-4); acc+=S[sy,sx]*w[:,None]; ws+=w
    out[ys,xs]=acc/np.maximum(ws,1e-9)[:,None]; return out,ws
