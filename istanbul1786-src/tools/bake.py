import numpy as np,json,pickle,math,struct,cv2,base64,os,glob
from scipy import ndimage as ndi
from dom import *;from ground import ground;from geo import *;from zones import CEM,BOSTAN,VINE,WOOD as KORU,FIELD
OUT='site/data/';rng=np.random.default_rng(7);Cx=pickle.load(open('gen/city.pkl','rb'));occ=np.load('gen/occ.npy')
# ---------- anıtlar ----------
G=Geo();LAB=[]
def base(x,z,w,l,a):
    u=np.linspace(-.5,.5,5);U,V=np.meshgrid(u*l,u*w);return float(np.median(ground(x+U*math.cos(a)-V*math.sin(a),z+U*math.sin(a)+V*math.cos(a))))
FORT=(208,196,170)
def tower(g,x,z,r,H,y,col=FORT,cap=None,seg=16,h2=0):
    g.frame(x,z,y,0);g.ring(0,0,[(r*1.02,-6),(r,H),(r+.5,H),(r+.5,H+1.6),(r-.9,H+1.6),(r-.9,H)],seg,col);g.ring(0,0,[(r,H+.1),(0,H+.1)],seg,(186,174,148))
    if h2: g.cyl(0,0,r*.55,H,H+h2,col,12,(186,174,148))
    if cap: g.ring(0,0,[(r+.6,H+1.6),(0,H+1.6+cap)],seg,LEAD)
def curtain(g,P,H,t,col=FORT):
    for a,b in zip(P[:-1],P[1:]):
        L=math.hypot(b[0]-a[0],b[1]-a[1]);n=max(1,round(L/14));an=math.atan2(b[1]-a[1],b[0]-a[0])
        for i in range(n):
            p=[a[0]+(b[0]-a[0])*(i+q)/n for q in(0,.5,1)];q_=[a[1]+(b[1]-a[1])*(i+q)/n for q in(0,.5,1)];y0,y1=float(ground(p[0],q_[0])),float(ground(p[2],q_[2]))
            g.frame(p[1],q_[1],0,an);h=L/n/2+.05;V=[(-h,min(y0,y1)-4,-t/2),(h,min(y0,y1)-4,-t/2),(h,min(y0,y1)-4,t/2),(-h,min(y0,y1)-4,t/2),(-h,y0+H,-t/2),(h,y1+H,-t/2),(h,y1+H,t/2),(-h,y0+H,t/2)]
            g.add(V,[(0,4,1),(1,4,5),(1,5,2),(2,5,6),(2,6,3),(3,6,7),(3,7,0),(0,7,4),(4,6,5),(4,7,6)],col)
            for s in(-1,1):
                for k in range(max(1,int(L/n/4))): uu=-h+(k+.5)*4;f=(uu+h)/(2*h);yy=y0+(y1-y0)*f+H;g.box(uu-1,uu+1,yy-.2,yy+1.3,s*t/2-.35,s*t/2+.35,col)
