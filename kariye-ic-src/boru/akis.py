# fotograf -> tarama ince hizalama (yogun optik akis), kamera duzleminde
from sahne import *; import sys, time
def norm(g,v,s=14):
    v=v.astype(np.float32); g=np.log2(g.astype(np.float32)+6); m=cv2.GaussianBlur(g*v,(0,0),s)/np.maximum(cv2.GaussianBlur(v,(0,0),s),1e-3); d=(g-m)*v; sd=np.sqrt(cv2.GaussianBlur(d*d,(0,0),s)/np.maximum(cv2.GaussianBlur(v,(0,0),s),1e-3))+.05; return np.clip(d/sd*42+128,0,255).astype(np.uint8)
def akis(n):
    cam=Cam.load(D+'foto/'+n+'_cam.npz'); im=cv2.resize(foto(n),(cam.W,cam.H),interpolation=cv2.INTER_AREA); r,X,tid,z=shade(cam); v=(tid>=0)&~cv2.dilate(maske(n,cam.W,cam.H).astype(np.uint8),np.ones((9,9))).astype(bool)
    P,I,U=scan(); c=X; k=np.hypot(X[...,0]-GK[0],X[...,2]-GK[1])<1.85; v&=~(k&(X[...,1]>2.95)); k=np.hypot(X[...,0]-PK[0],X[...,2]-PK[1])<2.5; v&=~(k&(X[...,1]>3.3))
    a=norm(cv2.cvtColor(r,cv2.COLOR_RGB2GRAY),v); b=norm(cv2.cvtColor(im,cv2.COLOR_RGB2GRAY),v)
    dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM); dis.setFinestScale(1); dis.setPatchSize(16); dis.setPatchStride(6); dis.setVariationalRefinementAlpha(30); f=dis.calc(a,b,None)   # tarama pikseli -> fotograf pikseli
    fb=dis.calc(b,a,None); yy,xx=np.mgrid[0:cam.H,0:cam.W].astype(np.float32); back=cv2.remap(fb,xx+f[...,0],yy+f[...,1],cv2.INTER_LINEAR); err=np.linalg.norm(f+back,axis=2); mag=np.linalg.norm(f,axis=2)
    gr=np.hypot(cv2.Sobel(a,cv2.CV_32F,1,0),cv2.Sobel(a,cv2.CV_32F,0,1)); w=(v&(err<1.5)&(mag<14)).astype(np.float32)*np.clip(cv2.GaussianBlur(gr,(0,0),4)/60,0,1)
    # saglam yumusatma
    for s in (9,):
        ws=cv2.GaussianBlur(w,(0,0),s)+1e-4; fs=np.stack([cv2.GaussianBlur(f[...,k]*w,(0,0),s)/ws for k in (0,1)],-1); d=np.linalg.norm(f-fs,axis=2); w2=w*(d<2.5); ws=cv2.GaussianBlur(w2,(0,0),s); w3=cv2.GaussianBlur(w2,(0,0),45)+2e-3; far=np.stack([cv2.GaussianBlur(f[...,k]*w2,(0,0),45)/w3 for k in (0,1)],-1); al=np.clip(ws/.06,0,1)[...,None]; near=np.stack([cv2.GaussianBlur(f[...,k]*w2,(0,0),s)/np.maximum(ws,1e-4) for k in (0,1)],-1); fs=near*al+far*(1-al)
    # basari olcusu: hizalama oncesi/sonrasi yerel korelasyon
    b2=cv2.remap(b,xx+fs[...,0],yy+fs[...,1],cv2.INTER_LINEAR); q=v&(gr>40); d0=np.abs(a.astype(int)-b)[q].mean(); d1=np.abs(a.astype(int)-b2)[q].mean(); g=w2>0.2
    print('%-12s guvenli %.0f%%  akis medyan %.2f px, %%90 %.2f px | fark once %.1f sonra %.1f'%(n,100*g.mean(),np.median(np.linalg.norm(fs,axis=2)[g]),np.percentile(np.linalg.norm(fs,axis=2)[g],90),d0,d1)); np.save(D+'foto/'+n+'_akis.npy',fs.astype(np.float16)); return a,b,b2
if __name__=='__main__':
    for n in FOTOS: r=akis(n)
    a,b,b2=akis('IMG_5718'); cv2.imwrite(D+'shots/akis.jpg',np.hstack([np.dstack([a,b,b])[150:750,300:1100],np.dstack([a,b2,b2])[150:750,300:1100]]))
