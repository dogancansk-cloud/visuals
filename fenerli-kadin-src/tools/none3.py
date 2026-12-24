# the rail under the lantern, drawn again from the rail beside it; and the railing layer without the lantern's foot
import cv2,numpy as np,os
W,H=1080,1920
d=cv2.resize(cv2.imread('src/bridge-dawn.jpg'),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
n=cv2.imread('bk/bridge-dawn-none.webp').astype(np.float32); o=n.copy()
# original rail pixels everywhere except right under the lantern
c=np.poly1d(np.polyfit([505,515,522,566,580,600],[1006,1004.6,1003.6,998.6,997.7,996.8],3)); xs=np.arange(517,572)
def col(im,x,y): return cv2.remap(im,np.full((len(y),1),x,np.float32),np.array(y,np.float32)[:,None],cv2.INTER_LINEAR)[:,0]
ys=np.arange(988,1014)
for x in xs:
    f=(x-517)/54; a=col(n,603+(x-543)*.3,ys-c(x)+c(603)); b=col(n,508+(x-543)*.15,ys-c(x)+c(508)); rail=a*f+b*(1-f)
    far=994.4+(x-521)*.055                                   # upper edge of the rail behind
    fr=col(n,510,ys-far+994.6)                               # its colour
    bg=o[988:1014,x]
    w1=np.clip(ys-(c(x)-2.2),0,1)[:,None]; w0=np.clip(ys-(far-1.2),0,1)[:,None]
    o[988:1014,x]=(bg*(1-w0)+fr*w0)*(1-w1)+rail*w1
k=o[985:1016,517:570].copy(); g=cv2.GaussianBlur(o,(0,0),.7); m=np.zeros((H,W),np.float32); m[994:1014,519:568]=1; m=cv2.GaussianBlur(m,(0,0),1.2)[...,None]; o=o*(1-m*.5)+g*m*.5
o=np.clip(o,0,255).astype(np.uint8); cv2.imwrite('work/none3.png',o); cv2.imwrite('img/bridge-dawn-none.webp',o,[cv2.IMWRITE_WEBP_QUALITY,86])
f=cv2.imread('img/bridge-dawn-front.webp',cv2.IMREAD_UNCHANGED) if not os.path.exists('work/dawn_front_a.png') else cv2.imread('work/dawn_front_a.png',cv2.IMREAD_UNCHANGED)
cv2.imwrite('work/dawn_front_a.png',f); f=f.copy(); a=f[...,3]>0; f[...,:3][a]=np.where(np.zeros(1,bool),0,o[a]); cv2.imwrite('work/df.png',f)
from PIL import Image
Image.open('work/df.png').save('img/bridge-dawn-front.webp',quality=86,method=6)
Image.open('work/none3.png').crop((470,960,620,1040)).resize((1050,560),3).save('t/z7.png')
