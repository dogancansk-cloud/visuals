# doku pisirme: her piksel icin renk fonksiyonu
from boya import *; from son2 import tum_levhalar; import sys,time,gc
from scipy.spatial import cKDTree
TON={1:((0,0,0),(0,.02,.10)),2:((0,0,0),(-.04,.03,.16)),3:((.30,.03,-.28),(.10,0,-.18))}
def ton(X):
    W=oda_w(X); o=np.zeros((len(X),3),np.float32)
    for g in (1,2,3): t=ust(X[:,1],g)[:,None]; o+=(np.array(TON[g][0],np.float32)*(1-t)+np.array(TON[g][1],np.float32)*t)*W[:,g-1:g]
    return o
def itcek2(im,ok):
    # uint8/float goruntu icin hizli push-pull
    P=[]; a=np.where(ok[...,None],im,0).astype(np.float32); w=ok.astype(np.float32); sz=[]
    while min(w.shape)>1:
        sz.append((a,w)); h2,w2=(w.shape[0]+1)//2,(w.shape[1]+1)//2; a=cv2.resize(a,(w2,h2),interpolation=cv2.INTER_AREA); v=cv2.resize(w,(w2,h2),interpolation=cv2.INTER_AREA); a=np.where(v[...,None]>1e-6,a/np.maximum(v,1e-6)[...,None],0); w=np.minimum(v*1e3,1.0); a=a*w[...,None]
    o=a; g=w>1e-6; o[~g]=o[g].mean(0) if g.any() else 0
    for a,w in sz[::-1]: u=cv2.resize(o,(w.shape[1],w.shape[0]),interpolation=cv2.INTER_LINEAR); o=np.where(w[...,None]>.5,a,u)
    return o
def eski_doku():
    # eski atlas: dusuk frekans (1/4) ve ayrinti gecerliligi
    P,I,U=scan(); T=tex(); h,w=T.shape[:2]; f=4; H,W=h//f,w//f; T4=cv2.resize(T,(W,H),interpolation=cv2.INTER_AREA); m=np.zeros((H,W),np.uint8); t=(U[I]*[W*16,H*16]).astype(np.int32)
    for q in t: cv2.fillConvexPoly(m,q,1,8,4)
    ml=cv2.erode(m,np.ones((3,3))).astype(np.float32); cl=lin(T4); s=9.5/f; b=cv2.GaussianBlur(ml,(0,0),s); lo=cv2.GaussianBlur(cl*ml[...,None],(0,0),s)/np.maximum(b,1e-3)[...,None]; lo=itcek2(lo,b>.02)
    g=np.log2(cv2.cvtColor(T,cv2.COLOR_RGB2GRAY).astype(np.float32)+8); hp=np.abs(g-cv2.GaussianBlur(g,(0,0),1.9)); hp=cv2.resize(hp,(W,H),interpolation=cv2.INTER_AREA); e=cv2.GaussianBlur(hp*ml,(0,0),8/f)/np.maximum(cv2.GaussianBlur(ml,(0,0),8/f),1e-3); bul=np.clip((.028-e)/.012,0,1); print('bulanik oran %.2f'%(bul[ml>0]>.5).mean()); return lo.astype(np.float32),(1-.95*bul).astype(np.float32),f
