# yuzey noktasi -> renk. dusuk frekans: butun kaynaklarin yumusak ortalamasi; ayrinti: en keskin kaynak
from sahne import *; from renk1 import lin,srgb
PAR,SC,KOT=pickle.load(open(D+'renkpar.pkl','rb'))
def ust(y,g): t=np.clip((y-KOT[g]+.17)/.34,0,1); return (t*t*(3-2*t)).astype(np.float32)
GRUP={**{n:1 for n in ('IMG_5718','IMG_5717','IMG_5719','IMG_5715','IMG_5716','photo-15236')},**{n:2 for n in ('photo-15248','photo-15252','IMG_4759','IMG_5931','IMG_5932','IMG_5933','IMG_5934')},**{n:3 for n in ('IMG_5705','IMG_5706','IMG_5707','IMG_5708','IMG_5709','IMG_5710','IMG_5711','IMG_5712','IMG_5713','IMG_5714')}}
KAL={'photo-15236':.55,'photo-15248':.55,'photo-15252':.5,'IMG_5715':.9,'IMG_5931':1,'IMG_5932':1}
def oda_w(X):
    # odalar arasi yumusak gecis: 1 dis,2 ic,3 parekklesion
    x,y,z=X.T; s=lambda a:np.clip(a,0,1)
    w3=s((z-6.45)/.02)*s((x+9.45)/.9); w3=np.maximum(w3,s((x+4.2)/.02)*s((z-5.6)/.02)); ic=s((x+8.95)/.5)*(z<6.45); w2=ic*(1-w3); w1=np.clip(1-w3-w2,0,1); return np.stack([w1,w2,w3],1)
def tar_log(c,X): # tarama rengi (dogrusal) -> ortak log2 renk
    l=np.log2(np.maximum(c,.0015)); W=oda_w(X); o=np.zeros_like(l); H_=np.concatenate([l,np.ones((len(l),1),l.dtype)],1)
    for g in (1,2,3):
        t=ust(X[:,1],g)[:,None]; o+=((H_@SC[g][0].astype(l.dtype))*(1-t)+(H_@SC[g][1].astype(l.dtype))*t)*W[:,g-1:g]
    return o
