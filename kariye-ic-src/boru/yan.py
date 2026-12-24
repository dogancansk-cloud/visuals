# ayni kameradan: fotograf / yeni model
from son4 import *; from son4 import _m; from k3 import _c
def kamera(ad,W=760):
    c=Cam.load(D+'foto/'+ad+'_cam.npz'); c=c.scaled(W/c.W); cizim((-6,-2,0),(-6,-2,1),W=64,H=48); (VX,TR,VU,TP,TC,Y),TT=_m['e']; uv,z=c.proj(VX); zb,tid,b1,b2=raster(uv,z,TR,c.W,c.H,.05); m=tid>=0; q=np.where(m,tid,0); b0=1-b1-b2; u=VU[TR[q,0]]*b0[...,None]+VU[TR[q,1]]*b1[...,None]+VU[TR[q,2]]*b2[...,None]; o=np.zeros((c.H,c.W,3),np.uint8)
    for k in (0,1): T=TT[k]; h,w=T.shape[:2]; a=cv2.remap(T,(u[...,0]*w-.5).astype(np.float32),(u[...,1]*h-.5).astype(np.float32),cv2.INTER_LINEAR); s=m&(TP[q]==k); o[s]=a[s]
    f=cv2.resize(foto(ad),(c.W,c.H),interpolation=cv2.INTER_AREA); _c.pop(('f',ad),None); return np.hstack([f,o])
if __name__=='__main__':
    R=[kamera(a) for a in sys.argv[2:]]; w=max(r.shape[1] for r in R); cv2.imwrite(D+'shots/'+sys.argv[1],np.vstack([cv2.copyMakeBorder(r,0,6,0,w-r.shape[1],cv2.BORDER_CONSTANT) for r in R])[...,::-1],[1,88])
