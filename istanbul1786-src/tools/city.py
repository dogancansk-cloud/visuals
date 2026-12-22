import numpy as np,json,cv2,pickle,random,math
from shapely.geometry import LineString,Polygon,Point,MultiLineString,box
from shapely.ops import unary_union,polygonize,split
from shapely.strtree import STRtree
from zones import *; from dom import *; from ground import ground
random.seed(1786);rng=np.random.default_rng(1786)
W,H=int(X1-X0),int(Z1-Z0); occ=np.zeros((H,W),np.uint8)       # 1 m
def px(P): return ((np.asarray(P,float)-[X0,Z0])*8).round().astype(np.int32)
def fill(P,v=1,o=None): cv2.fillPoly(occ if o is None else o,[px(P)],v,shift=3)
def line(P,w,v=1,o=None): cv2.polylines(occ if o is None else o,[px(P)],False,v,max(1,int(round(w))),shift=3)
sea=np.load('gen/sea2.npy').astype(np.uint8); s1=cv2.resize(sea,(W,H),interpolation=cv2.INTER_NEAREST); sea3=cv2.dilate(s1,np.ones((7,7),np.uint8)); occ[sea3>0]=9
tr=json.load(open('traced.json'));wv=json.load(open('/tmp/v/istanbul3d-v2/data/walls.json'))
# --- kara surları ---
lw=[]
for b in wv['b']:
    x,z,L,h,t,a,k=b
    dx,dz=math.cos(a)*L/2,-math.sin(a)*L/2
    if k in(0,1,2,3): line([(x-dx,z-dz),(x+dx,z+dz)],t+(5 if k<3 else 3),9)
    if k==0 and L>20 and x<-3000: lw+=[(x-dx,z-dz),(x+dx,z+dz)]
for n,w in (('HALIC_SUR',10),('SARAY_SUR',10),('MARMARA_SUR',10),('GALATA_SUR',9)): line(tr[n],w,9)
lw=sorted([p for p in lw if p[0]>-5000 and (p[1]<900 or p[0]<-4600)],key=lambda p:p[1]);cl=[]
for p in lw:
    if not cl or p[1]-cl[-1][1]>60: cl.append(p)