class F2(Foto):
    def __init__(s,n,PP,II):
        super().__init__(n,PP,II); bad=(s.mk>0)|s.kenar|~np.isfinite(s.zb); bad[:2]=bad[-2:]=True; bad[:,:2]=bad[:,-2:]=True; dt_=cv2.distanceTransform((~bad).astype(np.uint8),cv2.DIST_L2,5); s.tuy=np.clip(dt_/28.0,0,1).astype(np.float32); s.tuyL=(np.clip(dt_/200.0,0,1)**2).astype(np.float32)
        s.ak=np.load(D+'foto/'+n+'_akis.npy').astype(np.float32); s.par=PAR[n]; s.g=GRUP[n]; s.q=KAL.get(n,1.0); s.c0,s.c1=(.33,.5) if n.startswith('photo') else (.18,.38)
        # dusuk frekans goruntu katmanlari dogrusal uzayda
        s.lpir=[lin(p) for p in s.pir[2:]]
    def renk(s,X,N,R,akis=1.0,egik=1.0):
        # doner: ok, w, r, log2 renk, log2 dusuk frekans
        n=len(X); uv,z=s.cam.proj(X); W,H=s.cam.W,s.cam.H; ok=(z>.15)&(uv[:,0]>3)&(uv[:,1]>3)&(uv[:,0]<W-4)&(uv[:,1]<H-4)
        ow=oda_w(X)[:,s.g-1]; ok&=ow>0
        i=np.where(ok)[0]; 
        if len(i)==0: return None
        Y_=X[:,1]; X=X[i];N=N[i];uv=uv[i];z=z[i]; V=s.cam.C-X; d=np.linalg.norm(V,axis=1); cs=np.abs((V*N).sum(1))/d; zb=samp(np.minimum(s.zb,99).astype(np.float32),uv[:,0],uv[:,1],cv2.INTER_NEAREST); g=(np.abs(z-zb)<.05+.012*z/np.maximum(cs,.15))&(cs>s.c0*egik)
        i=i[g];uv=uv[g];z=z[g];cs=cs[g]
        if len(i)==0: return None
        f=samp(s.ak,uv[:,0],uv[:,1]); a=akis if np.isscalar(akis) else akis[i][:,None]; uv=uv+f*a
        t=samp(s.tuy,uv[:,0],uv[:,1]); g=t>.02; i=i[g];uv=uv[g];z=z[g];cs=cs[g];t=t[g]
        if len(i)==0: return None
        r=s.full.K[0,0]/z*np.sqrt(cs); u=uv[:,0]*s.k+(s.k-1)/2; v=uv[:,1]*s.k+(s.k-1)/2; f0=s.full.K[0,0]/z; Ri=R if np.isscalar(R) else R[i]
        c=samp_pir(s.pir,u,v,f0/Ri*np.sqrt(np.clip(cs,.2,1)),cv2.INTER_CUBIC); c=np.log2(np.maximum(lin(np.clip(c,0,255)),.0015)); lev=np.clip(np.round(np.log2(np.maximum(f0*.055,4))),2,6).astype(int); lo=np.zeros_like(c)
        for l in np.unique(lev): q=lev==l; lo[q]=samp(s.lpir[l-2],(u[q]+.5)/2**l-.5,(v[q]+.5)/2**l-.5)
        sat=np.clip((lo.max(1)-.72)/.25,0,1); lo=np.log2(np.maximum(lo,.0015)); ko=np.hypot((uv[:,0]-W/2)/(W/2),(uv[:,1]-H/2)/(H/2)); kq=1-.45*np.clip((ko-.75)/.6,0,1)
        tL=samp(s.tuyL,uv[:,0],uv[:,1]); w=np.maximum(tL,.0005)*np.clip((cs-s.c0*egik)/((s.c1-s.c0)*egik),0,1)*(1-.93*sat)*(.4 if s.ad.startswith('photo') else 1)*ow[i]; re=r*s.q*kq*np.clip(t*1.3,.15,1)
        if s.ad in ('IMG_5705','IMG_5706'): cam_alt=np.clip((uv[:,1]/H-.68)/.06,0,1); w=w*(1-.55*cam_alt); re=re*(1-.45*cam_alt)
        t=ust(Y_[i],s.g)[:,None]; (a0,s0),(a1,s1)=s.par; f=lambda q:((a0+s0*q)*(1-t)+(a1+s1*q)*t).astype(np.float32); return i,w.astype(np.float32),re.astype(np.float32),f(c),f(lo)
def omuz(l2): # log2 -> dogrusal, parlaklarda yumusak omuz
    x=2.0**l2; m=x.max(1,keepdims=True); y=np.where(m<.62,m,.62+.36*(1-np.exp(-(m-.62)/.36))); return x*(y/np.maximum(m,1e-6))
_K=None
def kaynaklar():
    global _K
    if _K is None:
        PP,II,src,ok,why,ads=pickle.load(open(D+'sahne.pkl','rb')); _K=[F2(n,PP,II) for n in FOTOS]
    return _K
def F(X,N,R,c0=None,l0=None,v0=None,akis=1.0,r0=125.,ek=(),w0k=.10,egik=1.0):
    # c0,l0: tarama rengi ve dusuk frekansi (dogrusal), v0: gecerlilik agirligi (0..1)
    n=len(X); num=np.zeros((n,3),np.float32); den=np.zeros(n,np.float32); dn=np.zeros((n,3),np.float32); dd=np.zeros(n,np.float32); wf=np.zeros(n,np.float32)
    if c0 is not None:
        L=tar_log(l0,X).astype(np.float32); C=tar_log(c0,X).astype(np.float32); sat=np.clip((l0.max(1)-.55)/.4,0,1); w=(w0k*(1-.985*sat)+.0008)*np.maximum(v0,.4*(X[:,1]<.3)*(v0>.02)); num+=L*w[:,None]; den+=w; h=(r0/100)**6*v0; dn+=(C-L)*h[:,None]; dd+=h
    for s in list(kaynaklar())+list(ek):
        q=s.renk(X,N,R,akis,egik)
        if q is None: continue
        i,w,re,C,L=q; num[i]+=L*w[:,None]; den[i]+=w; wf[i]+=w; h=(np.minimum(re,2.2*(R if np.isscalar(R) else R[i]))/100)**6*np.clip(w*60,0,1); dn[i]+=(C-L)*h[:,None]; dd[i]+=h
    ok=den>1e-5; o=np.where(ok[:,None],num/np.maximum(den,1e-9)[:,None]+dn/np.maximum(dd,1e-12)[:,None],np.nan); return o,ok,wf
