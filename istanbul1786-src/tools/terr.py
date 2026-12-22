import numpy as np,json,base64
from scipy import ndimage as ndi
from dom import *
LON0,LAT0,KX,KZ=28.979,41.0235,84034.,110574.
d=np.load('raw/dem.npz');H=d['h'].astype(np.float32)/10;lt,ll,dd=float(d['lat_top']),float(d['lon_left']),float(d['d'])
# DSM: bugünkü bina kabarıklığını bastır (alçak değer süzgeci + yumuşatma)
H=ndi.gaussian_filter(ndi.minimum_filter(ndi.minimum_filter(H,size=3),footprint=np.array([[0,1,0],[1,1,1],[0,1,0]])),2.0)
S2=np.load('gen/sea2.npy');sea=S2[::2,::2][:MH,:MW]
gx=X0+np.arange(NX)*STEP;gz=Z0+np.arange(NZ)*STEP;GX,GZ=np.meshgrid(gx,gz)
T=ndi.map_coordinates(H,[(lt-(LAT0-GZ/KZ))/dd-.5,(LON0+GX/KX-ll)/dd-.5],order=1,mode='nearest')
# eski 1786 sayfasının düzeltilmiş arazisi (5 m ızgara, 33,2 m deniz üstü referans) çekirdekte kullanılır
k=json.load(open('k.json'));t=k['terrain'];a=np.frombuffer(base64.b64decode(t['b64']),'<i2').reshape(t['ny'],t['nx']).astype(np.float32)/100+33.2
print({q:t[q] for q in t if q!='b64'},a.min(),a.max())
a=ndi.gaussian_filter(a,1.2)
E=(GX/KX+LON0-28.978)*84013;N=((LAT0-GZ/KZ)-41.0075)*111050
fx=(E-t['e0'])/t['st'];fy=(N-t['n0'])/t['st'];ins=np.minimum.reduce([fx,fy,t['nx']-1-fx,t['ny']-1-fy])*t['st']
w=np.clip(ins/160,0,1);O=ndi.map_coordinates(a,[np.clip(fy,0,t['ny']-1),np.clip(fx,0,t['nx']-1)],order=1)
print('fark ortanca',np.median((O-T)[w>=1]),'p10/p90',np.percentile((O-T)[w>=1],[10,90]))
T=T*(1-w)+O*w
dist=ndi.distance_transform_edt(~sea)*PX;ds=ndi.distance_transform_edt(sea)*PX
ix=np.clip(((GX-X0)/PX).astype(int),0,MW-1);iz=np.clip(((GZ-Z0)/PX).astype(int),0,MH-1);vd=dist[iz,ix];vs=ds[iz,ix]
T=np.maximum(T,1.6);T=np.minimum(T,1.5+vd*0.14+np.maximum(0,T-1.5)*np.clip(vd/200,0,1))
T=np.where(vs>0,np.where(vs>26,-3.,-0.8),np.where(vd<14,1.1,T))
T=np.round(T*10).astype(np.int16);open('gen/terrain.bin','wb').write(T.tobytes());np.save('gen/T.npy',T);print(T.shape,T.min()/10,T.max()/10)
