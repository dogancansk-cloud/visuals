import cv2,numpy as np,json,pickle
from PIL import Image; Image.MAX_IMAGE_PIXELS=None
from scipy import ndimage as ndi
from scipy.interpolate import RBFInterpolator
from warp import fw as Kfw
from wv import crop
from dom import *
im=np.array(Image.open('kauffer.webp').convert('L'));bg=cv2.medianBlur(im,41);D=cv2.subtract(bg,im)
# --- Kauffer 1786: çizgiyle kapalı küçük kutular ---
big=cv2.resize(D,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC)
ink=(cv2.GaussianBlur(big,(0,0),.8)>30).astype(np.uint8);ink=cv2.morphologyEx(ink,cv2.MORPH_CLOSE,np.ones((3,3),np.uint8))
n,l,s,c=cv2.connectedComponentsWithStats(1-ink,connectivity=4)
out=[];H0=big.shape
for i in range(1,n):
    x,y,w,h,a=s[i]
    if a<95 or a>9000 or max(w,h)>330: continue
    m=(l[y:y+h,x:x+w]==i).astype(np.uint8);cs,_=cv2.findContours(cv2.copyMakeBorder(m,3,3,3,3,cv2.BORDER_CONSTANT),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    k=max(cs,key=cv2.contourArea);A=cv2.contourArea(k);hu=cv2.contourArea(cv2.convexHull(k))
    if A<70 or A/hu<.6: continue
    (cx,cy),(rw,rh),an=cv2.minAreaRect(k)
    rect=A/max(1,rw*rh)
    pk=cv2.approxPolyDP(k,1.8,True).reshape(-1,2)-3+[x,y]
    out.append([pk/2.,A/4*1.68,rect,(rw/2*1.3,rh/2*1.3)])
print('K kutu',len(out))
P=np.vstack([o[0] for o in out]);W=[]
for i in range(0,len(P),20000): W.append(Kfw(P[i:i+20000]))
W=np.vstack(W);j=0;K=[]
for o in out: K.append(dict(p=W[j:j+len(o[0])].round(1).tolist(),a=round(o[1]),r=round(o[2],2),wh=[round(v,1) for v in o[3]]));j+=len(o[0])
pickle.dump(K,open('gen/kbox.pkl','wb'))
c=cv2.cvtColor(cv2.imread('kw.png',0),cv2.COLOR_GRAY2BGR)
for o in K:
    col=(0,150,0) if o['r']>.7 else (0,120,255);cv2.fillPoly(c,[((np.array(o['p'])-[-6300,-3900])/2).round().astype(np.int32)],col)
crop(-1300,-1900,2200,2000,'k1.png',1500,c);crop(-5000,-3500,2400,2000,'k2.png',1500,c)
# --- Boğaz paftası: siyah lekeler ---
from bos import bw,fw,G
adj=[((430,1450),(425,1490)),((700,1325),(668,1305)),((640,870),(675,870)),((615,1010),(650,985)),((920,935),(945,930)),((205,1620),(210,1622)),((345,1535),(350,1535)),((250,1265),(250,1265)),((1010,300),(1010,300)),((1175,310),(1175,310)),((985,560),(985,560)),((1010,690),(1010,690)),((800,540),(800,540)),((832,690),(832,690)),((540,1135),(540,1135)),((380,1195),(380,1195)),((1300,900),(1300,900)),((300,400),(300,400))]
a=np.array([p for p,_ in adj],float);b=np.array([q for _,q in adj],float);sh=RBFInterpolator(a,b,kernel='thin_plate_spline',smoothing=5,degree=1)
V={'Rumeli Hisarı':[(945,180),(1015,170),(1030,240),(1005,345),(985,335),(962,250)],'RH kıyı':[(850,440),(960,410),(970,428),(850,464)],'Baltalimanı':[(960,30),(1003,40),(1035,180),(1005,185),(975,110)],
'Bebek':[(712,472),(800,455),(815,480),(802,540),(712,522)],'Bebek mahzen':[(765,555),(795,550),(815,640),(772,650)],'Arnavutköy':[(700,640),(830,650),(835,692),(760,745),(700,770),(720,690)],
'Kuruçeşme':[(605,800),(700,745),(690,800),(645,900),(612,990),(608,1066),(580,1066),(598,930),(600,860)],'Ortaköy':[(425,1005),(500,990),(572,1000),(560,1080),(600,1080),(540,1152),(410,1185),(370,1160),(430,1070)],
'Yeni Mahalle':[(240,1185),(340,1120),(495,1150),(300,1245),(200,1236)],'Kanlıca':[(1160,0),(1235,0),(1218,105),(1175,97)],'AH kıyı':[(1160,110),(1198,110),(1188,260),(1165,260)],'Anadolu Hisarı':[(1175,255),(1255,270),(1240,360),(1180,392)],
'Göksu':[(1130,440),(1200,445),(1198,520),(1140,515)],'Kandilli':[(985,560),(1110,512),(1090,650),(1030,640),(1000,600)],'Vaniköy':[(955,750),(1012,730),(1012,815),(955,825)],'Çengelköy':[(928,918),(1042,918),(1032,1010),(985,1095),(920,1095),(915,960)],
'Beylerbeyi':[(755,1205),(930,1088),(945,1120),(905,1180),(935,1255),(860,1335),(740,1325),(695,1352),(710,1270)],'İstavroz':[(580,1390),(740,1312),(742,1345),(625,1402),(575,1420)],'Kuzguncuk':[(330,1530),(440,1450),(570,1410),(560,1475),(430,1492),(345,1560)],
'Bulgurlu':[(1128,1600),(1192,1600),(1192,1685),(1128,1685)],'Levend Çiftliği':[(270,230),(345,230),(345,300),(270,300)]}
o=cv2.imread('bosw.png',0);o4=cv2.resize(o,None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC);dk=(o4<92).astype(np.uint8)
B=[]
for nm,pg in V.items():
    m=np.zeros(dk.shape,np.uint8);cv2.fillPoly(m,[(np.array(pg,float)*2.5).round().astype(np.int32)],1);t=cv2.morphologyEx(dk&m,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    cs,_=cv2.findContours(t,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE);k0=len(B)
    for k in cs:
        A=cv2.contourArea(k)*4
        if A<60: continue
        q=cv2.approxPolyDP(k,1.2,True).reshape(-1,2).astype(float)/2.5
        if len(q)<3: continue
        q=sh(q);(cx,cy),(rw,rh),an=cv2.minAreaRect((q*5).astype(np.float32));B.append(dict(p=np.c_[1500+q[:,0]*5,-8400+q[:,1]*5].round(1).tolist(),a=round(A),r=round(A/max(1,rw*rh),2),wh=[round(rw,1),round(rh,1)],v=nm))
    print(nm,len(B)-k0,end=' | ')
pickle.dump(B,open('gen/bbox.pkl','wb'))
