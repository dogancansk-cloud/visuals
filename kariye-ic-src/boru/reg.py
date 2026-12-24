# butun fotograflari taramaya oturt: genel arama + konumdan yeniden cizip ince ayar
from k3 import *; import faiss, time, sys, json
from PIL import Image as Im
d=np.load(D+'db.npz'); FD=d['F'].astype(np.float32); FD=np.sqrt(FD/ (FD.sum(1,keepdims=True)+1e-6)); X3=d['X']; faiss.omp_set_num_threads(2)
t=time.time(); q=faiss.IndexFlatL2(128); ix=faiss.IndexIVFFlat(q,128,1200); ix.train(FD[np.random.default_rng(0).choice(len(FD),60000,False)]); ix.add(FD); ix.nprobe=24; print('dizin',round(time.time()-t))
S=cv2.SIFT_create(14000,contrastThreshold=0.01); CL=cv2.createCLAHE(2.5,(8,8))
def feat(im,mask=None):
    g=CL.apply(cv2.cvtColor(im,cv2.COLOR_RGB2GRAY)); k,f=S.detectAndCompute(g,mask); f=np.sqrt(f/(f.sum(1,keepdims=True)+1e-6)); return np.float64([a.pt for a in k]),f.astype(np.float32)
def f35(n):
    x=Im.open(FOTO+n+'.jpg').getexif().get_ifd(0x8769).get(0xA405); return x
FL={14:1.0,24:1.0}
def run(n,long=1600):
    im0=foto(n); s=long/max(im0.shape[:2]); im=cv2.resize(im0,None,fx=s,fy=s,interpolation=cv2.INTER_AREA); H,W=im.shape[:2]
    f=f35(n)/43.27*np.hypot(W,H); p2,f2=feat(im); Dk,Ik=ix.search(f2,8); A=[];B=[]
    for i in range(len(p2)):
        x0=X3[Ik[i,0]]; far=np.linalg.norm(X3[Ik[i]]-x0,axis=1)>0.12; j=np.argmax(far) if far.any() else -1
        if j<0 or Dk[i,0]<0.72*Dk[i,j]: A.append(p2[i]); B.append(x0)
    A=np.float64(A);B=np.float64(B); best=None
    if len(A)<12: print(n,'esleme az',len(A)); return None
    for m in ((0.94,1,1.06) if f35(n)!=13 else (0.8,0.9,1,1.1,1.2)):
        K=np.float64([[f*m,0,(W-1)/2],[0,f*m,(H-1)/2],[0,0,1]]); ok,rv,tv,inl=cv2.solvePnPRansac(B,A,K,None,iterationsCount=20000,reprojectionError=9,confidence=0.9999,flags=cv2.SOLVEPNP_EPNP)
        if ok and inl is not None and (best is None or len(inl)>best[0]): best=(len(inl),K,rv,tv)
    if best is None or best[0]<10: print(n,'%dx%d'%(W,H),'aday',len(A),'BULUNAMADI',None if best is None else best[0]); return None
    c=Cam(best[1],cv2.Rodrigues(best[2])[0],best[3],W,H); n0=best[0]
    # konumdan yeniden ciz, yakin komsulukta esle
    for it,(rad,thr) in enumerate(((50,8),(25,5),(14,3.5),(10,3))):
        r,X,tid,z=shade(c); k2,g2=feat(r,(tid>=0).astype(np.uint8)*255)
        if len(k2)<20: break
        from scipy.spatial import cKDTree
        tr=cKDTree(k2); P2=[];P3=[]
        nb_=tr.query_ball_point(p2,rad)
        for i,cand in enumerate(nb_):
            if not cand: continue
            dd=((g2[cand]-f2[i])**2).sum(1); o=np.argsort(dd); 
            if dd[o[0]]>0.45: continue
            if len(o)>1:
                sec=[e for e in o[1:] if np.hypot(*(k2[cand[e]]-k2[cand[o[0]]]))>4]
                if sec and dd[o[0]]>0.75*dd[sec[0]]: continue
            u=k2[cand[o[0]]]; xi=int(round(u[0]));yi=int(round(u[1])); x=X[min(yi,H-1),min(xi,W-1)]
            if np.isfinite(x[0]): P2.append(p2[i]); P3.append(x)
        P2=np.float64(P2);P3=np.float64(P3)
        if len(P2)<12: break
        pr,_=c.proj(P3); e=np.linalg.norm(pr-P2,axis=1); med=np.median(e); inl=np.where(e<max(thr*2,rad*0.7))[0]
        ok,rv,tv,i2=cv2.solvePnPRansac(P3[inl],P2[inl],c.K,c.d,iterationsCount=4000,reprojectionError=thr,confidence=0.9999,flags=cv2.SOLVEPNP_ITERATIVE,rvec=cv2.Rodrigues(c.R)[0],tvec=c.t.reshape(3,1).copy(),useExtrinsicGuess=True)
        if not ok or i2 is None or len(i2)<12: break
        inl=inl[i2[:,0]]; K=c.K.copy(); dd=np.zeros(5) if len(c.d)<5 else c.d.copy()
        fl=cv2.CALIB_USE_INTRINSIC_GUESS|cv2.CALIB_FIX_PRINCIPAL_POINT|cv2.CALIB_FIX_ASPECT_RATIO|cv2.CALIB_ZERO_TANGENT_DIST|cv2.CALIB_FIX_K3|cv2.CALIB_FIX_K2
        if len(inl)<60: fl|=cv2.CALIB_FIX_FOCAL_LENGTH|cv2.CALIB_FIX_K1
        for _ in range(3):
            rms,K,dd,R_,T_=cv2.calibrateCamera([np.float32(P3[inl])],[np.float32(P2[inl])],(W,H),K,dd,flags=fl); c=Cam(K,cv2.Rodrigues(R_[0])[0],T_[0],W,H,dd); pr,_=c.proj(P3); e=np.linalg.norm(pr-P2,axis=1); inl=np.where(e<thr)[0]
    e_=e[inl]; print(n,'%dx%d'%(W,H),'ilk',n0,'son',len(inl),'medyan %.2f px'%np.median(e_),'f %.0f (exif %.0f)'%(c.K[0,0],f),'k1 %.3f'%c.d[0],'C',np.round(c.C,2),'bakis',np.round(c.R[2],2)); c.save(D+'foto/'+n+'_cam.npz')
    r,X,tid,z=shade(c); sm=lambda a:cv2.resize(a,None,fx=0.5,fy=0.5,interpolation=cv2.INTER_AREA); mix=((im.astype(int)+r)//2).astype(np.uint8); cv2.imwrite(D+'shots/reg_'+n+'.jpg',np.hstack([sm(im),sm(r),sm(mix)])[...,::-1]); return c
if __name__=='__main__':
    for n in sys.argv[1:]:
        t=time.time()
        try: run(n)
        except Exception as ex: print(n,'HATA',repr(ex)[:200])
