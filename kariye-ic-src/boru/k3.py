# tarama + kamera + cizim yardimcilari (numba)
import numpy as np, cv2, numba as nb
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
D='/tmp/claude-0/s/612300309271/scratchpad/'
FOTO='/mnt/user-data/uploads/kariye_foto/tam/'
_c={}
def scan():
    if 's' not in _c:
        d=np.load(D+'scan.npz'); _c['s']=(d['P'].astype(np.float64),d['I'].astype(np.int32),d['U'].astype(np.float32))
    return _c['s']
def tex():
    if 't' not in _c: _c['t']=np.array(Image.open(D+'glb/scan_full_tex0.jpg').convert('RGB'))
    return _c['t']
@nb.njit(cache=True)
def _raster(px,py,pz,I,W,H,near,zb,tid,b1,b2):
    for t in range(I.shape[0]):
        a,b,c=I[t,0],I[t,1],I[t,2]
        za,zb_,zc=pz[a],pz[b],pz[c]
        if za<near or zb_<near or zc<near: continue
        xa,ya,xb,yb,xc,yc=px[a],py[a],px[b],py[b],px[c],py[c]
        if not (np.isfinite(xa) and np.isfinite(xb) and np.isfinite(xc)): continue
        x0=int(np.floor(min(xa,xb,xc))); x1=int(np.ceil(max(xa,xb,xc))); y0=int(np.floor(min(ya,yb,yc))); y1=int(np.ceil(max(ya,yb,yc)))
        if x1<0 or y1<0 or x0>=W or y0>=H: continue
        x0=max(x0,0); y0=max(y0,0); x1=min(x1,W-1); y1=min(y1,H-1)
        A=(xb-xa)*(yc-ya)-(xc-xa)*(yb-ya)
        if abs(A)<1e-12: continue
        iA=1.0/A; ia,ib,ic=1/za,1/zb_,1/zc
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                w1=((x-xa)*(yc-ya)-(xc-xa)*(y-ya))*iA; w2=((xb-xa)*(y-ya)-(x-xa)*(yb-ya))*iA; w0=1-w1-w2
                if w0<-1e-6 or w1<-1e-6 or w2<-1e-6: continue
                iz=w0*ia+w1*ib+w2*ic; z=1/iz
                if z<zb[y,x]:
                    zb[y,x]=z; tid[y,x]=t; b1[y,x]=w1*ib*z; b2[y,x]=w2*ic*z
def raster(uv,z,I,W,H,near=0.05):
    zb=np.full((H,W),np.inf,np.float32); tid=np.full((H,W),-1,np.int32); b1=np.zeros((H,W),np.float32); b2=np.zeros((H,W),np.float32)
    _raster(uv[:,0].astype(np.float64),uv[:,1].astype(np.float64),z.astype(np.float64),I,W,H,near,zb,tid,b1,b2); return zb,tid,b1,b2
class Cam:
    def __init__(s,K,R,t,W,H,d=(0,0,0,0,0)): s.K=np.asarray(K,float); s.R=np.asarray(R,float); s.t=np.asarray(t,float).ravel(); s.W=int(W); s.H=int(H); s.d=np.asarray(d,float).ravel(); s.C=-s.R.T@s.t
    def proj(s,X):
        c=X@s.R.T+s.t; z=c[:,2]; zz=np.where(z>1e-6,z,np.nan); x=c[:,0]/zz; y=c[:,1]/zz; r2=x*x+y*y
        k1,k2=s.d[0],s.d[1]; k3=s.d[4] if len(s.d)>4 else 0
        rm=(1.15*np.hypot(s.W,s.H)/2/s.K[0,0])**2; f=1+k1*r2+k2*r2*r2+k3*r2**3
        x=np.where(r2>rm*1.6,np.nan,x); return np.stack([x*f*s.K[0,0]+s.K[0,2],y*f*s.K[1,1]+s.K[1,2]],1),np.where(np.isfinite(zz),z,-1)
    def scaled(s,k): K=s.K.copy(); K[:2]*=k; K[0,2]=(s.K[0,2]+.5)*k-.5; K[1,2]=(s.K[1,2]+.5)*k-.5; return Cam(K,s.R,s.t,round(s.W*k),round(s.H*k),s.d)
    def save(s,f): np.savez(f,K=s.K,R=s.R,t=s.t,W=s.W,H=s.H,d=s.d,C=s.C)
    @staticmethod
    def load(f): q=np.load(f); return Cam(q['K'],q['R'],q['t'],q['W'],q['H'],q['d'])
