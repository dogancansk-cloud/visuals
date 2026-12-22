# v2 haritasındaki büyük cami modellerini ayıklar: cami merkezini içeren, havadan bitişik küme; dışarı taşan parçalar atılır
import numpy as np,cv2,json,pickle
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from montab import T
B=np.load('gen/v2lm.npz');P=B['p'].astype(np.float64);I=B['i'].astype(np.int64);C=B['c']
CORE=[('Süleymaniye Camii',-1262,817),('Fatih Camii',-2456,415),('Şehzade Camii',-1826,1078),('Beyazıt Camii',-1141,1480),('Nuruosmaniye Camii',-721,1458),('Rüstem Paşa Camii',-863,645),('Yeni Cami',-585,725)]
YOK=('Eyüp','Cihangir','Arap','Kadıköy İskele','Beylerbeyi')   # bugünkü yapı 1786'dan sonra
SEC=('Yavuz Sultan Selim','Mihrimah Sultan Camii (Edirnekapı)','Sokullu Mehmet Paşa Camii (Kadırga)','Laleli','Azapkapı Sokullu','Kılıç Ali Paşa')
CAND=CORE+[(t[0],t[1],t[2]) for t in T if any(t[0].startswith(y) for y in SEC)]
SINIR={'Rüstem Paşa Camii':[(8,-30),(-29,4),(-13,27),(14,23),(29,8)]}
u,inv=np.unique(np.round(P*50).astype(np.int64),axis=0,return_inverse=True);inv=inv.ravel();cen=P[I].mean(1);S=.5;R=80;OUT=[];sheet=[]
for n,x,z in CAND:
    m=np.nonzero((abs(cen[:,0]-x)<R)&(abs(cen[:,2]-z)<R))[0]
    if len(m)<150: print('yok',n,len(m));continue
    F=inv[I[m]];q,f=np.unique(F,return_inverse=True);f=f.reshape(-1,3);k,l=connected_components(coo_matrix((np.ones(2*len(f)),(np.r_[f[:,0],f[:,1]],np.r_[f[:,1],f[:,2]])),shape=(len(q),len(q))),directed=False);fl=l[f[:,0]]
    V=P[I[m]];N=np.cross(V[:,1]-V[:,0],V[:,2]-V[:,0]);ar=np.linalg.norm(N,axis=1)/2;sz=np.linalg.norm(V.max(1)-V.min(1),axis=1)
    H=int(2*R/S);im=np.zeros((H,H),np.uint8);px=lambda v:((v[...,[0,2]]-[x-R,z-R])/S).round().astype(np.int32)
    # iğne gibi üçgenleri (bozuk komşu artıkları) maskeye sokma
    L=np.stack([np.linalg.norm(V[:,a]-V[:,b],axis=1) for a,b in((0,1),(1,2),(2,0))]).max(0);thin=(2*ar/np.maximum(L,1e-6)<.6)&(L>9)
    col=C[I[m]].mean(1);red=(col[:,0]>col[:,2]*2.0)&(col[:,0]>80)&(ar>4);green=(col[:,1]>col[:,0]*1.25)&(col[:,1]>col[:,2]*1.25)
    ok=~(red|green)
    for t in V[ok&~thin]: cv2.fillConvexPoly(im,px(t),1)
    nl,lb=cv2.connectedComponents(im,connectivity=8);c0=lb[H//2-24:H//2+24,H//2-24:H//2+24];c0=c0[c0>0]
    if not len(c0): print('bos',n);continue
    b=np.bincount(lb[H//2-80:H//2+80,H//2-80:H//2+80].ravel(),minlength=nl);b[0]=0;b=b.argmax();mask=(lb==b).astype(np.uint8);mask=cv2.dilate(mask,np.ones((5,5)))
    if n in SINIR:
        q_=np.zeros_like(mask);cv2.fillPoly(q_,[((np.array(SINIR[n])+R)/S).astype(np.int32)],1);mask&=q_
    p=px(V).clip(0,H-1);inside=mask[p[...,1],p[...,0]].all(1)
    keep=np.zeros(len(m),bool);cnt=np.bincount(fl,minlength=k);ic=np.bincount(fl,inside,k);keep=ok&(ic[fl]>=cnt[fl]*.999)&inside
    OUT.append(dict(n=n,x=x,z=z,V=V[keep],C=C[I[m]][keep],area=float((lb==b).sum()*S*S)));print(n,'ucgen',keep.sum(),'/',len(m),'taban',round((lb==b).sum()*S*S),'m2 y',V[keep][...,1].min().round(1),V[keep][...,1].max().round(1))
    A=np.full((300,300,3),90,np.uint8);kk=300/(2*60)
    W=V[keep];cw=C[I[m]][keep].mean(1);o=np.argsort(W[...,1].max(1))
    for j in o: cv2.fillPoly(A,[((W[j][:,[0,2]]-[x-60,z-60])*kk*8).astype(np.int32)],[int(e) for e in cw[j][::-1]],cv2.LINE_AA,3)
    cv2.putText(A,f'{n.encode("ascii","ignore").decode()[:26]} {keep.sum()}',(4,14),0,.42,(255,255,255),1);sheet.append(A)
import fast_simplification as fs
from ground import ground
mt=json.load(open('/home/claude/visuals/istanbul3d-v2/data/meta.json'));T2=np.frombuffer(open('/home/claude/visuals/istanbul3d-v2/data/terrain.bin','rb').read(),'<i2').reshape(mt['nz'],mt['nx'])/10
from scipy import ndimage as ndi
g2=lambda x,z:ndi.map_coordinates(T2,[np.clip((z-mt['z0'])/25,0,mt['nz']-1),np.clip((x-mt['x0'])/25,0,mt['nx']-1)],order=1)
def renk(c):
    c=c.astype(float);r,g,b=c[:,0],c[:,1],c[:,2];l=c@[.3,.59,.11];o=c.copy()
    lead=(b>r+6);o[lead]=np.array([122,140,160])*np.clip(.86+.28*(l[lead]-85)/80,.86,1.16)[:,None]
    dark=~lead&(l<88);o[dark]=(74,78,88)
    st=~lead&~dark&(r-b<95);o[st]=np.array([230,214,184])*np.clip(l[st]/222,.8,1.04)[:,None]
    return o.clip(0,255)
VV=[];II=[];CC=[];n0=0;INFO=[]
for d in OUT:
    V=d['V'];fx=V.reshape(-1,3);dy=float(np.median(ground(fx[:,0],fx[:,2])-g2(fx[:,0],fx[:,2])));sp=np.ptp(ground(fx[:,0],fx[:,2])-g2(fx[:,0],fx[:,2]))
    c=renk(d['C'].reshape(-1,3));key=np.c_[np.round(fx*40),np.round(c/10)].astype(np.int64);uu,ii=np.unique(key,axis=0,return_inverse=True);F=ii.reshape(-1,3);PP=np.zeros((len(uu),3));PP[ii.ravel()]=fx;CO=np.zeros((len(uu),3));CO[ii.ravel()]=c
    F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,0]!=F[:,2])];k,l=connected_components(coo_matrix((np.ones(2*len(F)),(np.r_[F[:,0],F[:,1]],np.r_[F[:,1],F[:,2]])),shape=(len(uu),len(uu))),directed=False);fl=l[F[:,0]];o=np.argsort(fl,kind='stable');F=F[o];fl=fl[o];bb=np.r_[0,np.nonzero(np.diff(fl))[0]+1,len(fl)];a=0
    for s_,e_ in zip(bb[:-1],bb[1:]):
        v,t=np.unique(F[s_:e_],return_inverse=True);t=t.reshape(-1,3);W=PP[v];cc=CO[v];sz=np.linalg.norm(np.ptp(W,axis=0))
        if sz<.9: continue
        tg=int(max(16,15*sz**.75))
        if len(t)>max(tg*1.2,30):
            W2,t2=fs.simplify(W.astype(np.float32),t.astype(np.int32),target_count=tg,agg=5)
            if len(t2)>8: W,t=W2.astype(float),t2;cc=np.repeat(cc.mean(0)[None],len(W),0)
        W=W.copy();W[:,1]+=dy;VV.append(W);II.append(t+n0);CC.append(cc);n0+=len(W);a+=len(t)
    print(d['n'],'ucgen',len(V),'->',a,'dy',round(dy,1),'egim farki',round(float(sp),1));INFO.append([d['n'],d['x'],d['z']])
np.savez_compressed('gen/v2mos.npz',v=np.vstack(VV).astype(np.float32),i=np.vstack(II).astype(np.int32),c=np.vstack(CC).round().astype(np.uint8));json.dump(INFO,open('gen/v2mos.json','w'),ensure_ascii=False);print('toplam',sum(map(len,II)))
while len(sheet)%7: sheet.append(np.zeros((300,300,3),np.uint8))
cv2.imwrite('mosk.png',np.vstack([np.hstack(sheet[i:i+7]) for i in range(0,len(sheet),7)]))