WALLW=[(-3120,-1790)]+[p for p in cl if p[1]>-1700]+[(-4905,3890)]
_b=(s1[::4,::4]>0).astype(np.uint8)*1;_w=np.array(WALLW);cv2.polylines(_b,[((_w-[X0,Z0])/4).round().astype(np.int32)],False,1,3)
_e=((np.array([_w[0],(-3000,-1950)])-[X0,Z0])/4).round().astype(np.int32);cv2.line(_b,tuple(int(v) for v in _e[0]),tuple(int(v) for v in _e[1]),1,3)
_e=((np.array([_w[-1],(-4940,4300)])-[X0,Z0])/4).round().astype(np.int32);cv2.line(_b,tuple(int(v) for v in _e[0]),tuple(int(v) for v in _e[1]),1,3)
_f=1-_b;_m=np.zeros((_f.shape[0]+2,_f.shape[1]+2),np.uint8);cv2.floodFill(_f,_m,(int((-1000-X0)/4),int((1500-Z0)/4)),2);_c,_=cv2.findContours((_f==2).astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
INTRA=Polygon(max(_c,key=cv2.contourArea).reshape(-1,2)*4.+[X0+2,Z0+2]).simplify(3).buffer(0);from shapely.validation import make_valid
if INTRA.geom_type!='Polygon': INTRA=max(INTRA.geoms,key=lambda g:g.area)
SUBP=[Polygon(q).buffer(0) for q in SUB];SUBP=[q if q.geom_type=='Polygon' else max(q.geoms,key=lambda g:g.area) for q in SUBP]
GAL=Polygon(tr['GALATA_SUR']).buffer(0);USK=Polygon(USKUDAR).buffer(0);KAD=Polygon(KADIKOY).buffer(0)
if GAL.geom_type!='Polygon': GAL=max(GAL.geoms,key=lambda g:g.area)
print('WALLW',[(round(a),round(b)) for a,b in WALLW][::3]);print('sur ici ha',round(INTRA.area/1e4),'galata',round(GAL.area/1e4),'uskudar',round(USK.area/1e4))
# --- eski sayfanın verisi ---
k=json.load(open('k.json'))
def ow(P): P=np.asarray(P,float);return np.c_[(P[:,0]/84013+28.978-28.979)*84034,-(P[:,1]/111050+41.0075-41.0235)*110574]
houses=[];oldm=np.zeros((H//4,W//4),np.uint8)
for h in k['houses']:
    P=ow(h['f']);A=abs(np.dot(P[:,0],np.roll(P[:,1],-1))-np.dot(P[:,1],np.roll(P[:,0],-1)))/2
    if A<14: continue
    (cx,cz),(w,d),an=cv2.minAreaRect(P.astype(np.float32));f=math.sqrt(max(.45,min(1,A/max(1,w*d))));hh=h.get('h',6.5)
    if w<d: w,d,an=d,w,an+90
    hh=hh if abs(hh-7)>.05 else [3.6,6.3,8.9][0 if rng.random()<.09 else 1 if rng.random()<.65 else 2]+rng.uniform(-.3,.5);houses.append([cx,cz,math.radians(an),w*f,d*f,float(hh),1]);cv2.circle(oldm,(int((cx-X0)/4),int((cz-Z0)/4)),6,1,-1)
from scipy.spatial import cKDTree
_t=cKDTree(np.array([h[:2] for h in houses]));_n=np.array([len(q) for q in _t.query_ball_point(np.array([h[:2] for h in houses]),60)]);houses=[h for h,q in zip(houses,_n) if q>=20 or h[0]>-450]
oldm[:]=0
for h in houses: cv2.circle(oldm,(int((h[0]-X0)/4),int((h[1]-Z0)/4)),4,1,-1)
oldm=cv2.morphologyEx(oldm,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
print('eski ev',len(houses),'yukseklik',np.percentile([h[5] for h in houses],[5,50,95]))
mon=[]
for m in k['monuments']:
    P=ow(m['f']);mon.append((m['name'],m.get('type'),m.get('date'),P)); 
    q=Polygon(P).buffer(3.5);
    if q.geom_type=='Polygon': fill(np.array(q.exterior.coords),9)
D=np.load('gen/mon_old.npz');v=D['v'];cell=np.zeros((H//4,W//4),np.uint8);cell[((v[:,2]-Z0)/4).astype(int),((v[:,0]-X0)/4).astype(int)]=1
i=D['i'];cc=v[i].mean(1);cell[((cc[:,2]-Z0)/4).astype(int),((cc[:,0]-X0)/4).astype(int)]=1
cell=cv2.morphologyEx(cell,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8));occ[cv2.resize(cv2.dilate(cell,np.ones((2,2),np.uint8)),(W,H),interpolation=cv2.INTER_NEAREST)>0]=9
from montab import MON
def rect0(cx,cz,a,w,d):
    u=np.array([math.cos(a),math.sin(a)])*w/2;n=np.array([-math.sin(a),math.cos(a)])*d/2;c=np.array([cx,cz]);return np.array([c-u-n,c+u-n,c+u+n,c-u+n])
omp=[Polygon(m[3]).buffer(0) for m in mon];newmon=[];QB=math.radians(53)      # kıble ekseni: giriş kuzeybatı, mihrap güneydoğu
for t in MON:
    n,x,z,ty,dm=t[:5]
    if ty in 'MBDSX' and (min(q.distance(Point(x,z)) for q in omp)<16 or occ[int(z-Z0)-4:int(z-Z0)+5,int(x-X0)-4:int(x-X0)+5].max()==9): continue
    # yön: 'court' vb. haritadaki eksene göre
    ang={'Kalyoncu Kışlası':.62,'Galata Sarayı':-.95,'Tophane-i Âmire':-.3,'Topçu Kışlası (Tophane)':-.3,'Beşiktaş Sahil Sarayı':-.42,'Aynalıkavak Kasrı ve Tersane Sarayı':.12,'Üsküdar (Kavak) Sarayı, yıkıntı':1.75,'Tersane mahzenleri':.62,'Tersane gözleri':-1.25,'Humbaracı Ocağı ve Halıcıoğlu':.55,'Fransa Sarayı (elçilik)':-1.1,'Venedik Sarayı (elçilik)':-1.1}.get(n,QB if ty not in 'B' else math.radians(5+((x*31+z)%30)-15))
    if n=='Tersane gözleri' and z>-500: ang=-1.42
    w=dm.get('w',30);l=dm.get('l',w);ct=dm.get('court')
    newmon.append(t[:3]+(ty,dm,t[5],t[6],ang))
    if ty in('galata','kiz','yedikule','rhisar','ahisar'):
        r={'galata':17,'kiz':10,'yedikule':95,'rhisar':0,'ahisar':42}[ty];
        if r: cv2.circle(occ,(int(x-X0),int(z-Z0)),r,9,-1)
        if ty=='rhisar': fill(rect0(x,z,1.45,265,135),9)
        continue
    L=l+(l*.95+10 if ct==1 else 12);c=np.array([x,z])-np.array([math.cos(ang),math.sin(ang)])*((L-l)/2)
    fill(rect0(c[0],c[1],ang,L+8,w+(12 if ty in 'MB' else 18)),9)
print('yeni anit',len(newmon))
TOP=ow([(p[0],p[1]) for p in k['plates'][0]['o']]);
# Sûr-ı Sultânî içi: ev yok
SARAY=Polygon([(-2,770),(10,700)]+[tuple(p) for p in tr['SARAY_SUR']]+[(420,2030),(330,1900),(250,1720),(190,1660),(60,1520),(-60,1390),(-40,1050)]).buffer(0);fill(np.array((SARAY if SARAY.geom_type=='Polygon' else max(SARAY.geoms,key=lambda g:g.area)).exterior.coords),9)
cv2.polylines(occ,[px(tr['SARAY_SUR'])],False,9,190,shift=3)
_sl=[tuple(q) for q in json.load(open('gen/suri.json'))];_sp=[(-2,735)]+_sl+[(420,2010),(505,1975)]+[tuple(q) for q in tr['SARAY_SUR'][::-1]]
_mm=np.zeros((H//4,W//4),np.uint8);cv2.fillPoly(_mm,[((np.array(_sp)-[X0,Z0])/4).round().astype(np.int32)],1);print('saray ici ha',_mm.sum()*16/1e4);occ[cv2.resize(_mm,(W,H),interpolation=cv2.INTER_NEAREST)>0]=9;SARAY=Polygon(_sp).buffer(0)
houses=[h for h in houses if _mm[int((h[1]-Z0)/4),int((h[0]-X0)/4)]==0]
SQ=[ow(q['o']) for q in k['square']];[fill(q,9) for q in SQ]
oldlanes=[ow(q['o']) for q in k['lanes']]
oldlanes=[q for q in oldlanes if cv2.countNonZero(oldm[max(0,int((q[:,1].mean()-Z0)/4)-6):int((q[:,1].mean()-Z0)/4)+7,max(0,int((q[:,0].mean()-X0)/4)-6):int((q[:,0].mean()-X0)/4)+7])>8]
for q in oldlanes: fill(q,5)
streets=[]                                                   # (genişlik, noktalar, sınıf) sınıf: 0 Kauffer, 2 tahmini
oldD=cv2.distanceTransform(1-oldm,cv2.DIST_L2,5)*4
def far_old(P): P=np.asarray(P);return oldD[np.clip(((P[:,1]-Z0)/4).astype(int),0,H//4-1),np.clip(((P[:,0]-X0)/4).astype(int),0,W//4-1)]
def smooth(P):
    P=np.asarray(P,float)
    if len(P)<3: return P
    Q=[P[0]]
    for a,b in zip(P[:-1],P[1:]): Q+= [a*.75+b*.25,a*.25+b*.75]
    return np.array(Q+[P[-1]])
def cut(P,keep):
    """hattı 8 m'de örnekle, keep(noktalar)->bool dizisi; tutulan parçaları döndür"""
    l=LineString(P);n=max(2,int(l.length/8)+1);Q=np.array([l.interpolate(t).coords[0] for t in np.linspace(0,l.length,n)]);m=keep(Q);out=[];cur=[]
    for q,o in zip(Q,m):
        if o: cur.append(q)
        elif cur: out.append(cur);cur=[]
    if cur: out.append(cur)
    return [np.array(LineString(c).simplify(.6).coords) for c in out if len(c)>1]
def free(Q,vals=(9,)):
    a=occ[np.clip((Q[:,1]-Z0).astype(int),0,H-1),np.clip((Q[:,0]-X0).astype(int),0,W-1)];return ~np.isin(a,vals)
net=pickle.load(open('gen/net0.pkl','rb'))
for l in net:
    for c in cut(l.coords,lambda Q:(far_old(Q)>14)&free(Q)): streets.append((4.6,c,0))
for w,P in ROADS:
    for c in cut(smooth(P),lambda Q:(far_old(Q)>13)&free(Q)): streets.append((w,c,0))
def inner(name,d):
    l=LineString(tr[name]).simplify(6);o=[l.parallel_offset(d,sd,join_style=2) for sd in('left','right')]
    return max(o,key=lambda q:q.intersection(INTRA if name!='GALATA_SUR' else GAL).length)
for n,d in (('HALIC_SUR',17),('MARMARA_SUR',17)):
    q=inner(n,d)
    for g in (q.geoms if hasattr(q,'geoms') else [q]):
        for c in cut(g.coords,lambda Q:(far_old(Q)>12)&free(Q)): streets.append((4.2,c,0))
q=LineString(WALLW).parallel_offset(24,'left');q=q if q.intersection(INTRA).length>q.length*.6 else LineString(WALLW).parallel_offset(24,'right')
for g in (q.geoms if hasattr(q,'geoms') else [q]):
    for c in cut(g.coords,free): streets.append((3.6,c,2))
# --- yeşil alanlar ---
for grp in (CEM,BOSTAN): [fill(P,7) for P in grp]
for w,P,c in streets: line(P,w+1,5)
# --- yapı adaları ve tahmini ara sokaklar ---
def lanes(poly,A0,out,dep=0):
    a=poly.area
    if a<A0*rng.uniform(.75,1.35) or dep>9: return
    c=np.array(poly.minimum_rotated_rectangle.exterior.coords)[:4];e=[np.hypot(*(c[1]-c[0])),np.hypot(*(c[2]-c[1]))]
    if min(e)<34: return
    u=(c[1]-c[0])/e[0] if e[0]>e[1] else (c[2]-c[1])/e[1];n=np.array([-u[1],u[0]]);t=rng.uniform(-.14,.14)*max(e);m=np.array(poly.representative_point().coords[0]) if not poly.contains(poly.centroid) else np.array(poly.centroid.coords[0]);m=m+u*t
    an=rng.normal(0,.17);d=np.array([n[0]*math.cos(an)-n[1]*math.sin(an),n[0]*math.sin(an)+n[1]*math.cos(an)]);R=max(e)+min(e)
    b=rng.uniform(-9,9);f=rng.uniform(-9,9);L=LineString([m-d*R,m-d*min(e)*.22+u*b,m+d*min(e)*.2+u*f,m+d*R])
    try: parts=[g for g in split(poly,L).geoms if g.area>150]
    except Exception: return
    I=L.intersection(poly);I=max(I.geoms,key=lambda g:g.length) if hasattr(I,'geoms') and len(I.geoms) else I
    if I.geom_type=='LineString' and I.length>14:
        P=np.array(I.coords)
        if rng.random()<.24 and I.length>45:                      # çıkmaz sokak
            k_=I.length*rng.uniform(.45,.72);g=[I.interpolate(q).coords[0] for q in np.linspace(0,k_,5)];P=np.array(g)[:: 1 if rng.random()<.5 else 1]
        out.append(P)
    for g in parts: lanes(g,A0,out,dep+1)
def blocks(region,A0):
    B=[region.exterior]+[LineString(P) for w,P,c in streets if len(P)>1 and region.intersects(LineString(P))]
    lines_=unary_union(B);out=[]
    for f in polygonize(lines_):
        if not region.buffer(2).contains(f.representative_point()): continue
        cx,cz=f.representative_point().coords[0]
        lanes(f.buffer(-2),A0(cx,cz),out)
    return out
dens=lambda x,z:float(np.interp(x,[-4900,-4500,-3800,-3000,-2300],[.45,.62,.8,.93,1]))
gen=[]
gen+=blocks(INTRA.simplify(3),lambda x,z:4300/dens(x,z)**1.4)
gen+=blocks(GAL.simplify(2),lambda x,z:3000);gen+=blocks(USK.simplify(3),lambda x,z:5600);gen+=blocks(KAD,lambda x,z:6000)
for q in SUBP: gen+=blocks(q,lambda x,z:4600)
ng=0
for P in gen:
    for c in cut(smooth(P),lambda Q:(far_old(Q)>13)&free(Q,(9,7))):
        if LineString(c).length>12: streets.append((2.8,c,2));line(c,3.4,5);ng+=1
print('sokak',len(streets),'tahmini',ng,'km Kauffer',round(sum(LineString(P).length for w,P,c in streets if c==0)/1000),'km tahmini',round(sum(LineString(P).length for w,P,c in streets if c==2)/1000))
# --- evler ---
def rect(cx,cz,a,w,d):
    u=np.array([math.cos(a),math.sin(a)])*w/2;n=np.array([-math.sin(a),math.cos(a)])*d/2;c=np.array([cx,cz]);return np.array([c-u-n,c+u-n,c+u+n,c-u+n])
def place(cx,cz,a,w,d,src,h=None,force=False,vals=None):
    R=rect(cx,cz,a,w,d);x0,z0=np.floor(R.min(0)-[X0,Z0]).astype(int)-1;x1,z1=np.ceil(R.max(0)-[X0,Z0]).astype(int)+2
    if x0<0 or z0<0 or x1>=W or z1>=H: return False
    m=np.zeros((z1-z0,x1-x0),np.uint8);cv2.fillConvexPoly(m,((rect(cx,cz,a,w-.7,d-.7)-[X0+x0,Z0+z0])*8).round().astype(np.int32),1,shift=3);sub=occ[z0:z1,x0:x1]
    b=sub[m>0]
    if force:
        if (b==9).mean()>.15: return False
    elif (b==9).any() or (b==7).mean()>.1 or (b==3).mean()>.06 or (b==5).mean()>.13: return False
    sub[(m>0)&(sub==0)]=3
    if h is None:                                             # 1742–1764 kayıtları: %9 tek, %59 iki, %32 üç katlı
        r=rng.random();fl=1 if r<.09 else 2 if r<.68 else 3;h=[3.5,6.2,8.8][fl-1]+rng.uniform(-.35,.5)
    houses.append([cx,cz,a,w,d,h,src]);return True
for i,h in enumerate(houses): 
    R=rect(*h[:5]);cv2.fillConvexPoly(occ,px(R),3,shift=3)
# Kauffer'de tek tek çizili yapılar (sur dışı) + Boğaz paftası
boxes=[]
for o in pickle.load(open('gen/kbox.pkl','rb')):
    P=np.array(o['p']);c=P.mean(0)
    if o['a']<48 or not(X0+50<c[0]<X1-50 and Z0+50<c[1]<Z1-50): continue
    if INTRA.contains(Point(c)) or GAL.contains(Point(c)) or c[1]<-3420 or USK.contains(Point(c)): continue
    if occ[int(c[1]-Z0),int(c[0]-X0)] in(9,): continue
    boxes.append((c,P,o['a'],o['r'],0))
bc=np.array([b[0] for b in boxes]);from scipy.spatial import cKDTree
t=cKDTree(bc);boxes=[b for b in boxes if len(t.query_ball_point(b[0],75))>=5]
for o in pickle.load(open('gen/bbox.pkl','rb')): P=np.array(o['p']);boxes.append((P.mean(0),P,o['a'],o['r'],1))
bigs=[];nb=0
for c,P,A,r,s in boxes:
    (cx,cz),(w,d),an=cv2.minAreaRect(P.astype(np.float32));
    if w<d: w,d,an=d,w,an+90
    a=math.radians(an)
    if s==1:                                                  # Boğaz: kıyıya taşanı karaya çek
        for _ in range(12):
            if occ[int(np.clip(cz-Z0,0,H-1)),int(np.clip(cx-X0,0,W-1))]!=9: break
            y=s1[int(cz-Z0)-60:int(cz-Z0)+61,int(cx-X0)-60:int(cx-X0)+61];
            if y.size==0: break
            j,i_=np.nonzero(y==0)
            if len(j)==0: break
            q=np.argmin((j-60)**2+(i_-60)**2);v_=np.array([i_[q]-60,j[q]-60.]);v_=v_/(np.hypot(*v_)+1e-6)*9;cx+=v_[0];cz+=v_[1]
    if s==0 and A>1500 and r>.72 and min(w,d)>15: bigs.append([round(cx,1),round(cz,1),a,w+3,d+3,A]);fill(rect(cx,cz,a,w+8,d+8),9);continue
    w+=2.5;d+=2.5;nw=max(1,round(w/10));nd=max(1,round(d/10.5));u=np.array([math.cos(a),math.sin(a)]);n=np.array([-u[1],u[0]])
    for i in range(nw):
        for j in range(nd):
            q=np.array([cx,cz])+u*((i+.5)/nw-.5)*w+n*((j+.5)/nd-.5)*d
            if (nw>2 or nd>2) and cv2.pointPolygonTest(P.astype(np.float32),(float(q[0]),float(q[1])),True)<-3: continue
            nb+=place(q[0],q[1],a,w/nw-.5,d/nd-.5,0,force=True)
from collections import Counter;print('haritada cizili yapi',len(boxes),'ev',nb,'buyuk',len(bigs))
# sokak boyunca evler
def walk(P,sw,src,pf):
    l=LineString(P);Ln=l.length
    if Ln<9: return 0
    n0=0
    for sd in (1,-1):
        s=rng.uniform(0,3)
        while s<Ln-3:
            w=float(np.clip(rng.normal(8.6,1.9),5.6,14.5));d=float(np.clip(rng.normal(8.8,1.5),6,13))
            m=s+w/2
            if m>Ln: break
            p=np.array(l.interpolate(m).coords[0]);e=np.array(l.interpolate(min(Ln,m+2)).coords[0])-np.array(l.interpolate(max(0,m-2)).coords[0]);e/=np.hypot(*e)+1e-9;n=np.array([-e[1],e[0]])*sd
            pr=pf(p)
            if pr<=0: s+=w;continue
            if rng.random()<pr:
                for dd in (d,d*.78,5.6):
                    q=p+n*(sw/2+.7+dd/2)
                    if place(q[0],q[1],math.atan2(e[1],e[0])+(0 if sd==1 else math.pi),w-.25,dd,src): n0+=1;break
            else: s+=rng.uniform(1,6)
            s+=w+(rng.uniform(1.5,6) if rng.random()<.16 else 0)
    return n0
reg=[INTRA,GAL,USK,KAD]+SUBP
from shapely.prepared import prep
PR=[prep(r) for r in reg]
# sur dışı yerleşme yoğunluğu: çizili kutulardan
kd=np.zeros((H//10,W//10),np.float32)
for c,P,A,r,s in boxes: 
    a_,b_=int((c[1]-Z0)/10),int((c[0]-X0)/10)
    if 0<=a_<H//10 and 0<=b_<W//10: kd[a_,b_]+=1
kd=cv2.GaussianBlur(kd,(0,0),4.2)*2*math.pi*4.2**2/5.;print('kd max',kd.max())
def pf(p):
    q=Point(p)
    if PR[0].contains(q): return .97*dens(p[0],p[1])
    if PR[1].contains(q): return .98
    if PR[2].contains(q): return .86
    if PR[3].contains(q): return .8
    if any(r.contains(q) for r in PR[4:]): return .84
    v=kd[int(np.clip((p[1]-Z0)/10,0,H//10-1)),int(np.clip((p[0]-X0)/10,0,W//10-1))];return 0 if v<.3 else min(.8,v*.75)
st=sorted(range(len(streets)),key=lambda i:streets[i][2]);n0=0
for i in st: n0+=walk(streets[i][1],streets[i][0],2,pf)
print('sokak boyu ev',n0)
# sur dışı mahalle arası dolgu: çizili kutuların çevresine tahmini evler
n1_=0
for c,P,A,r,s in boxes:
    if s==0 and (KAD.contains(Point(c))): continue
    for _ in range(3 if s==0 else 2):
        an=rng.uniform(0,2*math.pi);R=rng.uniform(17,40);q=c+[math.cos(an)*R,math.sin(an)*R]
        if kd[int(np.clip((q[1]-Z0)/10,0,H//10-1)),int(np.clip((q[0]-X0)/10,0,W//10-1))]<.45: continue
        (x_,z_),(w_,d_),aa=cv2.minAreaRect(P.astype(np.float32));n1_+=place(q[0],q[1],math.radians(aa)+rng.normal(0,.12),rng.uniform(7,11),rng.uniform(7,10),2)
print('dolgu',n1_,'TOPLAM EV',len(houses))
pickle.dump(dict(houses=houses,streets=streets,bigs=bigs,mon=mon,newmon=newmon,SUBP=SUBP,oldlanes=oldlanes,SQ=SQ,WALLW=WALLW,INTRA=INTRA,GAL=GAL,USK=USK,KAD=KAD,saray=SARAY,boxes=[(b[0],b[4]) for b in boxes]),open('gen/city.pkl','wb'));np.save('gen/occ.npy',occ)
c=np.full((H//2,W//2,3),(196,222,236),np.uint8);c[s1[::2,::2][:H//2,:W//2]>0]=(190,170,120)
def pp(P): return ((np.asarray(P)-[X0,Z0])/2*8).round().astype(np.int32)
for g,cl in ((FIELD,(150,205,215)),(VINE,(120,190,170)),(WOOD,(90,150,100)),(CEM,(90,140,90)),(BOSTAN,(110,190,140))): [cv2.fillPoly(c,[pp(P)],cl,shift=3) for P in g]
for w,P,cl in streets: cv2.polylines(c,[pp(P)],False,(245,245,250) if cl==0 else (215,232,240),2 if cl==0 else 1,shift=3)
for h in houses: cv2.fillConvexPoly(c,pp(rect(*h[:5])),[(60,60,170),(40,90,150),(60,120,205)][int(h[6])],shift=3)
for n,t_,d_,P in mon: cv2.fillPoly(c,[pp(P)],(150,60,60),shift=3)
for b in bigs: cv2.fillConvexPoly(c,pp(rect(*b[:5])),(180,60,120),shift=3)
cv2.imwrite('city.png',c)
def cr(x,z,w,h,o,mx=1600): d=c[int((z-Z0)/2):int((z-Z0+h)/2),int((x-X0)/2):int((x-X0+w)/2)];k_=mx/max(d.shape[:2]);cv2.imwrite(o,cv2.resize(d,None,fx=k_,fy=k_,interpolation=cv2.INTER_AREA if k_<1 else 1))
cr(-5200,-3500,10500,8000,'y0.png',1700);cr(-3600,300,1600,1600,'y1.png',1400);cr(-1600,-2000,2700,2400,'y2.png',1400)
