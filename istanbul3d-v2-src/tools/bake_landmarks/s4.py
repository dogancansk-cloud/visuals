# Eski haritadan çıkarılan simge yapı üçgenlerini yeni araziye oturtur, kaynak yapar ve 1 km'lik karolara yazar.
import pickle, json, numpy as np, struct, os, sys, collections
from scipy import ndimage as ndi
OUT='/home/claude/visuals_new/istanbul3d-v2/data/lm'; os.makedirs(OUT,exist_ok=True)
for f in os.listdir(OUT): os.remove(OUT+'/'+f)
X0,Z0,NX,NZ,STEP=-6300,-3900,513,389,25
og=np.maximum(np.load('oldground.npy'),0)
ng=np.maximum(np.frombuffer(open('/home/claude/visuals_new/istanbul3d-v2/data/terrain.bin','rb').read(),dtype=np.int16).reshape(NZ,NX)/10.0,0)
diff=ndi.gaussian_filter(ng-og,1.6)
def samp(G,x,z):
    i=np.clip((x-X0)/STEP,0,NX-1.001); j=np.clip((z-Z0)/STEP,0,NZ-1.001); i0=i.astype(int); j0=j.astype(int); fx=i-i0; fz=j-j0
    return G[j0,i0]*(1-fx)*(1-fz)+G[j0,i0+1]*fx*(1-fz)+G[j0+1,i0]*(1-fx)*fz+G[j0+1,i0+1]*fx*fz
import gzip
from PIL import Image, ImageDraw
_im=Image.new('L',(3200,2425),0); _d=ImageDraw.Draw(_im)
for cl,fl in json.loads(gzip.open('/mnt/user-data/uploads/istanbul3d_osm/overture_roads.json.gz','rt').read()):
    if cl in('footway','steps','path','pedestrian','cycleway'): continue
    _d.line([((fl[i]-X0)/4,(fl[i+1]-Z0)/4) for i in range(0,len(fl),2)],fill=1,width=25)
_w=np.kron((np.frombuffer(open('/home/claude/visuals_new/istanbul3d-v2/data/terrain.bin','rb').read(),dtype=np.int16).reshape(NZ,NX)<3).astype(np.uint8),np.ones((7,7),np.uint8))[:2425,:3200]
RM=np.zeros((2425,3200),bool); RM[:_w.shape[0],:_w.shape[1]]=(np.array(_im)[:_w.shape[0],:_w.shape[1]]>0)&(_w>0)
P=[];C=[]
for e,pos,col in pickle.load(open('whole.pkl','rb')):
    if e['name']=='x_landmarks':   # eski (yanlış yerdeki) Boğaz köprüsü alınmaz; yenisi main.js'de kurulur
        cx=pos[:,0::3].mean(1)-3975; cz=pos[:,2::3].mean(1)+2595; t=cx*0.9512+cz*0.3086; pr=np.abs(cx*0.3086-cz*0.9512); k=~((pr<45)&(t>-700)&(t<1900)); pos=pos[k]; col=col[k]
    if e['name']=='halic-deck':    # karayolu köprülerinin eski tabliyeleri alınmaz (yenisi yol verisinden kurulur); metro köprüsü kalır
        k=~RM[np.clip(((pos[:,2::3].mean(1)-Z0)/4).astype(int),0,RM.shape[0]-1),np.clip(((pos[:,0::3].mean(1)-X0)/4).astype(int),0,RM.shape[1]-1)]; pos=pos[k]; col=col[k]
    P.append(pos);C.append(col)
for pos,col in pickle.load(open('generic.pkl','rb')): P.append(pos);C.append(col)
P=np.concatenate(P).astype(np.float64); C=np.concatenate(C)
C=np.round(255*(1-(1-C/255.0)**1.7)).astype(np.uint8)   # eski harita daha parlak pozlanıyordu; koyu kurşun/taş tonlarını aynı görünüme çıkar
_cx=P[:,0::3].mean(1); _cz=P[:,2::3].mean(1); _near=(np.hypot(_cx+496,_cz-387)<330)|(np.hypot(_cx+1193,_cz+122)<200)
_k=~(RM[np.clip(((_cz-Z0)/4).astype(int),0,RM.shape[0]-1),np.clip(((_cx-X0)/4).astype(int),0,RM.shape[1]-1)]&_near); P=P[_k]; C=C[_k]   # karayolu köprülerinin üstündeki eski parçalar
print('tris',len(P))
V=P.reshape(-1,3); x=V[:,0]; z=V[:,2]
inmap=(x>X0)&(x<X0+12800)&(z>Z0)&(z<Z0+9700)
low=V[:,1]<samp(np.maximum(np.load('oldground.npy'),0),x,z)+0.5
V[:,1]+=samp(diff,x,z); V[low,1]-=3.0
P=V.reshape(-1,9); ok=inmap.reshape(-1,3).all(1); P=P[ok]; C=C[ok]
# dejenere üçgenleri at
a=P[:,3:6]-P[:,0:3]; b=P[:,6:9]-P[:,0:3]; ar=np.linalg.norm(np.cross(a,b),axis=1); ok=ar>1e-4; P=P[ok]; C=C[ok]
print('kept',len(P))
T=1000; cx=P[:,0::3].mean(1); cz=P[:,2::3].mean(1); ti=((cx-X0)//T).astype(int); tj=((cz-Z0)//T).astype(int)
idx=[]; tot=0; totv=0
for (i,j) in sorted(set(zip(ti,tj))):
    m=(ti==i)&(tj==j); p=P[m].reshape(-1,3); c=C[m].reshape(-1,3)
    ox=X0+i*T-300; oz=Z0+j*T-300
    q=np.empty((len(p),3),np.int64); q[:,0]=np.round((p[:,0]-ox)/0.05); q[:,1]=np.round((p[:,1]+60)/0.05); q[:,2]=np.round((p[:,2]-oz)/0.05); q=np.clip(q,0,65535)
    key=np.concatenate([q,c.astype(np.int64)],1)
    u,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.reshape(-1)
    nv=len(u); ni=len(inv)
    d=struct.pack('<IIff',nv,ni,ox,oz)+u[:,:3].astype('<u2').tobytes()+u[:,3:].astype(np.uint8).tobytes()
    d+=b'\0'*((-len(d))%4)+(inv.astype('<u2') if nv<65536 else inv.astype('<u4')).tobytes()
    open(OUT+'/lm_%d_%d.bin'%(i,j),'wb').write(d); idx.append([int(i),int(j),round(float(p[:,0].mean()),0),round(float(p[:,2].mean()),0),ni//3]); tot+=len(d); totv+=nv
json.dump({'tile':T,'tiles':idx},open(OUT+'/index.json','w'),separators=(',',':'))
print('tiles',len(idx),'bytes',tot,'verts',totv,'tris',sum(t[4] for t in idx))
