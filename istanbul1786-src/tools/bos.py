import numpy as np,cv2
from scipy.interpolate import RBFInterpolator
from PIL import Image
from dom import *
G=[('Kiz',1935,1505,2108,265),('Sarayb',2020,1795,600,590),('Ayasofya',2203,1903,82,1655),('Ortakoy',1388,1120,4025,-2623),('Defterdar',1372,1028,4530,-2900),('Akinti',1025,842,5600,-4960),
('Kandilli',905,690,6440,-5560),('RHisar',685,688,6479,-6789),('AHisar',735,497,7370,-6480),('BebekKoy',812,848,5500,-5990),('UskIsk',1832,1362,3000,-390),('GalataK',1847,2005,-402,-236),('YeniCami',2050,2020,-580,727)]
P=np.array([g[1:3] for g in G],float);W=np.array([g[3:] for g in G],float);A=np.c_[P,np.ones(len(P))]
C,_,_,_=np.linalg.lstsq(A,W,rcond=None);r=A@C-W
print('m/px',np.sqrt(abs(np.linalg.det(C[:2]))));[print(g[0],d.round()) for g,d in zip(G,r)]
fw=RBFInterpolator(P,W,kernel='thin_plate_spline',smoothing=2e4,degree=1);bw=RBFInterpolator(W,P,kernel='thin_plate_spline',smoothing=2e4,degree=1)
if __name__=='__main__':
    im=np.array(Image.open('raw/bos.webp').convert('L'));x0,z0,x1,z1,st=1500,-8400,8900,600,4
    gx=np.arange(x0,x1,80);gz=np.arange(z0,z1,80);mx,mz=np.meshgrid(gx,gz);q=bw(np.c_[mx.ravel(),mz.ravel()]).reshape(len(gz),len(gx),2).astype(np.float32)
    w,h=(x1-x0)//st,(z1-z0)//st;a,b=np.meshgrid((np.arange(w)*st/80).astype(np.float32),(np.arange(h)*st/80).astype(np.float32))
    o=cv2.remap(im,cv2.remap(q[...,0],a,b,1,borderMode=1),cv2.remap(q[...,1],a,b,1,borderMode=1),cv2.INTER_LINEAR,borderValue=255);cv2.imwrite('bosw.png',o)
    c=cv2.cvtColor(o,cv2.COLOR_GRAY2BGR);sea=np.load('gen/sea2.npy').astype(np.uint8);s=sea[int((z0-Z0)/2):int((z1-Z0)/2):2,int((x0-X0)/2):int((x1-X0)/2):2][:h,:w]
    e=cv2.Canny(s*255,50,150);c[cv2.dilate(e,np.ones((3,3)))>0]=(0,0,255);cv2.imwrite('bosov.png',cv2.resize(c,None,fx=.8,fy=.8,interpolation=cv2.INTER_AREA))
    