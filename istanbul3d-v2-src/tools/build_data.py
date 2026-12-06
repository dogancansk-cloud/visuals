import os
# İstanbul 3D v2 veri hattı: ham Overture/OSM + Copernicus DEM -> istanbul3d-v2/data/
# Kullanım: python3 build_data.py <ham_veri_klasörü> <çıktı_klasörü>
import json,gzip,sys,os,math,struct,collections
import numpy as np
from scipy import ndimage as ndi
from PIL import Image, ImageDraw
from shapely.geometry import Polygon, MultiPolygon, box, LineString
from shapely.ops import unary_union
SRC,OUT=sys.argv[1],sys.argv[2]
X0,Z0,W,D=-6300.0,-3900.0,12800.0,9700.0          # alan (m), yerel koordinat: x doğu, z güney
STEP=25.0; NX=int(W/STEP)+1; NZ=int(D/STEP)+1      # arazi ızgarası
REG=2000.0; RX=math.ceil(W/REG); RZ=math.ceil(D/REG)
LON0,LAT0,KX,KZ=28.979,41.0235,84034.0,110574.0
base=json.loads(gzip.open(SRC+'/overture_base.json.gz','rt').read())
area=box(X0,Z0,X0+W,Z0+D)
def poly(rings):
    r=rings[0]
    if len(r)<6: return None
    try: p=Polygon([(r[i],r[i+1]) for i in range(0,len(r),2)],[[(h[i],h[i+1]) for i in range(0,len(h),2)] for h in rings[1:] if len(h)>=6]).buffer(0)
    except Exception: return None
    return None if p.is_empty else p
# ---------- kara / deniz ----------
land=unary_union([p.intersection(area.buffer(300)) for k,r in base['land'] if k in('land/land','land/islet') for p in [poly(r)] if p is not None and p.intersects(area)]).buffer(0)
land=land.buffer(0.5).buffer(-0.5)
sea=area.buffer(250).difference(land).simplify(1.2)
seas=[g for g in (sea.geoms if sea.geom_type=='MultiPolygon' else [sea]) if g.area>400]
print('land area km2',round(land.intersection(area).area/1e6,1),'sea polys',len(seas),sum(len(g.exterior.coords)+sum(len(i.coords) for i in g.interiors) for g in seas),'verts')
PX=5.0; MW,MH=int(W/PX),int(D/PX)
def raster(geoms,scale=PX,w=MW,h=MH,val=1,img=None):
    img=img or Image.new('L',(w,h),0); d=ImageDraw.Draw(img)
    for g in geoms:
        for p in (g.geoms if hasattr(g,'geoms') else [g]):
            if p.geom_type!='Polygon': continue
            d.polygon([((x-X0)/scale,(z-Z0)/scale) for x,z in p.exterior.coords],fill=val)
            for i in p.interiors: d.polygon([((x-X0)/scale,(z-Z0)/scale) for x,z in i.coords],fill=0)
    return img
landm=np.array(raster([land]))>0
# ---------- arazi ----------
dem=np.load(SRC+'/dem30.npz'); H=dem['h'].astype(np.float32)/10; lt,ll,dd=float(dem['lat_top']),float(dem['lon_left']),float(dem['d'])
H=ndi.gaussian_filter(ndi.minimum_filter(H,size=3),1.6)        # DSM'deki bina kabarıklığını bastır
gx=X0+np.arange(NX)*STEP; gz=Z0+np.arange(NZ)*STEP; GX,GZ=np.meshgrid(gx,gz)
lon=LON0+GX/KX; lat=LAT0-GZ/KZ
T=ndi.map_coordinates(H,[(lt-lat)/dd-0.5,(lon-ll)/dd-0.5],order=1,mode='nearest')
wat=~landm; near=ndi.binary_dilation(wat,iterations=int(32/PX))
ix=np.clip(((GX-X0)/PX).astype(int),0,MW-1); iz=np.clip(((GZ-Z0)/PX).astype(int),0,MH-1)
vw=wat[iz,ix]; vn=near[iz,ix]
dist=ndi.distance_transform_edt(~near)*PX; vd=dist[iz,ix]
T=np.maximum(T,1.2); T=np.minimum(T,0.6+vd*0.16+np.maximum(0,T-0.6)*np.clip(vd/220,0,1))   # kıyıdan içeri yumuşak yükseliş
T[vn]=0.6; T[vw]=-3.0
T=np.round(T*10).astype(np.int16)
def ground(x,z):
    fx=(np.asarray(x)-X0)/STEP; fz=(np.asarray(z)-Z0)/STEP
    i=np.clip(np.floor(fx).astype(int),0,NX-2); j=np.clip(np.floor(fz).astype(int),0,NZ-2); u=np.clip(fx-i,0,1); v=np.clip(fz-j,0,1)
    a=T[j,i]/10; b=T[j,i+1]/10; c=T[j+1,i]/10; d=T[j+1,i+1]/10
    return np.where(u+v<=1, a+(b-a)*u+(c-a)*v, d+(c-d)*(1-u)+(b-d)*(1-v))      # istemcideki üçgenlemeyle aynı
