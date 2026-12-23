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
# --- midnight
mid=load('bridge-midnight')
# LIFT: open the shadows so the bridge reads on a phone
mid=np.clip(255*(mid/255.0)**.74*np.array([1.06,1.0,.96]),0,255).astype(np.uint8); save('bridge-midnight',mid)
def b_mid(m):
    band(m,[(300,1058),(360,1036),(420,1018),(480,1007),(540,1000),(600,997),(660,998),(720,1005),(780,1020),(820,1032)],[(300,1074),(360,1052),(420,1033),(480,1020),(540,1012),(600,1009),(660,1012),(720,1021),(780,1037),(820,1049)])
    band(m,[(300,1096),(360,1071),(440,1050),(530,1030),(620,1026),(700,1030),(780,1048),(820,1060)],[(300,1108),(360,1083),(440,1062),(530,1041),(620,1037),(700,1040),(780,1060),(820,1072)])
    band(m,[(300,1122),(340,1104),(440,1076),(480,1067),(540,1060),(600,1056),(660,1057),(720,1064),(780,1077),(820,1088)],[(300,1200),(560,1130),(820,1190)])
    for p in [(345,361,1048,1105),(438,454,1015,1080),(530,543,1008,1062),(615,631,1005,1060),(699,712,1014,1066),(776,789,1030,1080)]: post(m,*p)
front('bridge-midnight-front',mid,b_mid)
# --- old
old=load('bridge-old'); save('bridge-old',old)
def b_old(m):
    band(m,[(300,1032),(340,1017),(380,1003),(420,992),(460,984),(500,979),(540,975),(600,972),(660,973),(720,979),(780,989),(820,999)],[(300,1049),(340,1035),(380,1023),(420,1012),(460,1003),(500,996),(540,990),(600,986),(660,987),(720,993),(780,1004),(820,1015)])
    band(m,[(300,1079),(380,1052),(440,1038),(490,1029),(560,1020),(620,1016),(700,1020),(780,1031),(820,1041)],[(300,1094),(380,1067),(440,1052),(490,1042),(560,1032),(620,1028),(700,1032),(780,1044),(820,1055)])
    band(m,[(300,1126),(380,1100),(440,1082),(500,1070),(560,1062),(620,1058),(680,1059),(740,1064),(800,1075),(820,1080)],[(300,1210),(560,1150),(820,1180)])
    for p in [(368,390,1018,1102),(434,453,1045,1085),(494,514,988,1072),(556,574,1025,1064),(614,633,982,1062),(676,688,1022,1062),(726,744,988,1068),(780,795,1035,1075)]: post(m,*p)
front('bridge-old-front',old,b_old)
# --- dawn: lit (as sent), out (flame gone), none (lantern not placed yet)
dawn=load('bridge-dawn'); save('bridge-dawn',dawn)
def b_dawn(m,lan=True):
    band(m,[(300,1047),(340,1036),(380,1026),(420,1018),(460,1012),(500,1006),(560,1000),(620,996),(680,998),(740,1006),(800,1016),(820,1021)],[(300,1069),(380,1046),(460,1027),(520,1019),(560,1016),(620,1013),(680,1015),(740,1022),(820,1037)])
    band(m,[(300,1104),(380,1082),(440,1069),(500,1058),(560,1051),(620,1046),(680,1047),(740,1052),(820,1066)],[(300,1120),(380,1098),(440,1085),(500,1073),(560,1066),(620,1061),(680,1062),(740,1067),(820,1081)])
    band(m,[(300,1152),(340,1140),(400,1126),(440,1118),(500,1108),(560,1102),(620,1098),(700,1098),(740,1100),(800,1108),(820,1112)],[(300,1240),(560,1190),(820,1220)])
    for p in [(378,402,1040,1138),(500,522,1068,1112),(616,634,1010,1100),(722,738,1062,1104)]: post(m,*p)
