# yeni modelin yazilim onizlemesi
from k3 import *; import pickle,sys
def model(key='e'):
    Y=pickle.load(open(D+'yer_%s.pkl'%key,'rb')); P,I,U=scan(); s=pickle.load(open(D+'sahne.pkl','rb')); Ik=I[s[3]]; VX=[];VU=[];TR=[];TP=[];TC=[];off=0
    for i,c in enumerate(Y['CH']):
        if c['tip']=='t': VX.append(P[c['vs']]); q=np.searchsorted(c['vs'],Ik[c['tri']])
        else: VX.append(c['X']); q=c['q']
        sf=c['sayfa']; VU.append(Y['pos'][i]/[Y['W'],Y['H'][sf]]); TR.append(q+off); TP.append(np.full(len(q),sf)); TC.append(np.full(len(q),i)); off+=len(VX[-1])
    return np.concatenate(VX).astype(float),np.concatenate(TR).astype(np.int32),np.concatenate(VU).astype(np.float32),np.concatenate(TP),np.concatenate(TC),Y
_m={}
def bol2(V,T,mx=.4):
    src=np.arange(len(T))
    while True:
        e=np.stack([np.linalg.norm(V[T[:,(i+1)%3],:3]-V[T[:,i],:3],axis=1) for i in range(3)],1); g=e.max(1)>mx
        if not g.any(): return V,T,src
        t=T[g]; n=len(V); m=[(V[t[:,0]]+V[t[:,1]])/2,(V[t[:,1]]+V[t[:,2]])/2,(V[t[:,2]]+V[t[:,0]])/2]; k=len(t); V=np.concatenate([V]+m); a,b,c=n+np.arange(k),n+k+np.arange(k),n+2*k+np.arange(k); T=np.concatenate([T[~g],np.stack([t[:,0],a,c],1),np.stack([a,t[:,1],b],1),np.stack([c,b,t[:,2]],1),np.stack([a,b,c],1)]).astype(np.int32); src=np.concatenate([src[~g]]+[src[g]]*4)
def cizim(p,t,fov=75,W=900,H=600,key='e',ss=1):
    if key not in _m: _q=model(key); _V,_T,_s=bol2(np.concatenate([_q[0],_q[2].astype(float)],1),_q[1]); _m[key]=((_V[:,:3],_T,_V[:,3:].astype(np.float32),_q[3][_s],_q[4][_s],_q[5]),[np.array(Image.open(D+'son_%s%d.png'%(key,k))) for k in (0,1)])
    (VX,TR,VU,TP,TC,Y),TT=_m[key]; cam=look(p,t,fov,W*ss,H*ss); uv,z=cam.proj(VX); zb,tid,b1,b2=raster(uv,z,TR,cam.W,cam.H,.05); m=tid>=0; q=np.where(m,tid,0); b0=1-b1-b2; u=VU[TR[q,0]]*b0[...,None]+VU[TR[q,1]]*b1[...,None]+VU[TR[q,2]]*b2[...,None]; o=np.zeros((cam.H,cam.W,3),np.uint8); o[:]=(255,0,255)
    for k in (0,1):
        T=TT[k]; h,w=T.shape[:2]; c=cv2.remap(T,(u[...,0]*w-.5).astype(np.float32),(u[...,1]*h-.5).astype(np.float32),cv2.INTER_LINEAR); s=m&(TP[q]==k); o[s]=c[s]
    if ss>1: o=cv2.resize(o,(W,H),interpolation=cv2.INTER_AREA)
    return o
def sayfa(V,out,cols=2,**k):
    ims=[]
    for ad,p,t in V: g=cizim(p,t,**k); cv2.putText(g,ad,(8,20),0,.6,(255,255,0),2); ims.append(g)
    while len(ims)%cols: ims.append(np.zeros_like(ims[0]))
    cv2.imwrite(D+'shots/'+out,np.vstack([np.hstack(ims[i:i+cols]) for i in range(0,len(ims),cols)])[...,::-1],[1,88]); print(out)
V1=[('dis narteks guneye',(-11.9,-2.2,-8.5),(-11.6,-2.3,3)),('dis narteks kuzeye',(-11.9,-2.2,3),(-11.7,-2.3,-9)),('ic narteks guneye',(-6.7,-2.2,-5.5),(-6.6,-1.6,3)),('ic narteks kuzeye',(-6.7,-2.2,3),(-6.6,-1.7,-8)),('ana kapi',(-13.2,-2.2,-2.1),(-6,-1.9,-2.1)),('Deesis',(-7.9,-2.2,2.4),(-4.3,-.7,2.5))]
V2=[('parekklesion doguya',(-1.5,-2.2,9.7),(9,-1.6,9.7)),('parekklesion batiya',(9.5,-2.2,9.7),(-1,-1.7,9.7)),('par kuzey duvar',(5.5,-2.2,11.2),(5.5,-2.0,6.5)),('par guney duvar',(5.5,-2.2,8.0),(5.5,-1.9,12.6)),('bati bolumu',(-3.8,-2.2,9.5),(-12,-2.0,9.4)),('guney kapisi',(-6.6,-2.2,9.6),(-6.6,-2.0,2))]
V3=[('par kubbe',(1.96,-2.2,9.7),(1.95,7,9.72)),('guney kubbe',(-6.6,-2.2,1.8),(-6.68,7,2.36)),('kuzey kubbe',(-6.6,-2.2,-9.0),(-6.4,5,-9.7)),('kuzey kapisi',(-11.4,-2.2,-7.6),(-11.4,-2.0,-12)),('Pantokrator',(-11.9,-2.2,-2.1),(-9.3,.4,-2.1)),('Anastasis',(10,-2.2,9.7),(13.6,.9,9.75))]
V4=[('Deesis',(-7.9,-2.2,2.4),(-4.3,-.9,2.5)),('guney kapisi',(-6.6,-2.2,9.6),(-6.6,-2.0,2)),('dis dogu duvar',(-12.8,-2.2,-6),(-9.2,-2,-7)),('dis bati duvar',(-10.2,-2.2,2.5),(-14,-1.8,3.2)),('nis',(2.7,-2.2,10.5),(2.7,-1.8,6)),('ic bati duvar',(-5.2,-2.2,-6.2),(-8.3,-1.5,-6.6))]
if __name__=='__main__': sayfa(V4,'y4.jpg'); sayfa(V1,'y1.jpg'); sayfa(V2,'y2.jpg'); sayfa(V3,'y3.jpg')
