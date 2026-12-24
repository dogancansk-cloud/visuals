import cv2,numpy as np,os
W,H=1080,1920
def load(n,size=(W,H)): return cv2.resize(cv2.imread(f'src/{n}.jpg'),size,interpolation=cv2.INTER_AREA)
def save(n,im,q=84): cv2.imwrite(f'img/{n}.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])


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
def b_dawn(m,lan=True):
    band(m,[(300,1047),(340,1036),(380,1026),(420,1018),(460,1012),(500,1006),(560,1000),(620,996),(680,998),(740,1006),(800,1016),(820,1021)],[(300,1069),(380,1046),(460,1027),(520,1019),(560,1016),(620,1013),(680,1015),(740,1022),(820,1037)])
    band(m,[(300,1104),(380,1082),(440,1069),(500,1058),(560,1051),(620,1046),(680,1047),(740,1052),(820,1066)],[(300,1120),(380,1098),(440,1085),(500,1073),(560,1066),(620,1061),(680,1062),(740,1067),(820,1081)])
    band(m,[(300,1152),(340,1140),(400,1126),(440,1118),(500,1108),(560,1102),(620,1098),(700,1098),(740,1100),(800,1108),(820,1112)],[(300,1240),(560,1190),(820,1220)])
    for p in [(378,402,1040,1138),(500,522,1068,1112),(616,634,1010,1100),(722,738,1062,1104)]: post(m,*p)
def b_dawn2(m):
    b_dawn(m)
    band(m,[(190,1090),(200,1085.5),(220,1076),(240,1067.5),(260,1060),(280,1053),(303,1046)],[(190,1113),(200,1108.5),(220,1099),(240,1090),(260,1082),(280,1075),(303,1068)])
    band(m,[(190,1146),(200,1141.5),(220,1133),(240,1124.5),(260,1116),(280,1108),(303,1099.5)],[(190,1172),(200,1167),(220,1157),(240,1147),(260,1138),(280,1130),(303,1120)])
    band(m,[(190,1204),(200,1199.5),(220,1190.5),(240,1181.5),(260,1172.5),(280,1163),(303,1151)],[(190,1275),(200,1270),(220,1262),(240,1255),(260,1250),(280,1245),(303,1240)])
    post(m,258,282,1132,1176)
front('bridge-dawn-front',load('bridge-dawn'),b_dawn2)