open(OUT+'/terrain.bin','wb').write(T.tobytes())
# ---------- zemin dokusu (parklar vb.) ----------
TW,TH=4096,3104; sx=W/TW; 
COL={'land':(205,180,142),'sea':(150,182,170),'park':(176,190,84),'grass':(190,192,104),'forest':(150,170,78),'cem':(170,180,110),'plaza':(214,198,168),'sand':(222,206,160),'pitch':(160,186,96)}
img=Image.new('RGB',(TW,TH),COL['sea']); dr=ImageDraw.Draw(img)
def fill(g,c):
    for p in (g.geoms if hasattr(g,'geoms') else [g]):
        if p.geom_type!='Polygon': continue
        dr.polygon([((x-X0)/sx,(z-Z0)/sx) for x,z in p.exterior.coords],fill=c)
        for i in p.interiors: dr.polygon([((x-X0)/sx,(z-Z0)/sx) for x,z in i.coords],fill=COL['land'])
fill(land,COL['land'])
GK={'park/park':'park','horticulture/garden':'park','managed/grass':'grass','cemetery/cemetery':'cem','recreation/playground':'park','recreation/pitch':'pitch','forest/forest':'forest','forest/wood':'forest','grass/grassland':'grass','grass/grass':'grass','shrub/scrub':'grass','sand/sand':'sand','pedestrian/pedestrian':'plaza'}
greens=[]
for src in ('land','land_use'):
    for k,r in base[src]:
        if k in GK:
            p=poly(r)
            if p is None or not p.intersects(area) or p.area<60: continue
            p=p.intersection(land)
            if p.is_empty: continue
            fill(p,COL[GK[k]])
            if GK[k] in('park','forest','cem'): greens.append((GK[k],p))
