# iki ayri yerlesim: masaustu (8192) ve telefon (4096). kilit mozaikler ayri parca
from son2 import *; from scipy.fft import rfft2,irfft2,next_fast_len; import sys,time
KES=[('Pantokrator',(-9.95,-8.55),(-.15,2.0),(-3.65,-.55),390,318),('Metokhites',(-5.25,-4.35),(-.15,1.75),(-3.6,-.9),390,318)]
OZ=[('Anastasis',(10.0,14.3),(-.6,2.6),(7.4,12.2),330,215),('Deesis',(-5.4,-4.2),(-2.2,3.2),(.1,4.9),210,165),('Petrus',(-5.1,-4.4),(-2.4,.7),(-5.0,-2.7),330,250),('Pavlus',(-5.1,-4.4),(-2.4,.7),(-1.6,.5),330,250)]
LT={'KG':(180,98),'KP':(190,112),'Zdis':(115,55),'Zpar':(90,42),'Zic':(110,55),'Zesik':(115,55),'Zgk':(70,40),'IEb':(40,24),'BSb':(75,40),'BNb':(75,40),'DSb':(50,30),'IN':(85,42),'KAN':(90,45),'KAS':(90,45),'GKw':(55,30),'GKe':(55,30),'GKk':(50,28),'BKa':(80,40),'PNg':(60,32),'PNk':(100,50),'DN':(165,85),'DS':(110,55),'BN':(110,55),'BS':(110,55),'ODk':(75,40),'KDk':(75,40)}
for a in ('S0','S1','S2','S3'): LT[a]=(100,50)
LT.update({'NKs':(150,75),'NKn':(150,75),'IEc':(70,36),'IEd':(70,36),'KDt':(70,36),'NKt':(75,38),'PNt':(55,30),'NKu':(150,75),'PNu':(120,60),'KK1':(110,55),'KK4':(110,55),'KK2':(55,30),'KK3':(55,30)})
for a in ('ODn','ODs','KDn','KDs'): LT[a]=(55,30)
for a in ('IW','IWk','IW2k','IW2','IS','IE','IE2','IE3'): LT[a]=(165,80)
for a in ('DE','DEk','DE2k','DE2','DW','DW2'): LT[a]=(135,66)
for a in ('PNa','PNb','PN','PNc','PE','PSa'): LT[a]=(140,68)
def parcalar():
    q=np.load(D+'son1.npz'); isl,A,uvA,c,N,re=[q[k] for k in ('isl','A','uvA','c','N','re')]; PP,II,src,ok,why,ads=pickle.load(open(D+'sahne.pkl','rb')); P,I,U=scan(); Ik=I[ok]; uvp=U*np.array([8192.,6816.]); isl=isl.copy(); ic=lambda b:(c[:,0]>b[1][0])&(c[:,0]<b[1][1])&(c[:,1]>b[2][0])&(c[:,1]<b[2][1])&(c[:,2]>b[3][0])&(c[:,2]<b[3][1]); kes={}
    for b in KES:
        s=ic(b)
        for k in np.unique(isl[s]):
            m=s&(isl==k)
            if A[m].sum()>.12 and A[m].sum()<.97*A[isl==k].sum(): n=isl.max()+1; isl[m]=n; kes[n]=b
            elif A[m].sum()>=.97*A[isl==k].sum(): kes[k]=b
    CH=[]
    for k in range(isl.max()+1):
        t=np.where(isl==k)[0]; a=A[t].sum()
        if a<1e-4: continue
        o=np.argsort(re[t]); cs=np.cumsum(A[t][o])/a; r75=re[t][o][min(len(t)-1,np.searchsorted(cs,.70))]; d=np.interp(r75,[0,80,150,250,350,500],[112,120,155,225,290,330]); e=np.interp(r75,[0,80,150,250,350,500],[64,68,84,112,138,155]); ad='ada%d'%k
        if k in kes: d,e,ad=kes[k][4],kes[k][5],kes[k][0]
        else:
            for b in OZ:
                if (A[t]*ic(b)[t]).sum()/a>.55 and b[4]>=d*.8: d,e,ad=b[4],b[5],b[0]
        s=np.sqrt(a/uvA[t].sum()); vs=np.unique(Ik[t]); old=1/s; CH.append(dict(tip='t',tri=t,vs=vs,uv=uvp[vs]*s,d=float(d),e=float(e),ad=ad,alan=a,mn_d=min(old,190.)*.93,mn_e=min(old,190.)*.49))
    # yerel olcek: adalarin kendi ici gerilmesi az; levhalar
    for i,L in enumerate(tum_levhalar()):
        u,qv=levha_ag(L); X=L.fX(u[:,0],u[:,1]); a=np.linalg.norm(np.cross(X[qv[:,1]]-X[qv[:,0]],X[qv[:,2]]-X[qv[:,0]]),axis=1).sum()/2; d,e=LT[L.ad]; CH.append(dict(tip='l',li=i,q=qv,uv=u,X=X,d=float(d),e=float(e),ad=L.ad,alan=a))
    return CH,Ik