n_=0
MOS=json.load(open('gen/v2mos.json'));MN={m[0] for m in MOS}
YS=pickle.load(open('gen/yapi_sel.pkl','rb'));YP=[(s['k'],P) for s in YS for P in s['P']];ATLA=[]
def icinde(x,z,pay=2): return next((k for k,P in YP if cv2.pointPolygonTest(P.astype(np.float32),(float(x),float(z)),True)>-pay),None)
# 1786 kıyısında suya ya da başka yapıya denk geldiği için atlanmış önemli camiler: en yakın karaya alınır
from montab import T as _MT
_VAR={m[0] for m in Cx['newmon']};_YER={'Molla Çelebi Camii (Fındıklı)':(895,-996),'Vaniköy Camii':(6350,-4412),'Atik Mustafa Paşa Camii':(-2929,-1669),'Kadıköy İskele (III. Mustafa) Camii':(3908, 3576),'Azapkapı Sokullu Camii':(-940,-171)}
Cx['newmon']+=[(t[0],*_YER[t[0]],t[3],t[4],t[5],t[6],math.radians(53)) for t in _MT if t[0] in _YER and t[0] not in _VAR and _YER[t[0]]]
for (nm,x,z,ty,d,mn,dt,a) in Cx['newmon']:
    G.src=0 if dt or ty not in 'MB' else 2
    w,l=d.get('w',20),d.get('l',d.get('w',20))
    ic=icinde(x,z) if ty in 'MB' else None
    if ic: ATLA.append((nm,ic))
    if nm in MN or ic or ty in('tophane','rhisar','yedikule'): pass
    elif ty in('S','D','X','X1','X2','X6','M'): G.frame(x,z,base(x,z,w,l,a)+.2,a);mosque(G,ty,d,mn)
    elif ty=='B':
        h=d['h'];G.frame(x,z,base(x,z,w,l,a)+.1,a);G.box(-l/2,l/2,-3,h,-w/2,w/2,(214,198,168));G.bands(-l/2,l/2,-w/2,w/2,[(h*.45,h*.72)],WIN,3.6,1.0);G.gable(-l/2,l/2,-w/2,w/2,h,w*.27,TILE,(214,198,168));G.ring(l/2,0,[(w*.17,-3),(w*.17,h*.7),(0,h*.7+w*.12)],6,(214,198,168),-math.pi/2,math.pi/2)
        if 'İmrahor' in nm: minaret(G,-l/2+1,w/2+1.8,30,1.2)
    elif ty=='arap':
        G.frame(x,z,base(x,z,w,l,a),a);h=d['h'];G.box(-l/2,l/2,-3,h,-w/2,w/2,(206,176,146));G.bands(-l/2,l/2,-w/2,w/2,[(3,6),(8.5,11)],WIN,4.4,1.2);G.gable(-l/2,l/2,-w/2,w/2,h,4.4,TILE,(206,176,146));G.box(l/2,l/2+7,-3,30,-3.5,3.5,(196,150,120));G.add([(l/2-.4,30,-3.9),(l/2+7.4,30,-3.9),(l/2+7.4,30,3.9),(l/2-.4,30,3.9),(l/2+3.5,42,0)],[(0,4,1),(1,4,2),(2,4,3),(3,4,0)],LEAD)
    elif ty=='court':
        t=d['t'];h=d['h'];G.frame(x,z,base(x,z,w,l,a)+.2,a);W=(226,208,176)
        for u0,u1,v0,v1 in((-l/2,l/2,-w/2,-w/2+t),(-l/2,l/2,w/2-t,w/2),(-l/2,-l/2+t,-w/2+t,w/2-t),(l/2-t,l/2,-w/2+t,w/2-t)): G.box(u0,u1,-4,h,v0,v1,W);G.bands(u0,u1,v0,v1,[(1.4,3.1),(h-3.4,h-1.4)],WIN,3.4,1.1);G.hip(u0,u1,v0,v1,h,t*.27,TILE,.8)
    elif ty=='saray':
        h=d['h'];G.frame(x,z,base(x,z,w,l,a)+.2,a);k=max(1,round(w/26))
        for i in range(k):
            v0=-w/2+w*i/k;v1=v0+w/k-1.5;q=(i%2)*3.5;hh=h+(1.6 if i%2 else 0);G.box(-l/2-q,l/2,-4,hh,v0,v1,[(226,196,160),(206,150,120),(232,214,180)][i%3]);G.bands(-l/2-q,l/2,v0,v1,[(1.2,3),(hh-3.6,hh-1.2)],WIN,2.9,1.2);G.hip(-l/2-q,l/2,v0,v1,hh,3.4,LEAD if i%2 else TILE,1.5)
    elif ty=='yikik':
        G.frame(x,z,base(x,z,w,l,a),a)
        for i in range(9): u,v=rng.uniform(-l/2,l/2),rng.uniform(-w/2,w/2);q=rng.uniform(5,14);G.box(u-q/2,u+q/2,-2,rng.uniform(1.5,5),v-.6,v+.6,(196,180,150))
    elif ty=='tersane':
        G.frame(x,z,base(x,z,w,l,a),a);k=max(3,round(w/13));h=d['h'];b=w/k
        for i in range(k): v=-w/2+b*(i+.5);G.gable(-l/2,l/2,v-b/2+.4,v+b/2-.4,h,3.6,TILE2,WOOD);G.box(l/2-.6,l/2,-3,h,v-b/2+.4,v+b/2-.4,(150,112,80));[G.box(-l/2,l/2,-3,h,s-.35,s+.35,(178,150,116)) for s in(v-b/2+.4,)]
    elif ty=='tophane':
        G.frame(x,z,base(x,z,w,l,a),a);h=d['h'];G.box(-l/2,l/2,-3,h,-w/2,w/2,(206,150,122),LEAD2);G.bands(-l/2,l/2,-w/2,w/2,[(2,5),(7,9.5)],WIN,5,1.6)
        for v in(-w*.31,0,w*.31): G.ring(-3,v,[(6.6,h),(6.6,h+2.4)],12,(206,150,122));G.dome(-3,v,h+2.4,6.8,LEAD,14,.8)
    elif ty=='galata':
        y=float(ground(x,z));G.frame(x,z,y,0);G.ring(0,0,[(8.6,-5),(8.2,38),(8.9,38.3),(8.9,39.6),(7.7,39.6),(7.7,47),(8.6,47.4)],24,(214,200,172));G.ring(0,0,[(8.9,47.2),(4.4,58),(.25,69)],24,LEAD)
        for i in range(14): t=2*math.pi*i/14;G.box(7.75*math.cos(t)-.5,7.75*math.cos(t)+.5,41.5,45.3,7.75*math.sin(t)-.5,7.75*math.sin(t)+.5,WIN)
    elif ty=='kiz': continue
    elif ty=='yedikule':
        P=[(-4738,3344),(-4640,3322),(-4565,3382),(-4620,3492),(-4726,3490)]
        curtain(G,P+[P[0]],11,3.2);[tower(G,p[0],p[1],8.5,18,float(ground(*p)),cap=9) for p in P];[tower(G,p,q,5,20,float(ground(p,q)),seg=4) for p,q in((-4752,3405),(-4748,3440))]
    elif ty=='rhisar':
        A,B,C_=(6418,-6905),(6428,-6672),(6552,-6800);P=[A,(6500,-6880),C_,(6500,-6715),B,(6390,-6720),(6378,-6800),(6385,-6870),A]
        curtain(G,P,9,4.5);tower(G,*A,13.3,24,float(ground(*A)),h2=7,seg=20);tower(G,*B,11.9,21,float(ground(*B)),h2=6,seg=20);tower(G,*C_,11.7,22,max(2,float(ground(*C_))),seg=12)
        for p in P[1:]:
            if p not in(A,B,C_): tower(G,p[0],p[1],4.4,13,float(ground(*p)),seg=10)
    elif ty=='ahisar':
        y=float(ground(x,z));G.frame(x,z,y,.3);G.box(-8,8,-4,17,-7,7,FORT,(186,174,148));[G.box(u-.9,u+.9,17,18.3,v-.9,v+.9,FORT) for u in(-7,-2.4,2.4,7) for v in(-6.1,6.1)]
        P=[(x-30,z-26),(x+27,z-28),(x+30,z+24),(x-28,z+27),(x-30,z-26)];curtain(G,P,8,2.6);[tower(G,p[0],p[1],4.6,12,float(ground(*p)),seg=10) for p in P[:4]]
    n_+=1
    x,z=dict(tophane=(169,-503),yedikule=(-4680,3362)).get(ty,(x,z))
    if dt: LAB.append([nm,x,z,{'S':34,'D':28,'galata':74,'kiz':30,'rhisar':40}.get(ty,20),dt,0])
