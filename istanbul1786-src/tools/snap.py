import cv2,numpy as np,json
from skimage.graph import route_through_array
from lines import *
X0,Z0,st=-6300,-3900,2
k=cv2.imread('kw.png',0);bg=cv2.medianBlur(k,31);d=np.clip(cv2.subtract(bg,k).astype(float),0,60)/60
cost=1+14*(1-np.clip(d*1.6,0,1))
def snap(P,wmax=26,tol=60):
    Q=[]
    for (x,z) in P:   # noktayı en koyu yakın piksele çek
        a,b=(x-X0)/st,(z-Z0)/st;r=8;a0,b0=int(a)-r,int(b)-r
        if b0<0 or a0<0 or b0+2*r>=k.shape[0] or a0+2*r>=k.shape[1]: Q.append((a,b));continue
        w=d[b0:b0+2*r+1,a0:a0+2*r+1]-np.hypot(*np.mgrid[-r:r+1,-r:r+1])*0.05;j,i=np.unravel_index(w.argmax(),w.shape);Q.append((a0+i,b0+j))
    out=[]
    for (a,b),(c,e) in zip(Q,Q[1:]):
        m=25;x0,x1=int(min(a,c))-m,int(max(a,c))+m;y0,y1=int(min(b,e))-m,int(max(b,e))+m
        x0,y0=max(0,x0),max(0,y0);x1,y1=min(k.shape[1]-1,x1),min(k.shape[0]-1,y1)
        yy,xx=np.mgrid[y0:y1+1,x0:x1+1];L=np.hypot(c-a,e-b)+1e-6
        dist=abs((c-a)*(yy-b)-(e-b)*(xx-a))/L
        cc=cost[y0:y1+1,x0:x1+1]*(1+(dist/wmax)**2)
        if not(0<=b-y0<=y1-y0 and 0<=a-x0<=x1-x0 and 0<=e-y0<=y1-y0 and 0<=c-x0<=x1-x0): out+= [(a,b),(c,e)];continue
        p,_=route_through_array(cc,(int(b-y0),int(a-x0)),(int(e-y0),int(c-x0)),fully_connected=True,geometric=True)
        out+=[(x0+q[1],y0+q[0]) for q in p]
    o=cv2.approxPolyDP(np.array(out,np.float32).reshape(-1,1,2),1.2,False).reshape(-1,2)
    return [[round(float(a)*st+X0,1),round(float(b)*st+Z0,1)] for a,b in o]
R={n:snap(globals()[n]) for n in ('SUR_ICI','BEYOGLU','ASYA')}
for n in ('HALIC_SUR','SARAY_SUR','MARMARA_SUR','GALATA_SUR'): R[n]=snap(globals()[n],14)
json.dump(R,open('traced.json','w'));print({a:len(b) for a,b in R.items()})
c=cv2.cvtColor(k,cv2.COLOR_GRAY2BGR)
for n,col in (('SUR_ICI',(220,120,0)),('BEYOGLU',(220,120,0)),('ASYA',(220,120,0)),('HALIC_SUR',(0,0,230)),('SARAY_SUR',(0,140,230)),('MARMARA_SUR',(0,0,230)),('GALATA_SUR',(200,0,200))):
    cv2.polylines(c,[np.array([((x-X0)/st,(z-Z0)/st) for x,z in R[n]]).round().astype(np.int32)],False,col,3)
cv2.imwrite('tr.png',c)
from wv import crop
crop(-4000,-3600,3400,3400,'t1.png',1500,c);crop(-1500,-900,2500,3400,'t2.png',1500,c);crop(-5000,1300,3600,2800,'t3.png',1500,c)
cv2.imwrite('t0.png',cv2.resize(c,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA))
