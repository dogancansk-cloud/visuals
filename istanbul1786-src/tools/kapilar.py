# Sur kapıları (adlar ve yerler Kauffer 1786'dan; kara surunda OSM kapı noktaları) + Yedikule çevresinde sur düzeltmesi -> yapi/kapi.json, gen/surfix.json
import json,math
from shapely.geometry import LineString,Point
wv=json.load(open('/tmp/v/istanbul3d-v2/data/walls.json'));tr=json.load(open('traced.json'))
# --- kara surları: ana sur, ön sur ve hendek duvarı üçlü kayıt; güney yarıda ana sur iki kez çizilmiş (dıştaki aslında ön sur)
L=[b for b in wv['b'] if b[0]<-2900 and not(b[1]>2250 and b[0]>-4600)];TR=[];TEK=[]
i=0
while i<len(L):
    if L[i][6]==0 and i+2<len(L) and L[i+1][6]==1 and L[i+2][6]==2 and abs(L[i][2]-L[i+1][2])<.1: TR.append([L[i],L[i+1],L[i+2]]);i+=3
    else: TEK.append(L[i]);i+=1
rol=[None]*len(TR)
for a in range(len(TR)):
    b=TR[a][0];d=(math.cos(b[5]),-math.sin(b[5]))
    for e in range(len(TR)):
        c=TR[e][0]
        if e==a or b[1]<1900 or abs(math.sin(b[5]-c[5]))>.08 or b[2]<12 or c[2]<12: continue
        dx,dz=c[0]-b[0],c[1]-b[1];al=dx*d[0]+dz*d[1];pr=abs(-dx*d[1]+dz*d[0]);ov=min(b[2]/2,al+c[2]/2)-max(-b[2]/2,al-c[2]/2)
        if 8<pr<20 and ov>.5*min(b[2],c[2]): rol[a if dx>0 else e]='dis';rol[e if dx>0 else a]='ic'   # x'i küçük olan dışta
B=[];say=dict(dis=0,ic=0)
for t,r in zip(TR,rol):
    if r: say[r]+=1
    if r=='dis': m=list(t[0]);m[3],m[4],m[6]=8.0,3.8,1;B+=[m,t[2]]
    elif r=='ic': B.append(t[0])
    else: B+=t
B+=TEK;print('kara suru: uclu',len(TR),'rol',say)
# --- Yedikule: hisarın çevresindeki karışık parçalar çıkar, yerine temiz hat
Rg=lambda x,z:-4862<x<-4588 and 3232<z<3546
n0=len(B);B=[b for b in B if not Rg(b[0],b[1])];T=[t for t in wv['t'] if t[1]<-2900 and not Rg(t[1],t[2])]
def ek(P,H,Tk,k,gap=0):
    for a,b in zip(P[:-1],P[1:]): l=math.hypot(b[0]-a[0],b[1]-a[1]);B.append([round((a[0]+b[0])/2,1),round((a[1]+b[1])/2,1),round(l+Tk*.7,1),H,Tk,round(-math.atan2(b[1]-a[1],b[0]-a[0]),4),k])
ek([(-4783,3237),(-4763,3289)],12,4.8,0);ek([(-4743,3467),(-4801,3538)],12,4.8,0)
ek([(-4815,3250),(-4806,3300),(-4797,3345),(-4786,3402),(-4781,3470),(-4822,3524)],8,3.8,1);ek([(-4834,3262),(-4826,3330),(-4812,3405),(-4806,3472),(-4838,3518)],1.5,1.2,2)
print('Yedikule cevresinde cikan',n0-len(B)+8)
# --- kapılar
H=LineString(tr['HALIC_SUR']).simplify(7);M=LineString(tr['MARMARA_SUR']).simplify(7);G=LineString(tr['GALATA_SUR']).simplify(7);K=[];Y=[]
def deniz(ad,x,z,hat,h,k):
    p0=Point(x,z);c=list(hat.coords);best=None                         # 45 m içindeki en uzun düz parça: kapı köşeye değil düze otursun
    for a,b in zip(c[:-1],c[1:]):
        q=LineString([a,b]);d=q.distance(p0);v=d-min(q.length,60)*.6
        if d<48 and (best is None or v<best[0]): best=(v,a,b,q)
    _,a,b,q=best;l=q.length;t=q.project(p0);t=min(max(t,min(9,l/2)),max(l-9,l/2));p=q.interpolate(t);K.append([round(p.x,1),round(p.y,1),round((b[0]-a[0])/l,4),round((b[1]-a[1])/l,4),11,5.4,h,1.9,4.2,0]);Y.append([ad,round(p.x),round(p.y),k,round(p.distance(p0))])
