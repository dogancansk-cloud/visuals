# Kauffer haritasını dünya koordinatına büker (düzgünleştirilmiş ince levha eğrisi). warp(px)->dünya, inv(dünya)->px
import numpy as np,sys
from scipy.interpolate import RBFInterpolator
sys.path.insert(0,'/tmp/claude-0/s/707837718503/scratchpad')
from gcp import G
P=np.array([[g[1],g[2]] for g in G],float);W=np.array([[g[3],g[4]] for g in G],float)
fw=RBFInterpolator(P,W,kernel='thin_plate_spline',smoothing=3e5,degree=1)
bw=RBFInterpolator(W,P,kernel='thin_plate_spline',smoothing=3e5,degree=1)
if __name__=='__main__':
    r=np.hypot(*(fw(P)-W).T); print('egri sonrasi hata ortanca %.0f en cok %.0f'%(np.median(r),r.max())); 
    # çapraz doğrulama
    e=[]
    for i in range(len(P)):
        m=np.arange(len(P))!=i; f=RBFInterpolator(P[m],W[m],kernel='thin_plate_spline',smoothing=3e5,degree=1); e.append(np.hypot(*(f(P[i:i+1])-W[i:i+1])[0]))
    print('capraz dogrulama ortanca %.0f'%np.median(e),[(G[i][0],round(e[i])) for i in np.argsort(e)[::-1][:6]])
    import cv2; from PIL import Image; Image.MAX_IMAGE_PIXELS=None
    im=np.array(Image.open('kauffer.webp').convert('L'))
    X0,Z0,X1,Z1,st=-6300,-3900,6500,5800,2
    gx=np.arange(X0,X1,40);gz=np.arange(Z0,Z1,40);mx,mz=np.meshgrid(gx,gz)
    q=bw(np.c_[mx.ravel(),mz.ravel()]).reshape(len(gz),len(gx),2).astype(np.float32)
    w,h=(X1-X0)//st,(Z1-Z0)//st
    ix=(np.arange(w)*st/40).astype(np.float32);iz=(np.arange(h)*st/40).astype(np.float32);a,b=np.meshgrid(ix,iz)
    m1=cv2.remap(q[...,0],a,b,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);m2=cv2.remap(q[...,1],a,b,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    out=cv2.remap(im,m1,m2,cv2.INTER_AREA,borderValue=255); cv2.imwrite('kw.png',out); print(out.shape)
