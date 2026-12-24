# kose duzeyinde dusuk frekans renkler + fotograflar arasi genel renk uyumu
from sahne import *; import time
from scipy.spatial import cKDTree
def lin(a): a=np.asarray(a,np.float32)/255; return np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4)
def srgb(a): a=np.clip(a,0,1); return np.where(a<=.0031308,a*12.92,1.055*a**(1/2.4)-.055)*255
if __name__=='__main__':
    PP,II,src,ok,why,ads=pickle.load(open(D+'sahne.pkl','rb')); N=normaller(PP,II); nv=len(PP); P,I,U=scan(); T=tex(); H,W=T.shape[:2]
    # tarama: ucgen ortalama rengi (kucultulmus doku) -> 8 cm KD-agac ortalamasi
    T8=cv2.resize(T,(W//4,H//4),interpolation=cv2.INTER_AREA); c3=P[I].mean(1); uvc=U[I].mean(1); tc=lin(samp(T8,uvc[:,0]*W/4-.5,uvc[:,1]*H/4-.5)); A=np.linalg.norm(np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]),axis=1)/2; nt=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]]); nt/=np.linalg.norm(nt,axis=1)[:,None]+1e-12
    kt=cKDTree(c3); d,ix=kt.query(PP,k=12,distance_upper_bound=.13); L0=np.zeros((nv,3),np.float32); w=np.zeros(nv)
    for k in range(12):
        m=np.isfinite(d[:,k]); i=ix[m,k]; al=np.clip((nt[i]*N[m]).sum(1),0,1) if False else (np.abs((nt[i]*N[m]).sum(1))>.5); ww=al*A[i]*np.exp(-(d[m,k]/.07)**2); L0[m]+=tc[i]*ww[:,None]; w[m]+=ww
    v0=w>1e-7; L0[v0]/=w[v0,None]; print('tarama rengi olan kose',v0.mean())
    Ls=[L0];Vs=[v0];Rs=[np.where(v0,60,0).astype(np.float32)]
    for n in FOTOS:
        t=time.time(); f=Foto(n,PP,II); o,r,cs,uv,z,doy,kose=f.olc(PP,N); L=np.zeros((nv,3),np.float32); i=np.where(o)[0]; lev=np.clip(np.round(np.log2(np.maximum(f.full.K[0,0]/z[i]*.07,1))),0,6).astype(int)
        for l in np.unique(lev): q=lev==l; L[i[q]]=lin(samp(f.pir[l],(uv[i[q],0]+.5)/2**l-.5,(uv[i[q],1]+.5)/2**l-.5))
        o&=(cs>.17)&(doy<.5); Ls.append(L); Vs.append(o); Rs.append((r*o).astype(np.float32)); print(n,'kose',o.sum(),'medyan px/m',int(np.median(r[o])),round(time.time()-t,1))
    np.savez(D+'kose_renk.npz',L=np.stack(Ls),V=np.stack(Vs),R=np.stack(Rs))
