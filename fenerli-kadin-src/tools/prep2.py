import cv2,numpy as np,os
W,H=1080,1920
def load(n,size=(W,H)): return cv2.resize(cv2.imread(f'src/{n}.jpg'),size,interpolation=cv2.INTER_AREA)
def save(n,im,q=84): cv2.imwrite(f'img/{n}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])
os.makedirs('img',exist_ok=True)
for f in os.listdir('img'): os.chmod('img/'+f,0o644)
def feather(shape,fn,blur):
    m=np.zeros(shape[:2],np.float32); fn(m); 
    return cv2.GaussianBlur(m,(0,0),blur) if blur else m
def curve(pts):
    pts=np.array(pts,float); xs=np.arange(pts[0,0],pts[-1,0]+1); 
    c=np.polyfit(pts[:,0],pts[:,1],min(5,len(pts)-1)); return xs,np.polyval(c,xs)
SS=4
def band(m,top,bot):
    xs,a=curve(top); xb,b=curve(bot)
    poly=np.concatenate([np.stack([xs,a],1),np.stack([xb,b],1)[::-1]]); cv2.fillPoly(m,[np.round(poly*SS).astype(np.int32)],255)
def post(m,x0,x1,y0,y1): cv2.rectangle(m,(int(x0*SS),int(y0*SS)),(int(x1*SS),int(y1*SS)),255,-1)
def front(n,im,build):
    m=np.zeros((H*SS,W*SS),np.uint8); build(m); m=cv2.resize(m,(W,H),interpolation=cv2.INTER_AREA)
    out=np.dstack([im,m]); out[m==0]=0
    cv2.imwrite(f'img/{n}.png',out); os.system(f'python3 -I -c "from PIL import Image;Image.open(\'img/{n}.png\').save(\'img/{n}.webp\',quality=84,method=6)"'); os.remove(f'img/{n}.png')
X0,X1=360,790
clip=lambda p:p

def load2(n,size=(W,H)): return cv2.resize(cv2.imread(f'src2/{n}.jpg'),size,interpolation=cv2.INTER_AREA)
can=load2('canal'); save('canal',can)
def b_can(m):
    band(m,[(480,985),(520,978.5),(560,975),(600,973),(640,973),(680,976)],[(480,999),(520,992.5),(560,989),(600,987),(640,986.5),(680,989.5)])
    band(m,[(500,1023),(520,1020),(560,1015.5),(600,1014),(634,1015),(680,1018)],[(500,1039),(520,1035.5),(560,1031.5),(600,1028.5),(640,1027.5),(680,1029.5)])
    band(m,[(480,1069),(514,1064),(560,1059.5),(600,1056),(640,1054.5),(680,1056.5)],[(480,1088),(514,1085),(560,1080),(600,1077),(640,1077),(680,1079)])
    for p in [(555,573,1029,1062),(613.5,634,986,1060),(493,514,992,1070)]: post(m,*p)
front('canal-front',can,b_can)
save('steps',load2('steps')); save('steps-dawn',load2('steps-dawn'))
def b_stool(m):
    for pts in [[(299,1397),(428,1397),(428,1412),(299,1412)],[(485,1397),(603,1397),(603,1412),(485,1412)],[(666,1397),(791,1397),(791,1412),(688,1412),(666,1394)],
      [(306,1408),(324,1408),(310,1578),(294,1578)],[(390,1408),(408,1408),(418,1580),(401,1580)],[(494,1408),(510,1408),(494,1580),(480,1580)],[(578,1408),(594,1408),(607,1580),(591,1580)],[(690,1408),(705,1408),(692,1580),(676,1580)],[(766,1408),(782,1408),(796,1577),(780,1577)],
      [(314,1516),(396,1516),(396,1532),(312,1532)],[(502,1516),(588,1516),(588,1532),(502,1532)],[(698,1516),(777,1516),(777,1532),(698,1532)]]:
        cv2.fillPoly(m,[(np.array(pts)*SS).astype(np.int32)],255)
for n in ['stall-night','stall-dawn']: front(n+'-front',load(n),b_stool)
def b_bar(m):
    for pts in [[(341,1330),(352,1339),(380,1348),(418,1351),(456,1347),(484,1336),(497,1326),(497,1343),(486,1355),(462,1364),(420,1370),(380,1366),(355,1357),(342,1344)],
      [(352,1358),(376,1364),(362,1470),(342,1645),(331,1652),(320,1646),(334,1500)],[(418,1368),(437,1368),(441,1682),(431,1688),(420,1682)],[(465,1362),(484,1356),(514,1600),(497,1608)],
      [(346,1530),(420,1552),(420,1570),(346,1546)],[(440,1549),(492,1523),(496,1539),(440,1566)]]:
        cv2.fillPoly(m,[(np.array(pts)*SS).astype(np.int32)],255)
front('bar-front',load('bar'),b_bar)
# phone pictures
for sheet,box,names in [('photos1',[(49,929),(1003,1883)],['castle','signs','whale','pagoda']),('photos2',[(97,926),(1006,1836)],['arcade','ceiling','ceiling2','mirror'])]:
    im=cv2.imread(f'src2/{sheet}.jpg'); k=im.shape[0]/1932
    for i,n in enumerate(names):
        (x0,x1),(y0,y1)=box[i%2],box[i//2]; c=im[int(y0*k)+9:int(y1*k)-9,int(x0*k)+9:int(x1*k)-9]
        cv2.imwrite(f'img/ph-{n}.webp',cv2.resize(c,(760,760),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,82])