def etk(ch,key,s): return max(ch[key]*s,ch.get('mn_'+key,0))
def yerlestir(CH,Ik,SZ,key,olcek,G=1024,ust=1.0):
    cell=SZ/G; H=int(G*ust); n=len(CH); M=[]
    for ch in CH:
        uv=ch['uv'].astype(np.float64)
        if ch['tip']=='t':
            (cx,cy),(w,h),a=cv2.minAreaRect((uv*50).astype(np.float32)); a=np.radians(a); R=np.array([[np.cos(a),np.sin(a)],[-np.sin(a),np.cos(a)]]); q=np.searchsorted(ch['vs'],Ik[ch['tri']])
        else: R=np.eye(2); q=ch['q']
        p=uv@R.T*etk(ch,key,olcek)/cell; mn=p.min(0); p=p-mn+1.5; w,h=int(np.ceil(p[:,0].max()+1.5)),int(np.ceil(p[:,1].max()+1.5)); f=4; im=np.zeros((h*f,w*f),np.uint8); T=(p[q]*f*16).astype(np.int32)
        for t in T: cv2.fillConvexPoly(im,t,1,8,4)
        m=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA) if False else (im.reshape(h,f,w,f).max((1,3))>0); m=cv2.dilate(m.astype(np.uint8),np.ones((3,3)))>0; M.append((m,R,mn)); 
    ar=[m[0].sum() for m in M]; print('  olcek %.3f doluluk istegi %.1f%%'%(olcek,100*sum(ar)/(G*H))); 
    if sum(ar)>.90*G*H: return None
    order=sorted(range(n),key=lambda i:-(ar[i]*.5+max(M[i][0].shape)**2*.5)); occ=np.zeros((H,G),np.float32); FH=next_fast_len(H+0,True); FW=next_fast_len(G+0,True); out=[None]*n; ymax=0
    for i in order:
        m0=M[i][0]; Fo=rfft2(occ,(FH*1,FW*1),workers=2); best=None
        for rot in range(4):
            m=np.rot90(m0,rot); h,w=m.shape
            if h>H or w>G: continue
            c=irfft2(Fo*np.conj(rfft2(m.astype(np.float32),(FH,FW),workers=2)),(FH,FW),workers=2)[:H-h+1,:G-w+1]; fr=c<.5
            if not fr.any(): continue
            ys=np.argmax(fr.any(1)); 
            # en alttaki satirlardan, en az yukselten; esitlikte sola
            cand=[]; yy,xx=np.nonzero(fr[ys:ys+3]); k=np.argmin((yy)*2+xx*.01); y,x=ys+yy[k],xx[k]; cand=(max(ymax,y+h)*4+y+h*.5,x,y,rot)
            if best is None or cand<best: best=cand
        if best is None: return None
        _,x,y,rot=best; m=np.rot90(m0,rot); occ[y:y+m.shape[0],x:x+m.shape[1]]+=m; ymax=max(ymax,y+m.shape[0]); out[i]=(x,y,rot,m0.shape)
    pos=[]
    for i,ch in enumerate(CH):
        x,y,rot,(h,w)=out[i]; _,R,mn=M[i]; p=ch['uv'].astype(np.float64)@R.T*etk(ch,key,olcek)/cell-mn+1.5
        # np.rot90 ile ayni donme: (satir,sutun)
        c,r=p[:,0],p[:,1]
        if rot==1: c,r=r,w-c
        elif rot==2: c,r=w-c,h-r
        elif rot==3: c,r=h-r,c
        pos.append(np.stack([(c+x)*cell,(r+y)*cell],1))
    return pos,ymax*cell,occ
