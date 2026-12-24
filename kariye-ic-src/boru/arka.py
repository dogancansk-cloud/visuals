# yeni modelde kalan delikler: hangi kabuk ucgenleri gorunuyor / one tasiyor
from son4 import *; import json,base64,time
def kabuk():
    s=open(D+'k/kshell.js').read(); i=s.index('{'); j=s.rindex('}'); K=json.loads(s[i:j+1]) if s[i+1]=='"' else None; return K
def bol(V,T,mx=.35):
    V=V.copy(); T=T.copy(); src=np.arange(len(T))
    while True:
        e=np.stack([np.linalg.norm(V[T[:,(i+1)%3]]-V[T[:,i]],axis=1) for i in range(3)],1); g=e.max(1)>mx
        if not g.any(): return V,T,src
        t=T[g]; n=len(V); m=[(V[t[:,0]]+V[t[:,1]])/2,(V[t[:,1]]+V[t[:,2]])/2,(V[t[:,2]]+V[t[:,0]])/2]; k=len(t); V=np.concatenate([V]+m); a,b,c=n+np.arange(k),n+k+np.arange(k),n+2*k+np.arange(k); T=np.concatenate([T[~g],np.stack([t[:,0],a,c],1),np.stack([a,t[:,1],b],1),np.stack([c,b,t[:,2]],1),np.stack([a,b,c],1)]).astype(np.int32); src=np.concatenate([src[~g]]+[src[g]]*4)
if __name__=='__main__':
    K=kabuk(); b=lambda a:base64.b64decode(a); pos=np.frombuffer(b(K['pos']),np.int16).reshape(-1,3)/100.; idx=np.frombuffer(b(K['idx']),np.uint32 if K.get('i32') else np.uint16).reshape(-1,3).astype(np.int32); col=np.frombuffer(b(K['col']),np.uint8).reshape(-1,3); print('kabuk',pos.shape,idx.shape); c=pos[idx].mean(1); naos=(c[:,2]<4.0)&((c[:,0]>-4.6)|((c[:,0]>-5.0)&(c[:,2]>-3.1)&(c[:,2]<-1.1))); print('naos ucgen',naos.sum()); np.savez(D+'kabuk.npz',pos=pos,idx=idx,col=col,naos=naos)
    (VX,TR,VU,TP,TC,Y)=model('e'); w=np.load(D+'walk2.npz'); m=w['m']; zn=w['zone']; x0,z0,r=float(w['x0']),float(w['z0']),float(w['r']); pts=[]
    for j in range(3,m.shape[0],7):
        for i in range(3,m.shape[1],7):
            if m[j,i] and zn[j,i] in (1,2,3): pts.append((x0+(i+.5)*r,z0+(j+.5)*r))
    VX,TR,_s=bol(VX,TR); pos0=pos; pos,J0,ks=bol(pos,idx); print('ince ucgen',len(TR),len(J0)); print('bakis noktasi',len(pts)); from zem import floor
    W,H=300,230; gor=np.zeros(len(idx),np.int64); tas=np.zeros(len(idx),np.int64); gn=np.zeros(len(idx),np.int64); delik=0; top=0; kayit=[]; t0=time.time(); J=J0
    # yakin duzlem icin ince ucgen: buyuk levhalar bolunur
    big=np.linalg.norm(VX[TR[:,1]]-VX[TR[:,0]],axis=1)>.0
    for k,(x,z) in enumerate(pts):
        y=float(floor(np.array([x]),np.array([z])).ravel()[0])+1.6
        for yaw in range(0,360,45):
            for pit in (-35,8,52):
                a=np.radians(yaw+ (k%3)*15); p=np.radians(pit); f=np.array([np.cos(p)*np.cos(a),np.sin(p),np.cos(p)*np.sin(a)]); cam=look((x,y,z),(x+f[0],y+f[1],z+f[2]),72,W,H); uv,zz=cam.proj(VX); zb,tid,_,_=raster(uv,zz,TR,W,H,.04); h=tid<0; uv2,z2=cam.proj(pos); zs,ts,_,_=raster(uv2,z2,J,W,H,.04); on=(ts>=0)&(tid>=0)&(zs<zb-.004)
                if on.any(): np.add.at(tas,ks[ts[on]],1)
                if h.any():
                    s=h&(ts>=0); np.add.at(gor,ks[ts[s]],1); delik+=(h&(ts>=0)&~naos[ks[np.maximum(ts,0)]]).sum(); nn=(h&((ts<0)|(~naos[ks[np.maximum(ts,0)]]))).sum(); 
                    if nn>25: kayit.append((int(nn),round(x,2),round(z,2),yaw+(k%3)*15,pit))
                top+=W*H
    print('sure',round(time.time()-t0),'delik orani %.4f%%'%(100*delik/top)); kayit.sort(reverse=True); print(kayit[:25],len(kayit)); np.savez(D+'arka.npz',gor=gor,tas=tas); g=(gor>0)&~naos; print('gorunen naos disi',g.sum(),'bunlardan one tasan',(g&(tas>0)).sum(),'naosta one tasan',(naos&(tas>0)).sum())