if __name__=='__main__':
    key=sys.argv[1]; sayfalar=[int(a) for a in sys.argv[2].split(',')]; t0=time.time()
    Y=pickle.load(open(D+'yer_%s.pkl'%key,'rb')); CH,pos,W,HH=Y['CH'],Y['pos'],Y['W'],Y['H']; PP,II,src,ok,why,ads=pickle.load(open(D+'sahne.pkl','rb')); P,I,U=scan(); Ik=I[ok]; NV=normaller(PP,II)[:len(P)]; LL=tum_levhalar(); lo,gec,fk=eski_doku(); T=tex(); Tp=pir(T,2); kaynaklar(); print('hazir',round(time.time()-t0),flush=True)
    from son2b import etk
    olc=Y['olcek']; h_,w_=T.shape[:2]
    # golge: zemin icin duvara uzaklik
    from son2 import ic_alan
    for sf in sayfalar:
        H=HH[sf]; ix=[i for i,c in enumerate(CH) if c['sayfa']==sf] if key==Y['key'] else None
        VX=[];VN=[];VU=[];VP=[];TR=[];TC=[]; off=0
        for i in ix:
            c=CH[i]
            if c['tip']=='t': vs=c['vs']; VX.append(P[vs]); VN.append(NV[vs]); VU.append(U[vs]*[w_,h_]); q=np.searchsorted(vs,Ik[c['tri']])
            else: VX.append(c['X']); VN.append(np.zeros_like(c['X'])); VU.append(c['uv']); q=c['q']
            VP.append(pos[i]); TR.append(q+off); TC.append(np.full(len(q),i)); off+=len(VP[-1])
        VX,VN,VU,VP=[np.concatenate(a).astype(np.float64) for a in (VX,VN,VU,VP)]; TR=np.concatenate(TR).astype(np.int32); TC=np.concatenate(TC); dens=np.array([etk(c,key,olc[c['sayfa']]) for c in CH]); tip=np.array([c['tip']=='t' for c in CH]); O=np.zeros((H,W,3),np.float16); OK=np.zeros((H,W),bool); LV={}
        for i in ix:
            c=CH[i]
            if c['tip']=='l':
                q=np.load(D+'lev2/'+c['ad']+'.npz'); im=q['im'].astype(np.float32); mq=cv2.erode(q['m'].astype(np.uint8),np.ones((3,3)),borderType=cv2.BORDER_CONSTANT,borderValue=1)>0; im=itcek2(im,mq) if not mq.all() else im; f=dens[i]/200.
                if f<.95: im=cv2.resize(im,(max(1,int(round(im.shape[1]*f))),max(1,int(round(im.shape[0]*f)))),interpolation=cv2.INTER_AREA)
                L=LL[c['li']]; G=None
                if L.tur=='zemin':
                    _,ic=ic_alan(L.kutu); dw=cv2.distanceTransform(ic.astype(np.uint8),cv2.DIST_L2,5)*.05; G=(-.75*np.exp(-dw/.10)-.30*np.exp(-dw/.5)).astype(np.float32)
                LV[i]=(im,im.shape[1]/ (q['im'].shape[1]/200.),im.shape[0]/(q['im'].shape[0]/200.),G)
        print('sayfa',sf,'kose',len(VX),'ucgen',len(TR),round(time.time()-t0),flush=True)
        for y0 in range(0,H,512):
            hh=min(512,H-y0); uv=VP-[.5,.5+y0]; zb,tid,b1,b2=raster(uv,np.full(len(uv),1.0),TR,W,hh,.05); m=tid>=0; yy,xx=np.nonzero(m); t=tid[m]; B1=b1[m]; B2=b2[m]; B0=1-B1-B2; ci=TC[t]; col=np.zeros((len(t),3),np.float32); J=TR[t]
            ip=lambda A:A[J[:,0]]*B0[:,None]+A[J[:,1]]*B1[:,None]+A[J[:,2]]*B2[:,None]
            VU_=ip(VU).astype(np.float32); ts=tip[ci]
            k=np.where(ts)[0]
            for s in range(0,len(k),400000):
                kk=k[s:s+400000]; Jk=J[kk]; w0,w1,w2=B0[kk][:,None],B1[kk][:,None],B2[kk][:,None]; X=(VX[Jk[:,0]]*w0+VX[Jk[:,1]]*w1+VX[Jk[:,2]]*w2).astype(np.float32); N=(VN[Jk[:,0]]*w0+VN[Jk[:,1]]*w1+VN[Jk[:,2]]*w2).astype(np.float32); N/=np.linalg.norm(N,axis=1)[:,None]+1e-9; u=VU_[kk]; R=dens[ci[kk]].astype(np.float32)
                c0=lin(np.clip(samp_pir(Tp,u[:,0]-.5,u[:,1]-.5,np.maximum(136./R,1.0),cv2.INTER_CUBIC if key=='d' else cv2.INTER_LINEAR),0,255)); l0=samp(lo,u[:,0]/fk-.5,u[:,1]/fk-.5); v0=samp(gec,u[:,0]/fk-.5,u[:,1]/fk-.5); o,ok_,wf=F(X,N,R,c0,l0,v0,akis=1.0); o=np.where(ok_[:,None],o,tar_log(c0,X)); col[kk]=o+ton(X)
            for i in np.unique(ci[~ts]):
                k=np.where(ci==i)[0]; im,sx,sy,G=LV[i]; u=VU_[k]; o=samp(im,u[:,0]*sx-.5,u[:,1]*sy-.5,cv2.INTER_LINEAR)
                if G is not None: o=o+samp(G,u[:,0]/.05-.5,u[:,1]/.05-.5)[:,None]
                if LL[CH[i]['li']].tur!='zemin' and CH[i]['ad'] not in ('BN','BS','DSb','S0','S1','DE','DE2','DW','DW2','DS','DN','DEk','DE2k'): Jk=J[k]; X=(VX[Jk[:,0]]*B0[k][:,None]+VX[Jk[:,1]]*B1[k][:,None]+VX[Jk[:,2]]*B2[k][:,None]).astype(np.float32); o=o+ton(X)
                col[k]=o
            O[y0:y0+hh][yy,xx]=np.nan_to_num(col,nan=-4.); OK[y0:y0+hh][yy,xx]=True
            print('  satir',y0,len(t),round(time.time()-t0),flush=True)
        C=np.zeros((H,W,3),np.uint8)
        for y0 in range(0,H,512): a=O[y0:y0+512].astype(np.float32); l_=a.mean(2,keepdims=True); a=-2.4+1.07*(l_+2.4)-.08+(a-l_)*1.09; C[y0:y0+512]=np.clip(srgb(omuz(a.reshape(-1,3))).reshape(a.shape)+.5,0,255)
        C[~OK]=0; del O; gc.collect(); C=np.clip(itcek2(C,OK),0,255).astype(np.uint8); Image.fromarray(C).save(D+'son_%s%d.png'%(key,sf),compress_level=1); np.save(D+'son_%s%d_ok.npy'%(key,sf),OK); print('yazildi',C.shape,round(time.time()-t0),flush=True); del C,OK,LV; gc.collect()
