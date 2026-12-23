# Fotograflardan duzlestirilmis dokular: perspektif duzeltme + isigi ayiklama (dusuk frekans bolme)
import cv2, numpy as np
from PIL import Image, ImageOps
F='../foto/'; T='../tex/'
def oku(n): return cv2.cvtColor(np.array(ImageOps.exif_transpose(Image.open(F+n+'.jpg')).convert('RGB')),cv2.COLOR_RGB2BGR)
def duz(im,q,w,h): return cv2.warpPerspective(im,cv2.getPerspectiveTransform(np.float32(q),np.float32([[0,0],[w,0],[w,h],[0,h]])),(w,h),flags=cv2.INTER_AREA)
def isiksiz(a,s,hedef,doy=1.0):
    a=a.astype(np.float32)/255; g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY); lo=cv2.GaussianBlur(g,(0,0),s,borderType=cv2.BORDER_REFLECT)+.02
    o=a/lo[...,None]; m=o.reshape(-1,3).mean(0); gr=o.mean(2,keepdims=True); o=gr+(o-gr)*doy
    o=o/o.reshape(-1,3).mean(0)*np.float32(hedef[::-1]); return np.clip(o*255,0,255).astype(np.uint8)
def doseme(a,b=48,ex=True,ey=True):   # kenarlari kaynastirip dikissiz yapar
    a=a.astype(np.float32)
    if ex:
        w=a.shape[1]-b; r=np.linspace(0,1,b)[None,:,None]; o=a[:,:w].copy(); o[:,:b]=a[:,:b]*r+a[:,w:w+b]*(1-r); a=o
    if ey:
        h=a.shape[0]-b; r=np.linspace(0,1,b)[:,None,None]; o=a[:h].copy(); o[:b]=a[:b]*r+a[h:h+b]*(1-r); a=o
    return a.astype(np.uint8)
yaz=lambda n,a,q=88: cv2.imwrite(T+n+'.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,q])
t=oku('tonoz'); print('tonoz',t.shape)
yaz('tonoz',cv2.resize(isiksiz(duz(t,[(395,655),(1262,618),(1212,1512),(362,1492)],1024,1024),70,(.52,.40,.33),1.5),(1024,1024)))
yaz('kemer',cv2.resize(doseme(isiksiz(duz(t,[(300,392),(1312,392),(1290,590),(370,618)],1120,512),45,(.50,.38,.32),1.5),64,True,False),(1024,512)))
z=oku('zemin'); print('zemin',z.shape)
yaz('zemin_ham',duz(z,[(420,1560),(1180,1560),(1640,2030),(0,2030)],1024,1024))
s=oku('sutun'); print('sutun',s.shape); yaz('sutun_ham',s[1000:2000,2230:2670]); yaz('sutun2_ham',s[250:1700,920:1130])
d=oku('duvar'); print('duvar',d.shape); yaz('duvar_ham',d[0:1650,1330:1650])
v=oku('siva'); print('siva',v.shape); yaz('siva_ham',v[200:480,510:655])
yaz('goz_ham',oku('goz'))
W=[]
for n in ('tonoz','kemer','zemin_ham','sutun_ham','sutun2_ham','duvar_ham','siva_ham'):
    a=cv2.imread(T+n+'.jpg'); a=cv2.resize(a,(int(a.shape[1]*420/a.shape[0]),420)); cv2.putText(a,n,(5,20),0,.6,(0,255,255),2); W.append(a)
cv2.imwrite('doku_levha.jpg',np.hstack(W)); print(np.hstack(W).shape)