front('bridge-dawn-front',dawn,b_dawn)
hsv=cv2.cvtColor(dawn,cv2.COLOR_BGR2HSV).astype(np.float32)
# lantern out: dim + cool the paper, kill the halo and the reflection
lan=feather(dawn.shape,lambda m:(cv2.ellipse(m,(542,952),(39,41),0,0,360,1,-1)),1.2)
halo=feather(dawn.shape,lambda m:(cv2.ellipse(m,(542,952),(75,72),0,0,360,1,-1)),16)*(1-lan)
out=dawn.astype(np.float32)
paper=out*np.array([.80,.72,.66],np.float32)+np.array([20,14,8],np.float32)
out=out*(1-lan[...,None])+paper*lan[...,None]
g=cv2.cvtColor(dawn,cv2.COLOR_BGR2GRAY).astype(np.float32)[...,None]; cool=np.minimum(g,95)*np.array([1.04,.86,.72],np.float32)
out=out*(1-.75*halo[...,None])+cool*(.75*halo[...,None])
r=dawn[1735:1840,490:610].copy(); warm=((r[...,2].astype(int)-r[...,0].astype(int))>-5).astype(np.uint8)*255; warm=cv2.dilate(warm,np.ones((7,7),np.uint8))
rm=np.zeros(dawn.shape[:2],np.uint8); rm[1735:1840,490:610]=warm
out=cv2.inpaint(np.clip(out,0,255).astype(np.uint8),rm,5,cv2.INPAINT_TELEA); save('bridge-dawn-out',out)
# no lantern: borrow the houses just beside it
none=out.copy(); src=none[880:1004,590:690].copy()
m=np.zeros(dawn.shape[:2],np.uint8); cv2.ellipse(m,(542,950),(43,46),0,0,360,255,-1); cv2.rectangle(m,(522,890),(562,1002),255,-1)
patch=none.copy(); patch[880:1004,492:592]=src
mf=cv2.GaussianBlur(m,(0,0),2.5).astype(np.float32)[...,None]/255
none=(none*(1-mf)+patch*mf).astype(np.uint8)
# rebuild the two rails that ran behind the lantern foot
fix=np.zeros_like(m); cv2.rectangle(fix,(520,990),(566,1004),255,-1)
rail=dawn.copy(); rail[985:1012,515:570]=dawn[985-1:1012-1,570:625]
ff=cv2.GaussianBlur(fix,(0,0),1.5).astype(np.float32)[...,None]/255
none=(none*(1-ff)+rail*ff).astype(np.uint8); save('bridge-dawn-none',none)
for n in ['stall-night','stall-dawn','garden','garden-lit','lot','bar','room-day','room-night']: save(n,load(n))
save('alley',load('alley',(2000,1598)))
# stools in front of legs
def b_stool(m):
    for pts in [[(300,1398),(330,1370),(428,1371),(426,1390),(408,1410),(299,1410)],[(486,1400),(494,1372),(594,1371),(602,1398),(602,1410),(485,1410)],[(665,1372),(761,1370),(791,1396),(790,1408),(688,1410),(666,1392)],
      [(306,1408),(324,1408),(310,1578),(294,1578)],[(390,1408),(408,1408),(418,1580),(401,1580)],[(494,1408),(510,1408),(494,1580),(480,1580)],[(578,1408),(594,1408),(607,1580),(591,1580)],[(690,1408),(705,1408),(692,1580),(676,1580)],[(766,1408),(782,1408),(796,1577),(780,1577)],
      [(314,1516),(396,1516),(396,1532),(312,1532)],[(502,1516),(588,1516),(588,1532),(502,1532)],[(698,1516),(777,1516),(777,1532),(698,1532)]]:
        cv2.fillPoly(m,[(np.array(pts)*SS).astype(np.int32)],255)
for n in ['stall-night','stall-dawn']: front(n+'-front',load(n),b_stool)
# --- canal: calmer, closer to the new palette
def grade(im,sat,val,tint):
    h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV).astype(np.float32); blue=((h[...,0]>85)&(h[...,0]<135)).astype(np.float32); blue=cv2.GaussianBlur(blue,(0,0),2)
    h[...,1]*=1-(1-sat)*blue; h[...,2]*=1-(1-val)*blue; o=cv2.cvtColor(np.clip(h,0,255).astype(np.uint8),cv2.COLOR_HSV2BGR).astype(np.float32)
    t=np.array(tint,np.float32); return np.clip(o*(1-blue[...,None])+o*t*blue[...,None],0,255).astype(np.uint8)
can=grade(load('canal'),.74,.90,(1,1.02,1.04)); save('canal',can)
def b_can(m):
    band(m,[(300,1091),(400,1082),(554,1079),(700,1084),(820,1095)],[(300,1102),(400,1093),(554,1090),(700,1095),(820,1107)])
    band(m,[(300,1120),(400,1115),(554,1112),(700,1116),(820,1128)],[(300,1130),(400,1124),(554,1121),(700,1126),(820,1139)])
    band(m,[(300,1150),(400,1144),(554,1141),(700,1146),(820,1158)],[(300,1240),(554,1230),(820,1240)])
    for x,y in [(374,1118),(554,1114),(732,1121)]:
        cv2.ellipse(m,(x*SS,y*SS),(18*SS,21*SS),0,0,360,255,-1); post(m,x-6,x+6,1085,1165)
    for x in (322,450,644): post(m,x-4,x+4,1118,1150)