for ad,x,z,k in [('Ayvansaray Kapısı',-3055,-1765,'Haivan Hissari Kapoussi'),('Balat Kapısı',-2650,-1188,'Balat Kapoussi'),('Fener Kapısı',-2328,-768,'Fener Kapoussi'),('Petri Kapısı',-2140,-592,'Petrit Kapou'),('Yeni Aya Kapı',-2108,-545,'Yeni Kapou'),('Aya Kapı',-1985,-478,'Aia Kapoussi'),('Cibali Kapısı',-1762,-305,'Djubali Kapoussi'),('Unkapanı Kapısı',-1490,100,'Oun Kapaneu Kapoussi'),('Ayazma Kapısı',-1365,255,'Aiassma Kapoussi'),('Odun Kapısı',-1240,355,'Odoun Kapoussi'),('Zindan Kapısı',-1030,447,'Zindan Kapoussi'),('Balıkpazarı Kapısı',-690,620,'Balouk Bazar Kapoussi'),('Bahçekapı',-430,712,'Bakche Kapoussi')]: deniz(ad,x,z,H,12.5,k)
for ad,x,z,k in [('Ahırkapı',335,2205,'Ahour Kapoussi'),('Çatladıkapı',-575,2290,'Tchatladi Kapoussi'),('Kumkapı',-1200,2290,'Koum Kapoussi'),('Yenikapı',-1950,2245,'Ieni Kapoussi'),('Davutpaşa Kapısı',-2690,2270,'Daoud Pacha Kapoussi'),('Samatya Kapısı',-3810,2420,'Psamatia Kapoussi'),('Narlıkapı',-4161,3176,'Narle Kapou')]: deniz(ad,x,z,M,14.2,k)
for ad,x,z,k in [('Azapkapı',-945,-180,'Azab Kapoussi'),('Kürekçi Kapısı',-835,65,'Curetzi Kapoussi'),('Balıkpazarı Kapısı (Galata)',-610,160,'Balouck Bazar Kapoussi'),('Karaköy Kapısı',-400,130,'Kara Keui Kapoussi'),('Kurşunlu Kapı',-215,45,'Courchounlou Kapoussi'),('Mumhane Kapısı',-60,-15,'Momhana Kapoussi'),('Kireçkapı',60,-95,'Kire tche Kapoussi'),('Tophane Kapısı',130,-215,'Tophana Kapoussi'),('Meyit Kapısı',-800,-268,'Meit Kapoussi'),('Büyük Kule Kapısı',-545,-375,'Bouyouk Koule Kapou')]: deniz(ad,x,z,G,11.4,k)
def kara(ad,x,z,ux,uz,W,Hh,tow,k): K.append([x,z,ux,uz,W,7,Hh,2.3,4.4,tow]);Y.append([ad,round(x),round(z),k,0])
kara('Topkapı (sur kapısı)',-4430,205,.64,-.768,31,13,6,'Top Kapou');kara('Edirnekapı',-3757,-595,-.651,.759,31,13,6,'Ederne Kapoussi');kara('Eğrikapı',-3328,-1436,.03,1,12,13.4,0,'Egri Kapou');kara('Yedikule Kapısı',-4773,3263,.359,.933,12,13.4,0,'Iedikouleler Kapoussi')
for ad,x,z,k in [('Mevlanakapı',-4781,1042,'Mevla hane Ieni Kapoussi'),('Silivrikapı',-4803,1931,'Selivri Kapoussi'),('Belgradkapı',-4920,2617,'Kapalue Kapoussi, Porte bouchée')]: Y.append([ad,x,z,k,0])
K+=[[-4781.4,1042,.081,-.9967,34.5,7,13,2.4,4.4,6.4],[-4803.4,1931,.032,-.9995,39.5,7,13,2.2,4.2,5.6],[-4919.8,2616.6,.045,-.999,11.6,6,13,2.2,4.4,0,1]]
# kapının yerindeki burçları çıkar
def yakin(x,z,ks,pay):
    return any(abs((x-k[0])*k[2]+(z-k[1])*k[3])<k[4]/2+pay and abs(-(x-k[0])*k[3]+(z-k[1])*k[2])<14 for k in ks)
