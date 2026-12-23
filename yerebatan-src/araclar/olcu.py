# Tek kareden olcu: sutun araligi 4.87 m bilinen; kamera ve yukseklikler en kucuk kareler ile cozulur.
import numpy as np
from scipy.optimize import least_squares
P=4.87; CX,CY=1080,1920
rod=[378,903,1195,1378,1494,1578,1645,1697]            # gergi cubugu y (goz k = 0..7)
sep={0:(453,1848,1400),1:(677,1637,1400)}              # sutun eksenleri: x sol, x sag, okunan y
base=[2429,2333,2281,2253]                             # sag kaide on yuzu / su cizgisi y
soffit=[72,644,1000,1164]                              # kemer alti tepe noktasi (uzak kenar)
crown=[239,722]                                        # tonoz tepesi (goz ortasi)
def proj(X,Y,Z,f,p):                                   # Y yukari, kamera orijinde, p = yukari egim
    c,s=np.cos(p),np.sin(p); y=Y*c-Z*s; z=Y*s+Z*c
    return CX+f*X/z, CY-f*y/z
def res(v,full=False):
    f,p,d0,x0,hr,hc,hs,hk,hp,aw=v; r=[]
    for k,y in enumerate(rod): r.append(proj(0,hr,d0+k*P,f,p)[1]-y)
    for k,(a,b,y) in sep.items():
        for xx,sx in ((a,-P/2),(b,P/2)):
            # okunan y satirinda sutun ekseninin x'i
            H=np.linspace(-3,8,200); X,Y=proj(x0+sx,H,d0+k*P,f,p); r.append(np.interp(-y,-Y[::-1] if Y[0]<Y[-1] else -Y,X[::-1] if Y[0]<Y[-1] else X)-xx)
    for k,y in enumerate(base): r.append(proj(0,-hc,d0+k*P-hp,f,p)[1]-y)
    for k,y in enumerate(soffit): r.append(proj(0,hs,d0+k*P+aw,f,p)[1]-y)
    for k,y in enumerate(crown): r.append(proj(0,hk,d0+(k+.5)*P,f,p)[1]-y)
    return np.array(r)
v0=[3100,0.03,11,0,5.5,1.8,6.5,7.2,0.6,0.5]
lo=[1500,-.4,5,-2,3,.5,3,4,.3,.3]; hi=[6000,.4,25,2,9,4,10,11,1.1,.75]
s=least_squares(res,v0,bounds=(lo,hi),loss='soft_l1',f_scale=6,x_scale=np.maximum(np.abs(v0),.1))
f,p,d0,x0,hr,hc,hs,hk,hp,aw=s.x
J=s.jac; cov=np.linalg.pinv(J.T@J)*np.mean(res(s.x)**2); e=np.sqrt(np.diag(cov))
print('dikey gorus acisi %.1f derece, egim %.1f derece, ilk sutuna uzaklik %.2f m'%(np.degrees(2*np.arctan(1920/f)),np.degrees(p),d0))
print('kamera sudan %.2f m'%hc)
for n,h,i in (('gergi cubugu',hr,4),('kemer alti',hs,6),('tonoz tepesi',hk,7)): print('%-14s sudan %.2f m (+-%.2f)  | tabandan, su 0.55 m sayilirsa: %.2f m'%(n,h+hc,np.hypot(e[i],e[5]),h+hc+.55))
print('kalan hata px:',np.round(res(s.x),1)); print('kaide yarisi %.2f, kemer yarisi %.2f'%(hp,aw))