front('canal-front',can,b_can)
# --- steps: the second lantern was floating on the water. Lift it out; it goes between the two of them.
st=load('steps'); 
lm=np.zeros(st.shape[:2],np.uint8); cv2.fillPoly(lm,[np.array([(425,1388),(443,1386),(444,1370),(470,1370),(471,1386),(488,1388),(496,1404),(496,1520),(494,1540),(420,1540),(418,1520),(419,1404)])],255)
al=cv2.GaussianBlur(lm,(0,0),.8); cut=np.dstack([st,al])[1364:1546,412:502]; cv2.imwrite('work/lan.png',cut)
edge=np.zeros(st.shape[:2],np.uint8); cv2.fillPoly(edge,[np.array([(0,1340),(352,1340),(374,1365),(386,1405),(390,1450),(404,1470),(404,1512),(416,1530),(422,1552),(0,1552)])],255)
gl=feather(st.shape,lambda m:cv2.ellipse(m,(462,1452),(95,150),0,0,360,1,-1),30); gl[cv2.GaussianBlur(edge,(0,0),1)>90]=0
sm=cv2.GaussianBlur(st,(0,0),25).astype(np.float32); far=sm[1364:1560,600:760].mean((0,1))
tex=st[1230:1580,600:860].astype(np.float32); tex=tex-cv2.GaussianBlur(tex,(0,0),14)+far*np.array([.98,.98,1.0],np.float32)
w=st.astype(np.float32).copy(); w[1230:1580,340:600]=tex
hard=cv2.dilate(lm,np.ones((17,17),np.uint8)).astype(np.float32)/255; hard[edge>0]=0; hard=cv2.GaussianBlur(hard,(0,0),2.5); hard[edge>0]=0
low=np.clip((np.arange(st.shape[0])-1532)/22,0,1)[:,None]; mix=np.maximum(gl,hard)*(1-low); mix=np.clip(mix,0,1)
st2=(st*(1-mix[...,None])+w*mix[...,None]).clip(0,255).astype(np.uint8)
um=np.zeros(st.shape[:2],np.uint8); cv2.fillPoly(um,[np.array([(96,1160),(112,1143),(138,1143),(152,1160),(160,1246),(158,1268),(88,1268),(90,1240)])],255); um=cv2.dilate(um,np.ones((5,5),np.uint8))
w=st2.copy()
pm=np.zeros(st.shape[:2],np.uint8); pm[1136:1204,86:160]=255
cl=cv2.seamlessClone(st2[1070:1160,30:120].copy(),st2,np.full((90,90),255,np.uint8),(124,1162),cv2.NORMAL_CLONE); w[1125:1207,80:172]=cl[1125:1207,80:172]
L0=cv2.blur(st2,(9,1))[1207:1275,80:84].mean(1); R0=cv2.blur(st2,(9,1))[1207:1275,170:174].mean(1); tt=np.linspace(0,1,92)[None,:,None]
w[1207:1275,80:172]=(L0[:,None]*(1-tt)+R0[:,None]*tt+np.random.default_rng(1).normal(0,4,(68,92,1))).clip(0,255).astype(np.uint8)
uf=cv2.GaussianBlur(um,(0,0),1.6).astype(np.float32)[...,None]/255
warmth=feather(st.shape,lambda m:cv2.ellipse(m,(125,1215),(80,70),0,0,360,1,-1),24)[...,None]*.12
w[1202:1208,84:160]=(16,18,24)
st2=(st2*(1-uf)+w*uf); st2=(st2*(1-warmth*uf)+np.array([70,150,225],np.float32)*warmth*uf).clip(0,255).astype(np.uint8)
save('steps',grade(st2,.8,.95,(1,1,1.02))); cv2.imwrite('work/steps.png',st2); cv2.imwrite('work/dawn_out.png',out); cv2.imwrite('work/dawn_none.png',none)
os.system('python3 -I -c "from PIL import Image;Image.open(\'work/lan.png\').save(\'img/lantern.webp\',quality=88)"')
for f in ('canal.jpg','steps.jpg','alley.jpg'):
    if os.path.exists('img/'+f): os.remove('img/'+f)