print('yapi icinde kalan',ATLA)
V=np.vstack(G.V);I=np.vstack(G.I);C=np.vstack(G.C).astype(np.uint8);print('yeni anit',n_,'ucgen',len(I))
# eski sayfanın modelleri: yeni araziye oturt
D=np.load('gen/mon_old.npz');v=D['v'].astype(float).copy();i=D['i']
_a,_b,_c=v[i[:,0]],v[i[:,1]],v[i[:,2]];_n=np.cross(_b-_a,_c-_a);_ar=np.linalg.norm(_n,axis=1)/2;_m=(_a+_b+_c)/3;_big=(np.abs(_n[:,1])>1.6*_ar)&(_ar>60)&(_m[:,0]>470)&(_m[:,2]>700)&(_m[:,2]<1960)
_L=np.stack([np.linalg.norm(_a-_b,axis=1),np.linalg.norm(_c-_b,axis=1),np.linalg.norm(_a-_c,axis=1)]);_h=2*_ar/_L.max(0);_big&=_h>7;print('atilan genis kapak',_big.sum(),_ar[_big].sum().round(),_m[_big][:6].round());i=i[~_big]
# büyük camiler ana haritadaki (istanbul3d-v2) ayrıntılı modellerle değişir: eski modelin kümesini çıkar
_cc=v[i].mean(1);_drop=np.zeros(len(i),bool)
for m_ in MOS:
    n_i=np.nonzero(np.hypot(_cc[:,0]-m_[1],_cc[:,2]-m_[2])<110)[0]
    if not len(n_i): continue
    o_=np.array([m_[1]-120,m_[2]-120]);w_=np.zeros((480,480),np.uint8);px_=((v[i[n_i]][:,:,[0,2]]-o_)*2).round().astype(np.int32)
    for t_ in px_: cv2.fillPoly(w_,[t_],1)
    nl_,lb_=cv2.connectedComponents(w_,connectivity=8);cc_=np.bincount(lb_[190:290,190:290].ravel(),minlength=nl_);cc_[0]=0
    if cc_.max()<200: continue
    j_=cc_.argmax();q_=((_cc[n_i][:,[0,2]]-o_)*2).astype(int).clip(0,479);h_=cv2.dilate((lb_==j_).astype(np.uint8),np.ones((7,7)))[q_[:,1],q_[:,0]]>0;_drop[n_i[h_]]=1;print('degisti',m_[0],int(h_.sum()),'ucgen; taban',round((lb_==j_).sum()/4),'m2')
