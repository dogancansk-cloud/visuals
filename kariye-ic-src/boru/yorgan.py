# buyuk parca + en iyi dikis (graph cut) ile doku tamamlama. parcalar ayni yukseklikten alinir
import numpy as np, cv2, maxflow, time
def orgu(d,bos,kay,gec,r,blok=(1.1,1.2),pay=.22,dy_m=.03,rr=50,seed=3,tekrar=.9,ilk5=6,yaz=True,ceza=None,min_oran=.985,aynala=False):
    # d: ayrinti (H,W,3), bos: doldurulacak, kay: kaynak olabilir, gec: gecerli alan. doner: her piksel icin kaynak ofseti (oy,ox) ve doldurulmus goruntu
    f=rr/r; H,W=int(round(d.shape[0]*f)),int(round(d.shape[1]*f)); ok0=(gec&~bos).astype(np.float32); rs=lambda a:cv2.resize(a.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA); w=rs(ok0); s=rs(d*ok0[...,None])/np.maximum(w,1e-3)[...,None]; G=rs(gec)>.5; hole=(rs(bos&gec)>.03)&G; S0=s.copy(); K=(rs(kay)>.97)&~hole; sat=np.convolve(K.sum(1)>W*.004,np.ones(2*int(round(dy_m*rr))+1),'same')>0; hole&=sat[:,None]; bw0,bh0=0,0; known=G&~hole; OX=np.zeros((H,W),np.int32); OY=np.zeros((H,W),np.int32); sen=np.zeros((H,W),bool); rng=np.random.default_rng(seed); bw,bh=int(blok[0]*rr),int(blok[1]*rr); pv=int(pay*rr); BW,BH,PV=bw,bh,pv; use=np.zeros((H,W),np.float32); dy=int(round(dy_m*rr)); nblk=0; Ki=K.astype(np.float32); t0=time.time(); takil=0
    sx_=cv2.Sobel(s,cv2.CV_32F,1,0,ksize=1).__abs__().sum(2); 
    while hole.any() and nblk<4000:
        # sonraki yer: bilinen komsusu en cok olan bos piksel (soldan saga egilimli)
        nb_=cv2.boxFilter(known.astype(np.float32),-1,(2*pv+1,2*pv+1)); pr=np.where(hole,nb_,-1); pr=pr-np.arange(W)[None]*1e-5; q=int(np.argmax(pr)); cy,cx=divmod(q,W)
        # bosluk yonune dogru kaydirarak blogu yerlestir
        y0=max(0,cy-bh//2); y1=min(H,cy+bh//2+1); x0=max(0,cx-bw//2); x1=min(W,cx+bw//2+1); hh=hole[y0:y1,x0:x1]; my,mx=np.nonzero(hh); cy2=int(my.mean())+y0; cx2=int(mx.mean())+x0
        y0=int(np.clip(cy2-bh//2,0,max(0,H-bh))); x0=int(np.clip(cx2-bw//2,0,max(0,W-bw))); y1=min(H,y0+bh); x1=min(W,x0+bw)
        if not hole[y0:y1,x0:x1].any(): y0=max(0,cy-bh//2);x0=max(0,cx-bw//2);y1=min(H,y0+bh);x1=min(W,x0+bw)
        T=s[y0:y1,x0:x1]; hb=hole[y0:y1,x0:x1]; kb=known[y0:y1,x0:x1]; 
        # yalniz bosluga yakin bilinen pikseller degisebilir/karsilastirilir
        dist=cv2.distanceTransform((~hb).astype(np.uint8),cv2.DIST_L2,3); ov=kb&(dist<=pv); need=hb.copy(); h_,w_=hb.shape
        best=[]; nn=need.sum(); mO=ov.astype(np.float32); mN=need.astype(np.float32)
        for sy0 in range(max(0,y0-dy),min(H-h_,y0+dy)+1):
            R=S0[sy0:sy0+h_]; KK=Ki[sy0:sy0+h_]; UU=use[sy0:sy0+h_]
            cov=cv2.matchTemplate(KK,mN+.35*mO,cv2.TM_CCORR)[0]/max((mN+.35*mO).sum(),1)
            covN=cv2.matchTemplate(KK,mN,cv2.TM_CCORR)[0]/max(nn,1)
            if ov.any():
                e=0
                for c in range(3): e=e+cv2.matchTemplate((R[...,c]**2),mO,cv2.TM_CCORR)[0]-2*cv2.matchTemplate(R[...,c],T[...,c]*mO,cv2.TM_CCORR)[0]+((T[...,c]*mO)**2).sum()
                e=e/(3*max(mO.sum(),1))
            else: e=np.zeros(W-w_+1)
            u=cv2.matchTemplate(UU,mN,cv2.TM_CCORR)[0]/max(nn,1); sc=np.sqrt(np.maximum(e,0))+tekrar*.12*u+(1-covN)*1.5
            if ceza is not None: sc=sc+ceza(np.arange(len(sc))+w_/2,cx2,rr)
            sc[covN<min_oran]=9e9 if takil==0 else sc[covN<min_oran]+2
            k=np.argpartition(sc,min(ilk5,len(sc)-1))[:ilk5]; best+=[(float(sc[i]),sy0,int(i)) for i in k if sc[i]<8e9]
        if not best:
            if bw>int(.35*rr): bw=int(bw*.75); bh=int(bh*.8); pv=max(4,int(pv*.85)); continue
            j0,j1,i0,i1=max(0,cy-2),cy+3,max(0,cx-2),cx+3; hole[j0:j1,i0:i1]=False; bw,bh,pv=BW,BH,PV; continue
        best.sort(); lim=best[0][0]*1.12+.004; c=[b for b in best if b[0]<=lim][:ilk5]; _,sy,sx=c[rng.integers(len(c))]; P=S0[sy:sy+h_,sx:sx+w_]; kp=K[sy:sy+h_,sx:sx+w_]
        # dikis
        diff=np.sqrt(((P-T)**2).sum(2)); diff=np.where(kb,diff,0); g=maxflow.Graph[float](h_*w_,4*h_*w_); ids=g.add_grid_nodes((h_,w_)); gr=.06+cv2.GaussianBlur(diff,(0,0),.8); 
        a=np.zeros((h_,w_)); a[:,:-1]=diff[:,:-1]+diff[:,1:]+.01; g.add_grid_edges(ids,weights=a,structure=np.array([[0,0,0],[0,0,1],[0,0,0]]),symmetric=True); b=np.zeros((h_,w_)); b[:-1]=diff[:-1]+diff[1:]+.01; g.add_grid_edges(ids,weights=b,structure=np.array([[0,0,0],[0,0,0],[0,1,0]]),symmetric=True)
        inf=1e6; newm=need&kp; old=(kb&(dist>pv))|(kb&~kp); edge=np.zeros((h_,w_),bool); 
        if y0>0: edge[0]=True
        if y1<H: edge[-1]=True
        if x0>0: edge[:,0]=True
        if x1<W: edge[:,-1]=True
        old|=kb&edge; g.add_grid_tedges(ids,np.where(newm,inf,0),np.where(old,inf,0)); g.maxflow(); seg=~g.get_grid_segments(ids); take=(seg|newm)&(kb|hb)&kp   # segment False -> kaynak(yeni)
        take=np.where(old,False,take); yy,xx=np.nonzero(take); s[y0+yy,x0+xx]=P[yy,xx]; OX[y0+yy,x0+xx]=sx-x0; OY[y0+yy,x0+xx]=sy-y0; sen[y0+yy,x0+xx]=True; hole[y0+yy,x0+xx]=False; known[y0+yy,x0+xx]=True; use[sy+yy,sx+xx]+=1; nblk+=1
        if newm.sum()<4: hole[max(0,cy-1):cy+2,max(0,cx-1):cx+2]=False
        bw,bh,pv=BW,BH,PV
    if yaz: print('   blok',nblk,'sure',round(time.time()-t0,1),'kullanilan kaynak',round(float((use>0).sum()/max(K.sum(),1)),2),'en cok tekrar',int(use.max()))
    return OY,OX,sen,rr
def kopyala(d,bos,gec,OY,OX,sen,rr,r,yumusak=2.0):
    H,W=d.shape[:2]; f=r/rr; ys,xs=np.nonzero(gec); a=np.clip((ys/f).astype(int),0,OY.shape[0]-1); b=np.clip((xs/f).astype(int),0,OY.shape[1]-1); acc=np.zeros((len(ys),3),np.float32); ws=np.zeros(len(ys),np.float32)
    # dikislerde yumusak gecis: komsu 4 kaba hucrenin ofsetlerini ortalama
    ya=(ys+.5)/f-.5; xa=(xs+.5)/f-.5; y0=np.floor(ya).astype(int); x0=np.floor(xa).astype(int)
    for dy in (0,1):
        for dx in (0,1):
            a=np.clip(y0+dy,0,OY.shape[0]-1); b=np.clip(x0+dx,0,OY.shape[1]-1); w=(1-np.abs(ya-(y0+dy)))*(1-np.abs(xa-(x0+dx))); s=sen[a,b]; sy=np.where(s,ys+np.round(OY[a,b]*f).astype(int),ys); sx=np.where(s,xs+np.round(OX[a,b]*f).astype(int),xs); sy=np.clip(sy,0,H-1); sx=np.clip(sx,0,W-1); g=gec[sy,sx]&~bos[sy,sx]; w=np.clip(w,0,1)*np.where(g,1,1e-5); acc+=d[sy,sx]*w[:,None]; ws+=w
    o=d.copy(); o[ys,xs]=acc/np.maximum(ws,1e-9)[:,None]; sf=cv2.resize(sen.astype(np.float32),(W,H),interpolation=cv2.INTER_LINEAR); return o,sf>.02
