import cv2,numpy as np,json
from skimage.morphology import skeletonize
from wv import crop
X0,Z0,st=-6300,-3900,2
k=cv2.imread('kw.png',0);bg=cv2.medianBlur(k,41);d=cv2.subtract(bg,k)
# yönlü çizgi süzgeci: uzun düz mürekkep parçaları kalsın, harf ve tarama gölgesi düşsün
ink=(d>20).astype(np.uint8)
n,l,s,_=cv2.connectedComponentsWithStats(ink,connectivity=8)
keep=np.zeros(n,bool);keep[1:]=np.maximum(s[1:,2],s[1:,3])>22
L=keep[l].astype(np.uint8)
lin=np.zeros_like(L)
for a in range(0,180,9):
    m=np.zeros((17,17),np.uint8);c=8;dx,dy=np.cos(np.radians(a))*8,np.sin(np.radians(a))*8
    cv2.line(m,(round(c-dx),round(c-dy)),(round(c+dx),round(c+dy)),1,1); 
    r=cv2.filter2D(ink,cv2.CV_16S,m); lin|=((r>=m.sum()-2)&(ink>0)).astype(np.uint8)
E=lambda r:cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
band=cv2.morphologyEx(lin,cv2.MORPH_CLOSE,E(4))
band=cv2.morphologyEx(band,cv2.MORPH_OPEN,E(2))
fat=cv2.dilate(cv2.morphologyEx(band,cv2.MORPH_OPEN,E(7)),E(3))
band[fat>0]=0
n,l,s,_=cv2.connectedComponentsWithStats(band,connectivity=8)
keep=np.zeros(n,bool);keep[1:]=np.maximum(s[1:,2],s[1:,3])>35;band=keep[l].astype(np.uint8)
np.save('band.npy',band);np.save('lin.npy',lin)
sk=skeletonize(band>0);print('iskelet m',sk.sum()*st)
c=cv2.cvtColor(k,cv2.COLOR_GRAY2BGR);c[band>0]=(c[band>0]*0.35+np.array([0,120,255])*0.65).astype(np.uint8);c[cv2.dilate(sk.astype(np.uint8),E(1))>0]=(0,0,220)
crop(-4800,-900,2400,2400,'s1.png',1500,c);crop(2300,-600,2200,2000,'s2.png',1500,c);crop(-1500,400,2000,2000,'s3.png',1500,c)