def look(pos,tgt,fov,W,H,up=(0,1,0)):
    pos=np.array(pos,float); f=np.array(tgt,float)-pos; f/=np.linalg.norm(f); up=np.array(up,float)
    if abs(f@up)>0.995: up=np.array([1.,0,0])
    r=np.cross(f,up); r/=np.linalg.norm(r); d=np.cross(f,r); R=np.stack([r,d,f]); F=H/2/np.tan(np.radians(fov)/2)
    return Cam([[F,0,(W-1)/2],[0,F,(H-1)/2],[0,0,1]],R,-R@pos,W,H)
def shade(cam,P=None,I=None,U=None,T=None,interp=cv2.INTER_LINEAR,near=0.05,want_n=False):
    if P is None: P,I,U=scan(); T=tex()
    uv,z=cam.proj(P); zb,tid,b1,b2=raster(uv,z,I,cam.W,cam.H,near); m=tid>=0; t=np.where(m,tid,0); b0=1-b1-b2
    X=(P[I[t,0]]*b0[...,None]+P[I[t,1]]*b1[...,None]+P[I[t,2]]*b2[...,None]).astype(np.float32); X[~m]=np.nan
    q=U[I[t,0]]*b0[...,None]+U[I[t,1]]*b1[...,None]+U[I[t,2]]*b2[...,None]; h,w=T.shape[:2]
    c=cv2.remap(T,(q[...,0]*w-.5).astype(np.float32),(q[...,1]*h-.5).astype(np.float32),interp,borderMode=cv2.BORDER_REPLICATE); c[~m]=0
    return c,X,tid,zb
def foto(n):
    from PIL import ImageOps
    if ('f',n) not in _c: _c[('f',n)]=np.array(ImageOps.exif_transpose(Image.open(FOTO+n+'.jpg')).convert('RGB'))
    return _c[('f',n)]
def samp(img,u,v,interp=cv2.INTER_LINEAR,border=cv2.BORDER_REPLICATE,val=0):
    # uzun 1B dizi icin remap
    u=np.asarray(u,np.float32).ravel(); v=np.asarray(v,np.float32).ravel(); n=len(u); w=4096; h=(n+w-1)//w; U_=np.full(w*h,-1e6,np.float32); V_=U_.copy(); U_[:n]=np.nan_to_num(u,nan=-1e6); V_[:n]=np.nan_to_num(v,nan=-1e6)
    o=cv2.remap(img,U_.reshape(h,w),V_.reshape(h,w),interp,borderMode=border,borderValue=val); return o.reshape((w*h,)+o.shape[2:])[:n]
def pir(im,n=6):
    p=[im]
    for _ in range(n): p.append(cv2.resize(p[-1],None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA))
    return p
def samp_pir(P_,u,v,ol,interp=cv2.INTER_CUBIC):
    # ol: kaynak piksel / hedef piksel orani; uygun kucultulmus katmandan ornekle
    lev=np.clip(np.floor(np.log2(np.maximum(ol,1))+0.3),0,len(P_)-1).astype(int); o=np.zeros((len(u),3),np.float32)
    for l in np.unique(lev):
        s=lev==l; o[s]=samp(P_[l],(u[s]+.5)/2**l-.5,(v[s]+.5)/2**l-.5,interp)
    return o