i=i[~_drop];_cc=v[i].mean(1);_drop=np.zeros(len(i),bool)
for k_,P_ in YP:
    if k_=='sepetci': continue                                          # sur üstündeki köşk: altındaki sur kalır
    m_=P_.mean(0);n_i=np.nonzero(np.hypot(_cc[:,0]-m_[0],_cc[:,2]-m_[1])<110)[0]
    if not len(n_i): continue
    o_=m_-120;w_=np.zeros((480,480),np.uint8);px_=((v[i[n_i]][:,:,[0,2]]-o_)*2).round().astype(np.int32)
    for t_ in px_: cv2.fillPoly(w_,[t_],1)
    pm=np.zeros((480,480),np.uint8);cv2.fillPoly(pm,[((P_-o_)*2).round().astype(np.int32)],1);pm=cv2.dilate(pm,np.ones((11,11)))
    nl_,lb_=cv2.connectedComponents(w_,connectivity=8);ar_=np.bincount(lb_.ravel(),minlength=nl_);ov_=np.bincount(lb_[pm>0],minlength=nl_);tam=ov_>.45*ar_;tam[0]=False
    q_=((_cc[n_i][:,[0,2]]-o_)*2).astype(int).clip(0,479);h_=tam[lb_[q_[:,1],q_[:,0]]]|(pm[q_[:,1],q_[:,0]]>0);_drop[n_i[h_]]=1
    if h_.sum(): print('eski parca cikti',k_,int(h_.sum()),'tam kume',int(tam.sum()))