BSET=('Pantokrator','Metokhites','Anastasis','Deesis','Petrus','Pavlus','KG','KP')
YB={'Pantokrator':(400,392),'Metokhites':(400,380),'Anastasis':(340,235),'Deesis':(215,175),'Petrus':(330,270),'Pavlus':(330,270),'KG':(185,104),'KP':(200,128)}
if __name__=='__main__':
    CH,Ik=parcalar(); print('parca',len(CH))
    for ch in CH:
        if ch['ad'] in YB: ch['d'],ch['e']=YB[ch['ad']]
        elif ch['tip']=='t': ch['e']=ch['d']*.58
        else: ch['e']=ch['d']*.52
    for key,W in (('e',4096),('d',8192)):
        pos=[None]*len(CH); H_=[]; olc=[]; carp=lambda ch:ch['alan']*(1.9 if ch['ad'] in('KG','KP') else 1)*max(ch[key]*.85,ch.get('mn_'+key,0))**2; top=sum(map(carp,CH)); pay=.5 if key=='d' else .34; ac=0
        for i in sorted(range(len(CH)),key=lambda i:(CH[i]['ad'] not in BSET,-CH[i][key] if CH[i]['tip']=='t' else 0)):
            CH[i]['sayfa']=1 if (ac<pay*top) else 0; ac+=carp(CH[i])
        for sf,ust in ((0,1.0 if key=='e' else .5),(1,.5)):
            t=time.time(); ix=[i for i,ch in enumerate(CH) if ch['sayfa']==sf]; sub=[CH[i] for i in ix]; tek=sum(ch['alan']*(1.9 if ch['ad'] in('KG','KP') else 1)*ch[key]**2 for ch in sub)/(W*W*ust); s=min(1.05,np.sqrt(.86/tek)); print(key,'sayfa',sf,'istek %.2f'%tek)
            while True:
                r=yerlestir(sub,Ik,W,key,s,ust=ust)
                if r is not None: break
                s*=.975
            p,ym,occ=r
            for i,q in zip(ix,p): pos[i]=q
            H_.append(int(W*ust)); olc.append(s); print(key,'sayfa',sf,'SONUC olcek %.3f'%s,'yukseklik %d/%d'%(ym,W*ust),'doluluk %.1f%%'%(100*occ.mean()),'sure',round(time.time()-t))
        g=[(ch['ad'],round(ch[key]*olc[ch['sayfa']])) for ch in CH if ch['ad'] in ('Pantokrator','Anastasis','Deesis','KP','KG','Zdis','IW','DE')]; print(key,sorted(set(g))[:40]); e=np.array([etk(ch,key,olc[ch['sayfa']]) for ch in CH if ch['tip']=='t']); a=np.array([ch['alan'] for ch in CH if ch['tip']=='t']); o=np.argsort(e); c=np.cumsum(a[o])/a.sum(); print('tarama yogunluk %10/50/90',[round(e[o][np.searchsorted(c,q)]) for q in (.1,.5,.9)])
        pickle.dump(dict(CH=CH,pos=pos,olcek=olc,W=W,H=H_,key=key),open(D+'yer_%s.pkl'%key,'wb'))
