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
def b_old(m):
    band(m,[(300,1032),(340,1017),(380,1003),(420,992),(460,984),(500,979),(540,975),(600,972),(660,973),(720,979),(780,989),(820,999)],[(300,1049),(340,1035),(380,1023),(420,1012),(460,1003),(500,996),(540,990),(600,986),(660,987),(720,993),(780,1004),(820,1015)])
    band(m,[(300,1079),(380,1052),(440,1038),(490,1029),(560,1020),(620,1016),(700,1020),(780,1031),(820,1041)],[(300,1094),(380,1067),(440,1052),(490,1042),(560,1032),(620,1028),(700,1032),(780,1044),(820,1055)])
    band(m,[(300,1126),(380,1100),(440,1082),(500,1070),(560,1062),(620,1058),(680,1059),(740,1064),(800,1075),(820,1080)],[(300,1210),(560,1150),(820,1180)])
    for p in [(368,390,1018,1102),(434,453,1045,1085),(494,514,988,1072),(556,574,1025,1064),(614,633,982,1062),(676,688,1022,1062),(726,744,988,1068),(780,795,1035,1075)]: post(m,*p)
def b_can(m):
    b_old(m); m[:,774*SS:]=0; m[1100*SS:,:]=0 if False else m[1100*SS:,:]
front('canal-front',load2('canal'),b_can)