i=i[~_drop];np.savez('gen/mon_kalan.npz',v=v,i=i,c=D['c'])
c=np.c_[D['c'],np.zeros(len(D['c']),np.uint8)]
k=json.load(open('k.json'));t=k['terrain'];a_=np.frombuffer(base64.b64decode(t['b64']),'<i2').reshape(t['ny'],t['nx']).astype(np.float32)/100+33.2
E=(v[:,0]/84034+28.979-28.978)*84013;N=(-v[:,2]/110574+41.0235-41.0075)*111050;Told=ndi.map_coordinates(a_,[np.clip((N-t['n0'])/5,0,t['ny']-1),np.clip((E-t['e0'])/5,0,t['nx']-1)],order=1)
cl=np.zeros((MH,MW),bool);cl[((v[:,2]-Z0)/PX).astype(int),((v[:,0]-X0)/PX).astype(int)]=1;lb,n=ndi.label(cl,np.ones((3,3)));q=lb[((v[:,2]-Z0)/PX).astype(int),((v[:,0]-X0)/PX).astype(int)]
dif=ground(v[:,0],v[:,2])-Told;off=np.array([0]+[float(np.median(dif[q==j])) if (q==j).any() else 0 for j in range(1,n+1)]);v[:,1]+=off[q];print('eski anit kume',n,'kayma',np.percentile(off[1:],[5,50,95]).round(2))
from pencere import pencere
_pv,_pi,_pc=pencere(v,i,D['c'],X0,Z0,MW,MH)
V=np.vstack([V,v]);I=np.vstack([I,i+len(C)]);C=np.vstack([C,c]);I=np.vstack([I,_pi+len(C)]);V=np.vstack([V,_pv]);C=np.vstack([C,np.c_[_pc,np.zeros(len(_pc))]]).astype(np.uint8);_m2=np.load('gen/v2mos.npz');V=np.vstack([V,_m2['v']]);I=np.vstack([I,_m2['i']+len(C)]);C=np.vstack([C,np.c_[_m2['c'],np.zeros(len(_m2['c']),np.uint8)]])
for s in YS: I=np.vstack([I,s['i']+len(C)]);V=np.vstack([V,s['v']]);C=np.vstack([C,np.c_[s['c'],np.zeros(len(s['c']),np.uint8)]])
cen=V[I].mean(1);tx=((cen[:,0]-X0)//1000).astype(int);tz=((cen[:,2]-Z0)//1000).astype(int);idx=[]
[os.remove(f) for f in glob.glob(OUT+'lm/*')]
for key in sorted(set(zip(tx,tz))):
    m=(tx==key[0])&(tz==key[1]);T=I[m];u,inv=np.unique(T,return_inverse=True);P=V[u];ox,oz=X0+key[0]*1000-600,Z0+key[1]*1000-600;q=np.c_[(P[:,0]-ox)/.05,(P[:,1]+60)/.05,(P[:,2]-oz)/.05].round().clip(0,65535).astype('<u2')
    b=struct.pack('<IIff',len(u),len(T)*3,ox,oz)+q.tobytes();b+=b'\0'*((4-len(b)%4)%4)+C[u].tobytes()+inv.astype('<u2' if len(u)<65536 else '<u4').tobytes();open(OUT+'lm/lm_%d_%d.bin'%key,'wb').write(b);idx.append([int(key[0]),int(key[1]),round(float(cen[m,0].mean())),round(float(cen[m,2].mean())),int(m.sum())])
json.dump(idx,open(OUT+'lm/index.json','w'));print('karo',len(idx),'toplam ucgen',len(I),'MB',round(sum(os.path.getsize(f) for f in glob.glob(OUT+'lm/*'))/1e6,1))
# ---------- evler ----------
REG=2000.;H=[];
for h in Cx['houses']:
    x,z,a,w,d,hh,s=h
    if w>25: n=math.ceil(w/14);H+=[[x+math.cos(a)*((j+.5)/n-.5)*w,z+math.sin(a)*((j+.5)/n-.5)*w,a,w/n-.2,min(d,25),hh,s] for j in range(n)]
    else: H.append([x,z,a,w,min(d,25),hh,s])
H=np.array(H)
# yapıların üstüne ve Sultanahmet dış avlusuna düşen evleri at
_h=int(Z1-Z0);_w=int(X1-X0);_r=np.zeros((_h,_w),np.uint8);_t=((V[I][:,:,[0,2]]-[X0,Z0])).round().astype(np.int32);_y=V[I][:,:,1];_e=_t[:,1]-_t[:,0];_g=_t[:,2]-_t[:,0];_ok=np.abs(_e[:,0]*_g[:,1]-_e[:,1]*_g[:,0])>1
for t_ in _t[_ok]: cv2.fillConvexPoly(_r,t_,1)
cv2.fillPoly(_r,[(np.array([(-32,-95),(-95,-3),(3,95),(81,-14)])+[-190-X0,2007-Z0]).astype(np.int32)],1)
for k_,P_ in YP: cv2.fillPoly(_r,[(P_-[X0,Z0]).round().astype(np.int32)],1)
_k=np.zeros(len(H))
for s_ in(-.35,0,.35):
    for t_ in(-.35,0,.35):
        ux,uz=np.cos(H[:,2]),np.sin(H[:,2]);px_=H[:,0]+ux*H[:,3]*s_-uz*H[:,4]*t_;pz_=H[:,1]+uz*H[:,3]*s_+ux*H[:,4]*t_;_k+=_r[(pz_-Z0).astype(int).clip(0,_h-1),(px_-X0).astype(int).clip(0,_w-1)]
_se=np.load('gen/sea2.npy');_ks=_se.shape[1]/(X1-X0);_su=_se[((H[:,1]-Z0)*_ks).astype(int).clip(0,_se.shape[0]-1),((H[:,0]-X0)*_ks).astype(int).clip(0,_se.shape[1]-1)]>0;print('suda ev',int(_su.sum()),(H[_su][:8,:2]).round().tolist());_k[_su]=9
print('yapi ustunde ev',int((_k>=4).sum()),(H[_k>=4][:12,:2]).round().tolist());H=H[_k<4]
rx=((H[:,0]-X0)//REG).astype(int);rz=((H[:,1]-Z0)//REG).astype(int);u=np.stack([np.cos(H[:,2]),np.sin(H[:,2])],1);nn=np.stack([-u[:,1],u[:,0]],1)
gy=np.stack([ground(H[:,0]+u[:,0]*H[:,3]*s*.5+nn[:,0]*H[:,4]*t_*.5,H[:,1]+u[:,1]*H[:,3]*s*.5+nn[:,1]*H[:,4]*t_*.5) for s in(-1,1) for t_ in(-1,1)]);by=gy.min(0);top=gy.max(0)-by;hs={}
[os.remove(f) for f in glob.glob(OUT+'h_*')]
for key in sorted(set(zip(rx,rz))):
    m=(rx==key[0])&(rz==key[1]);h=H[m];ox,oz=X0+key[0]*REG,Z0+key[1]*REG
    r=np.zeros(m.sum(),dtype=[('x','<u2'),('z','<u2'),('a','<u2'),('y','<i2'),('w','u1'),('d','u1'),('h','u1'),('f','u1')])
    r['x']=((h[:,0]-ox)/.04).round();r['z']=((h[:,1]-oz)/.04).round();r['a']=((h[:,2]%(2*math.pi))/(2*math.pi)*65535).round();r['y']=(by[m]*10).round();r['w']=(h[:,3]*10).clip(20,255);r['d']=(h[:,4]*10).clip(20,255);r['h']=((h[:,5]+top[m]*.6)*10).clip(20,255);r['f']=h[:,6].astype(int)|(rng.integers(0,64,m.sum())<<2)
    open(OUT+'h_%d_%d.bin'%key,'wb').write(r.tobytes());hs['%d_%d'%key]=int(m.sum())
print('ev',len(H),hs)
# ---------- surlar ----------
tr=json.load(open('traced.json'));SF=json.load(open('gen/surfix.json'));B=[[round(q,2) for q in b[:6]]+[b[6]] for b in SF['b']];TP=SF['t'];print('kara suru parca',len(B),len(TP))
from shapely.geometry import LineString
def seg(P,Hh,T,gap,tw,skip=()):
    l=LineString(P).simplify(7);c_=list(l.coords);s=0
    for a,b in zip(c_[:-1],c_[1:]):
        L=math.hypot(b[0]-a[0],b[1]-a[1])
        if L<3: continue
        B.append([round((a[0]+b[0])/2,1),round((a[1]+b[1])/2,1),round(L+.6,1),Hh,T,round(-math.atan2(b[1]-a[1],b[0]-a[0]),4),0])
    n=int(l.length/gap)
    for i in range(1,n):
        p=l.interpolate(i*gap);q=l.interpolate(i*gap+3);B.append([round(p.x,1),round(p.y,1),tw,Hh+3.5,tw,round(-math.atan2(q.y-p.y,q.x-p.x),4),3])
seg(tr['HALIC_SUR'],9,3,72,8);seg(tr['MARMARA_SUR'],11,3.4,70,9);seg(tr['GALATA_SUR'],8.5,2.4,62,7)
B=[b_ for b_ in B if not(b_[6]==3 and b_[0]>-4700 and any(math.hypot(b_[0]-k_[0],b_[1]-k_[1])<11 for k_ in SF['K'] if not k_[9]))]
json.dump(dict(b=B,t=TP),open(OUT+'walls.json','w'),separators=(',',':'))
# ---------- arazi, deniz ----------
open(OUT+'terrain.bin','wb').write(open('gen/terrain.bin','rb').read())
sea=json.load(open('gen/sea.json'))
# ---------- ağaçlar: [x,y,z,ölçek,tür] tür 0 yayvan, 1 servi ----------
for k_,P_ in YP: cv2.fillPoly(occ,[(P_-[X0,Z0]).round().astype(np.int32)],5)
free=(occ==0);TR=[];sm=np.load('gen/sea2.npy')[::2,::2]
def pts(P,dn,kind,s0,s1,gl=None):
    P=np.array(P);a=cv2.contourArea(P.astype(np.float32));n=int(a/dn);x0,z0=P.min(0);x1,z1=P.max(0);xs=rng.uniform(x0,x1,n*3);zs=rng.uniform(z0,z1,n*3);k_=0
    for x,z in zip(xs,zs):
        if k_>=n: break
        if cv2.pointPolygonTest(P.astype(np.float32),(float(x),float(z)),False)<0: continue
        i_,j_=int(z-Z0),int(x-X0)
        if not(4<i_<occ.shape[0]-4 and 4<j_<occ.shape[1]-4) or occ[i_-2:i_+3,j_-2:j_+3].max() in(3,5,9): continue
        TR.append((x,z,rng.uniform(s0,s1),kind));k_+=1
for P in CEM: pts(P,190,1,.8,1.35);pts(P,1800,0,.7,1.1)
for P in BOSTAN: pts(P,1500,0,.45,.8)
for P in VINE: pts(P,2600,0,.5,.9)
for P in KORU: pts(P,420,0,.8,1.5)
sp=np.array(Cx['saray'].exterior.coords) if Cx['saray'].geom_type=='Polygon' else np.array(max(Cx['saray'].geoms,key=lambda g:g.area).exterior.coords)
for t_ in k['trees']: 
    x=(t_[0]/84013+28.978-28.979)*84034;z=-(t_[1]/111050+41.0075-41.0235)*110574
    if sm[int((z-Z0)/4),int((x-X0)/4)]==0: TR.append((x,z,(t_[2] if len(t_)>2 else 1)*.9,0))
for t_ in k['topkapi'].get('cyp',[]): TR.append(((t_[0]/84013-.001)*84034,-(t_[1]/111050+41.0075-41.0235)*110574,t_[2]/14,1))
# şehir içi bahçe ağaçları
hm=(occ==3).astype(np.uint8);near=cv2.boxFilter(hm[::4,::4].astype(np.float32),-1,(25,25));dt=cv2.distanceTransform((occ==0).astype(np.uint8),cv2.DIST_L2,3);n=0
xs=rng.uniform(X0+20,X1-20,900000);zs=rng.uniform(Z0+20,Z1-20,900000);iz=(zs-Z0).astype(int);ix=(xs-X0).astype(int);ok=(dt[iz,ix]>3.6)&(near[iz//4,ix//4]>.13)&(rng.random(len(xs))<.95)
for x,z in zip(xs[ok],zs[ok]): TR.append((x,z,rng.uniform(.5,1.05),1 if rng.random()<.09 else 0))
city=ok.sum();T_=np.load('gen/T.npy')
# kırsal: vadilerde ve yamaçlarda seyrek
xs=rng.uniform(X0+20,X1-20,60000);zs=rng.uniform(Z0+20,Z1-20,60000);iz=(zs-Z0).astype(int);ix=(xs-X0).astype(int);nz=cv2.GaussianBlur(rng.random((MH//30,MW//30)).astype(np.float32),(0,0),1.6);nz=(nz-nz.mean())/nz.std();ok=(occ[iz,ix]==0)&(near[iz//4,ix//4]<.01)&(nz[np.clip(iz//120,0,nz.shape[0]-1),np.clip(ix//120,0,nz.shape[1]-1)]>.75)&(dt[iz,ix]>8)
for x,z in zip(xs[ok],zs[ok]): TR.append((x,z,rng.uniform(.6,1.3),0))
TR=np.array(TR);y=ground(TR[:,0],TR[:,1]);TA=np.c_[TR[:,0],y,TR[:,1],TR[:,2]*(1-2*TR[:,3])].astype('<f4');TA=TA[rng.permutation(len(TA))];open(OUT+'trees.bin','wb').write(TA.tobytes());print('agac',len(TA),'sehir ici',city,'kirsal',ok.sum())
json.dump(dict(x0=X0,z0=Z0,w=X1-X0,d=Z1-Z0,step=STEP,nx=NX,nz=NZ,reg=REG,houses=hs,nh=len(H),sea=sea),open(OUT+'meta.json','w'),separators=(',',':'))
pickle.dump(LAB,open('gen/lab.pkl','wb'));print('etiket',len(LAB));os.system('du -sh site/data')