kk=[k for k in K if k[0]<-2900 and k[9]>0 or k[0]<-3300];n0=len(B),len(T);B=[b for b in B if not(b[6] in(3,4) and yakin(b[0],b[1],kk,3))];T=[t for t in T if not yakin(sum(t[1::2])/len(t[1::2]),sum(t[2::2])/len(t[2::2]),kk,3)];print('kapi yerinden cikan burc',n0[0]-len(B),n0[1]-len(T))
# kara kapılarının önünde ön sur ve hendek duvarı açılır
def bol(b,k):
    d=(math.cos(b[5]),-math.sin(b[5]));n=(-k[3],k[2]);dx,dz=k[0]-b[0],k[1]-b[1];den=d[0]*n[1]-d[1]*n[0]
    if abs(den)<.3: return [b]
    t=(dx*n[1]-dz*n[0])/den;px,pz=b[0]+d[0]*t,b[1]+d[1]*t;u=math.hypot(px-k[0],pz-k[1])
    if u>75 or abs(t)>b[2]/2+6: return [b]
    o=[]
    for s0,s1 in((-b[2]/2,t-6),(t+6,b[2]/2)):
        if s1-s0>3: c=list(b);m=(s0+s1)/2;c[0],c[1],c[2]=round(b[0]+d[0]*m,2),round(b[1]+d[1]*m,2),round(s1-s0,2);o.append(c)
    return o
for k in [k for k in K if k[0]<-3300 and k[7]>=2.2 and len(k)==10]: B=[q for b in B for q in (bol(b,k) if b[6] in(1,2) else [] if b[6]==4 and abs((b[0]-k[0])*k[2]+(b[1]-k[1])*k[3])<9 and math.hypot(b[0]-k[0],b[1]-k[1])<60 else [b])]
# örülü Belgradkapı: ön sur kapının yerinde kesilir
kb=K[-1];B=[q for b in B for q in (bol(b,kb) if b[6]==1 and math.hypot(b[0]-kb[0],b[1]-kb[1])<b[2]/2+14 else [b])]
# ön sura değmeyen ön burçlar ve kopuk hendek parçaları (güney yarıda hat düzeltilince açıkta kaldı)
O1=[LineString([(b[0]-math.cos(b[5])*b[2]/2,b[1]+math.sin(b[5])*b[2]/2),(b[0]+math.cos(b[5])*b[2]/2,b[1]-math.sin(b[5])*b[2]/2)]) for b in B if b[6]==1 and b[2]>=20]
n0=len(B);B=[b for b in B if not(b[1]>1900 and (b[6]==4 and min(q.distance(Point(b[0],b[1])) for q in O1)>4.5 or b[6]==2 and b[2]<16 or b[6]==1 and b[2]<18 and min(q.distance(Point(b[0],b[1])) for q in O1)>5))];print('acikta kalan',n0-len(B))
json.dump(K,open('yapi/kapi.json','w'));json.dump(dict(b=B,t=T,kapi=Y,K=K),open('gen/surfix.json','w'),ensure_ascii=False);print(len(K),'kapi');print([(y[0],y[4]) for y in Y if y[4]>12])
