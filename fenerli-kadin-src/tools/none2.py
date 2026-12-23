import cv2,numpy as np
W,H=1080,1920
d=cv2.resize(cv2.imread('src/bridge-dawn.jpg'),(W,H),interpolation=cv2.INTER_AREA)
old=cv2.imread('img/bridge-dawn-none.webp')
out=d.copy()
base=old.astype(np.float32)
# lift the grey haze left around the spot: a little contrast back
m=np.zeros((H,W),np.float32); cv2.ellipse(m,(542,950),(100,88),0,0,360,1,-1); m[1000:]=0; m=cv2.GaussianBlur(m,(0,0),12)[...,None]
low=cv2.GaussianBlur(base,(0,0),9); tone=np.array([70,56,46],np.float32); hz=np.clip((base-low)*1.5+low*.86+tone*.06,0,255); base=base*(1-m*.8)+hz*m*.8
dx=106; pat=np.roll(d,-dx,1).astype(np.float32); pat=np.roll(pat,-3,0)
mk=np.zeros((H,W),np.float32); mk[880:995,488:592]=1; mk=cv2.GaussianBlur(mk,(0,0),3.2)[...,None]; mk[996:]=0
res=base*(1-mk)+pat*.95*mk
# rails exactly as already rebuilt
rm=np.zeros((H,W),np.float32); rm[994:1016,505:580]=1; rm=cv2.GaussianBlur(rm,(0,0),2)[...,None]
res=(res*(1-rm)+old*rm)
rf=np.zeros((H,W),np.float32); rf[1700:1870,460:640]=1; rf=cv2.GaussianBlur(rf,(0,0),8)[...,None]
res=np.clip(res*(1-rf)+old*rf,0,255).astype(np.uint8)
cv2.imwrite('work/none2.png',res)
cv2.imwrite('t/z2.png',np.hstack([cv2.resize(old[820:1040,400:720],None,fx=2.6,fy=2.6),cv2.resize(res[820:1040,400:720],None,fx=2.6,fy=2.6)]))