img=img.filter(__import__('PIL.ImageFilter',fromlist=['x']).GaussianBlur(0.8))
img.save(OUT+'/ground.jpg',quality=88); img.resize((TW//2,TH//2),Image.LANCZOS).save(OUT+'/ground_s.jpg',quality=86)
# ---------- ağaçlar ----------
rng=np.random.default_rng(7); trees=[]
for kind,p in greens:
    n=int(min(400,p.area*{'park':1/380,'forest':1/140,'cem':1/260}[kind])); x0,z0,x1,z1=p.bounds
    if n<1: continue
    xs=rng.uniform(x0,x1,n*3); zs=rng.uniform(z0,z1,n*3); import shapely; ok=shapely.contains_xy(p,xs,zs)
    for x,z in list(zip(xs[ok],zs[ok]))[:n]: trees.append((x,z))
trees=np.array([t for t in trees if X0<t[0]<X0+W and Z0<t[1]<Z0+D],dtype=np.float32); ty=ground(trees[:,0],trees[:,1]).astype(np.float32)
ta=np.column_stack([trees[:,0],ty,trees[:,1],rng.uniform(0.8,1.35,len(trees)).astype(np.float32)]).astype(np.float32)
open(OUT+'/trees.bin','wb').write(ta.tobytes())
# ---------- binalar ----------
B=json.loads(gzip.open(SRC+'/overture_buildings.json.gz','rt').read())
old=[]  # eski haritanın yükseklikleri (v1 verisi)
V1=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../istanbul3d/data/')
for f,k in [('scene.json','buildings'),('wm14_besiktas.json','buildings'),('wm17_asia.json','buildings'),('wm13_haydarpasa.json','detail_buildings')]:
    try:
        for b in json.load(open(V1+f))[k]:
            try: r=b['p'][0][0]; old.append((sum(r[0::2])/(len(r)//2),sum(r[1::2])/(len(r)//2),b['h']))
            except Exception: pass
    except Exception as e: print('v1 skip',f,e)
OG=collections.defaultdict(list)
for x,z,h in old: OG[(int(x//20),int(z//20))].append((x,z,h))
def oldh(x,z):
    best=None;bd=81
    for dx in(-1,0,1):
        for dz in(-1,0,1):
            for ox,oz,h in OG.get((int(x//20)+dx,int(z//20)+dz),()):
                d=(ox-x)**2+(oz-z)**2
                if d<bd: bd=d;best=h
    return best
# GlobalBuildingAtlas LoD1 yükseklikleri (CC BY-NC 4.0) — OSM kimliğiyle eşlenmiş, merkez noktasıyla aranır
GG=collections.defaultdict(list)
try:
    for x,z,h,v in json.load(open(SRC+'/gba_heights.json'))['osm']: GG[(int(x//10),int(z//10))].append((x,z,h))
except Exception as e: print('gba skip',e)
def gbah(x,z):
    best=None;bd=16
    for dx in(-1,0,1):
        for dz in(-1,0,1):
            for ox,oz,h in GG.get((int(x//10)+dx,int(z//10)+dz),()):
                d=(ox-x)**2+(oz-z)**2
                if d<bd: bd=d;best=h
    return best
recs=[]; st=collections.Counter(); KH=collections.defaultdict(list)
for rings,h,fl,osm,cls,name in B:
    r=rings[0]; n=len(r)//2
    if n<3: continue
    xs=np.array(r[0::2]); zs=np.array(r[1::2]); a=0.5*abs(np.dot(xs,np.roll(zs,-1))-np.dot(zs,np.roll(xs,-1)))
    if a<14: st['tiny']+=1; continue
    cx,cz=xs.mean(),zs.mean()
    if not(X0+5<cx<X0+W-5 and Z0+5<cz<Z0+D-5): continue
    if not landm[min(MH-1,int((cz-Z0)/PX)),min(MW-1,int((cx-X0)/PX))]: st['in_sea']+=1; continue
    src=0
    if h: src=1
    elif fl: h=fl*3.1+1.0; src=1
    else:
        gh=gbah(cx,cz)
        if gh and gh>=2.5: h=gh+0.8; src=3
        else:
            o=oldh(cx,cz)
            if o: h=o; src=2
    if src: KH[(int(cx//300),int(cz//300))].append(h)
    recs.append([xs,zs,a,cx,cz,h,src]); st['src%d'%src]+=1
# simge yapıların altındaki sıradan binalar atlanır (yerlerine eski haritadan pişirilen modeller gelir; bkz. bake_landmarks)
HERE=os.path.dirname(os.path.abspath(__file__))
if os.environ.get('DUMP_FP'):
    import pickle; pickle.dump([(r[0],r[1],r[3],r[4]) for r in recs],open(os.environ['DUMP_FP'],'wb'))
try:
    SK=set(tuple(p) for p in json.load(open(HERE+'/lm_skip.json')))
    n0=len(recs); recs=[r for r in recs if (round(float(r[3]),1),round(float(r[4]),1)) not in SK]; print('landmark skip',n0-len(recs))
except Exception as e: print('no lm_skip',e)
def med(v): v=sorted(v); return v[len(v)//2]
for i,rc in enumerate(recs):
    xs,zs,a,cx,cz,h,src=rc
    if not src:
        loc=[]
        for dx in(-1,0,1):
            for dz in(-1,0,1): loc+=KH.get((int(cx//300)+dx,int(cz//300)+dz),[])
        b=med(loc) if len(loc)>=10 else 11.5
        if a<45: b=min(b,6.5)
        elif a>1800: b=min(b,10.5)
        h=b*(0.78+0.44*((math.sin(i*12.9898)*43758.5453)%1))
    rc[5]=float(max(3.0,min(h,140)))
print(st,'buildings',len(recs))
def rnd(i,k): v=math.sin((i+1)*12.9898+k*78.233)*43758.5453; return v-math.floor(v)
regs=collections.defaultdict(list)
for i,(xs,zs,a,cx,cz,h,src) in enumerate(recs):
    if len(xs)>60:  # çok ayrıntılı oturumları sadeleştir
        p=Polygon(list(zip(xs,zs))).simplify(0.8)
        if p.geom_type=='Polygon' and len(p.exterior.coords)>3: c=np.array(p.exterior.coords[:-1]); xs,zs=c[:,0],c[:,1]
        if len(xs)>250: continue
    g=ground(xs,zs); base_y=float(g.min()); top=float(g.max())-base_y   # eğimde: duvar en alçak köşeden başlar
    # çatı türü: 0 düz, 1 kırma (dikdörtgen), 2 çekme (mansard benzeri)
    roof=0; n=len(xs)
    if a<1100 and h<34:
        roof=1 if n==4 else (2 if n<=10 else 0)
    if a>=1100 or h>=34: wall=int(rnd(i,3)*9); rc=7+int(rnd(i,5)*4)           # düz çatı renkleri (flats)
    else: wall=int(rnd(i,3)*9); k=rnd(i,5); rc=6 if k>0.93 else int(k/0.93*6)
    rx=int((cx-X0)//REG); rz=int((cz-Z0)//REG); ox=X0+rx*REG-200; oz=Z0+rz*REG-200     # 200 m pay: taşan köşeler için
    q=lambda v,o: np.clip(np.round((v-o)/0.04),0,65535).astype(np.uint16)
    flags=roof|(8 if a<70 else 0)|(int(rnd(i,9)*8)<<4)
    regs[(rx,rz)].append(struct.pack('<BBBBHh',n,flags,wall,rc,int(round((h+top)*10)),int(round(base_y*10)))+np.column_stack([q(xs,ox),q(zs,oz)]).tobytes())
tot=0
for (rx,rz),L in regs.items():
    d=struct.pack('<I',len(L))+b''.join(L); open(OUT+'/b_%d_%d.bin'%(rx,rz),'wb').write(d); tot+=len(d)
print('building bytes',tot)
# ---------- yollar ----------
segs=json.loads(gzip.open(SRC+'/overture_roads.json.gz','rt').read())
CLS={'motorway':(0,15),'trunk':(0,14),'primary':(0,11),'secondary':(0,9),'tertiary':(1,7.5),'residential':(1,5.5),'unclassified':(1,5.5),'living_street':(1,4.5),'service':(2,3.4),'pedestrian':(3,4.5),'footway':(3,2.2),'steps':(3,2.2)}
rreg=collections.defaultdict(list); nr=0
for cl,fl in segs:
    if cl not in CLS: continue
    k,w=CLS[cl]; pts=[(fl[i],fl[i+1]) for i in range(0,len(fl),2)]
    if cl in('footway','steps') and LineString(pts).length<25: continue
    cx=sum(p[0] for p in pts)/len(pts); cz=sum(p[1] for p in pts)/len(pts)
    if not(X0<cx<X0+W and Z0<cz<Z0+D): continue
    # Boğaz köprüsü: 600 m'den uzun tek kenar köprü açıklığıdır; o kenar çizilmez (köprü modeli main.js'de kurulur), yol iki parçaya bölünür
    parts=[[pts[0]]]
    for a,b in zip(pts,pts[1:]):
        if cl=='motorway' and math.hypot(b[0]-a[0],b[1]-a[1])>600 and 3900<a[0]<5300: parts.append([b])
        else: parts[-1].append(b)
    for pts in parts:
        if len(pts)<2: continue
        rx=int((cx-X0)//REG); rz=int((cz-Z0)//REG); ox=X0+rx*REG-1000; oz=Z0+rz*REG-1000
        pts=pts[:255]; a=np.array(pts); q=np.clip(np.round((a-[ox,oz])/0.08),0,65535).astype(np.uint16)
        rreg[(rx,rz)].append(struct.pack('<BBB',k,int(w*10),len(pts))+q.tobytes()); nr+=1
for (rx,rz),L in rreg.items(): open(OUT+'/r_%d_%d.bin'%(rx,rz),'wb').write(struct.pack('<I',len(L))+b''.join(L))
print('roads',nr)
# ---------- deniz çokgenleri + meta ----------
def ring(c): return [round(v,1) for xy in list(c)[:-1] for v in xy]
meta={'x0':X0,'z0':Z0,'w':W,'d':D,'step':STEP,'nx':NX,'nz':NZ,'reg':REG,'rx':RX,'rz':RZ,'origin':[LON0,LAT0],'k':[KX,KZ],
 'regions':sorted(['%d_%d'%k for k in regs]),'roadRegions':sorted(['%d_%d'%k for k in rreg]),'trees':len(ta),'buildings':len(recs),
 'sea':[[ring(g.exterior.coords)]+[ring(i.coords) for i in g.interiors if Polygon(i).area>60] for g in seas],
 'palette':{'walls':["#f2e6d0","#ead7b7","#f5efe4","#e8c9a0","#e9e4dc","#f0d9c4","#e6d2b0","#efe1c6","#dcd6cc"],'roofs':["#c8643b","#b5523a","#d4793f","#a94a35","#d98f4e","#bf5f45","#8c8f93","#d9d2c5","#cfc8bb","#e2dccf","#c9c3b8"]},
 'credits':'Bina yükseklikleri: GlobalBuildingAtlas (Zhu et al. 2025, CC BY-NC 4.0). Binalar/yollar: Overture Maps (OpenStreetMap contributors, Microsoft ML Buildings; ODbL). Arazi: Copernicus DEM GLO-30 (© DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018, provided under COPERNICUS by the European Union and ESA).'}
json.dump(meta,open(OUT+'/meta.json','w'),ensure_ascii=False,separators=(',',':'))
print('done',{f:os.path.getsize(OUT+'/'+f)//1024 for f in ['terrain.bin','ground.jpg','ground_s.jpg','trees.bin','meta.json']})
