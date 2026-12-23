# eski sayfadaki penceresiz medrese ve hanların taban çizgisinden, ana haritadaki 'medrese' kurucusuna uygun kayıt üretir -> yapi/ek.json
import numpy as np,cv2,json,math,re
from shapely.geometry import Polygon,Point
s=open('/home/claude/visuals/istanbul3d-v2-src/tools/yapi_patch.py').read();exec(s[s.index('def big(g)'):s.index('def hamam(P)')])
Z=np.load('gen/mon_kalan_eksiz.npz');v,i=Z['v'],Z['i'];cen=v[i].mean(1)
L=[('fatih-m1',-2376,325,'m',8),('fatih-m2',-2416,590,'m',7.5),('fatih-m3',-2535,506,'m',7.5),('fatih-m4',-2413,277,'m',7.5),('fatih-m5',-2501,553,'m',7.5),('m6',-2653,189,'m',7),('m7',-10,1527,'m',6.5),('m8',-2515,145,'m',6),('m9',-1248,702,'m',6),('yenihan',-740,1164,'n',9),('kurkcu',-744,1382,'n',9)]
Y={}
for k,x,z,t,d in L:
    n=np.nonzero(np.hypot(cen[:,0]-x,cen[:,2]-z)<75)[0];o=np.array([x-90,z-90]);w=np.zeros((720,720),np.uint8)
    for q in ((v[i[n]][:,:,[0,2]]-o)*4).round().astype(np.int32): cv2.fillPoly(w,[q],1)
    nl,lb=cv2.connectedComponents(w,connectivity=4);c=lb[200:520,200:520];b=np.bincount(c.ravel(),minlength=nl);b[0]=0;j=b.argmax();m=(lb==j).astype(np.uint8);m=cv2.morphologyEx(m,cv2.MORPH_OPEN,np.ones((9,9)))
    if k=='yenihan': m=cv2.morphologyEx(np.pad(m,60),cv2.MORPH_CLOSE,np.ones((45,45)))[60:-60,60:-60]
    C,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);C=max(C,key=cv2.contourArea);P=cv2.approxPolyDP(C,5,True)[:,0]/4+o;A=Polygon(P).buffer(0)
    R=list(A.minimum_rotated_rectangle.exterior.coords);e=max(((R[1][0]-R[0][0],R[1][1]-R[0][1]),(R[2][0]-R[1][0],R[2][1]-R[1][1])),key=lambda q:math.hypot(*q));l=math.hypot(*e);ux,uz=e[0]/l,e[1]/l;ox=sum(p[0] for p in R[:4])/4;oz=sum(p[1] for p in R[:4])/4
    loc=[[round((a-ox)*ux+(b_-oz)*uz,2),round(-(a-ox)*uz+(b_-oz)*ux,2)] for a,b_ in P];H,N=medrese(loc,d)
    Y[k]=dict(ox=round(ox,2),oz=round(oz,2),ux=round(ux,5),uz=round(uz,5),y0=0,g=[0,0,0,0],P=loc,E=[],w=[P.round(2).tolist()],t=t,s=d,H=H,N=N);print(k,len(P),round(A.area),'avlu',len(H),'kubbe',len(N))
json.dump(Y,open('yapi/ek.json','w'))
