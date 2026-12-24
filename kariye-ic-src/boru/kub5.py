# guney kubbe birlesimi (kutupsal) -> daire chart (KG)
from geom import *; from bak2 import resim; from renk1 import lin,srgb; from sahne import tum_levhalar
NTH,RT=4800,160; PD_=NTH/360.; M_T=.735; T1=3.45
q=np.load(D+'kg_k.npz'); A=q['A'].astype(np.float32); wA=q['wA']; B=q['B'].astype(np.float32); wB=q['wB']; SN=q['SN'].astype(np.float32); wS=q['wS']; HT=A.shape[0]; th=(np.arange(NTH)+.5)/PD_; t=(np.arange(HT)+.5)/RT; TH,T=np.meshgrid(th,t); fl=np.round(TH/15).astype(int)%24*15; R=lambda y:int(round(y*RT))
ss=lambda a:np.clip(a,0,1)
# A'nin guvenilir alani
okA=(wA>.0015); okA=cv2.morphologyEx(okA.astype(np.uint8),cv2.MORPH_CLOSE,np.ones((15,15)))>0; g=((T<T1)&(TH<187.8)&(TH>7.2))|((T>=T1-.02)&(TH>38)&(TH<172.5)&(T<np.interp(TH,[38,45,60,75,150,165,172],[4.70,4.86,4.95,5.0,4.80,4.60,4.45])))
g|=(T<M_T+.1); okA&=g; okA[:, :]&=True
pad=np.concatenate([okA[:,-200:],okA,okA[:,:200]],1); dA=cv2.distanceTransform(cv2.copyMakeBorder(pad.astype(np.uint8),40,0,0,0,cv2.BORDER_REPLICATE),cv2.DIST_L2,5)[40:,200:-200]; aA=ss(dA/9); zz=(T>4.0)&(T<5.2)&(TH>157)&(TH<174); aA=np.where(zz,ss(dA/45),aA)
ln=lambda a:a.mean(2)
def bolge(k,t0,t1): i0=int(((k-5)%360)*PD_); j=np.arange(i0,i0+int(10*PD_))%NTH; return (slice(R(t0),R(t1)),j)
def ort(I,k,t0=.95,t1=1.7): s=I[R(t0):R(t1)][:,bolge(k,t0,t1)[1]]; return np.median(s.reshape(-1,3),0),s.reshape(-1,3).std(0)
# tarama parcasini fotografin tonuna getir
ma=np.mean([ort(A,k,1.0,3.2)[0] for k in (0,15,150,165,180)][2:],0); sa=np.mean([ort(A,k,1.0,3.2)[1] for k in (150,165,180)],0); mS=np.mean([ort(SN,k,1.0,3.2)[0] for k in (225,240,255,270)],0); sS=np.mean([ort(SN,k,1.0,3.2)[1] for k in (225,240,255,270)],0); print('A',np.round(ma,2),np.round(sa,2),'S',np.round(mS,2),np.round(sS,2)); SN=(SN-mS); SN=SN.mean(2,keepdims=True)*1.18+(SN-SN.mean(2,keepdims=True))*.86; SN=SN+ma+.30
b0=np.median(B[(wB>.05)],0); a0=np.median(A[R(3.0):R(4.4)][:,int(100*PD_):int(170*PD_)].reshape(-1,3),0); print('B',np.round(b0,2),'A alt',np.round(a0,2)); B=(B-b0)*np.array([1.15,1.15,1.1])+a0+.55
# hedef parlaklik: dilim basina
bil={k:float(ort(A,k)[0].mean()) for k in (0,15,30,75,90,105,120,135,150,165,180)}; bil.update({k:float(ort(SN,k)[0].mean()) for k in (225,240,255)}); ks=sorted(bil); hed=lambda k:float(np.interp(k,ks+[ks[0]+360],[bil[a] for a in ks]+[bil[ks[0]]])); print({k:round(v,2) for k,v in bil.items()})
O=np.zeros_like(A)
def kopya(dst,src,t0,t1,ayna=False,ofs=0):
    w=int(round(15*PD_)); e=14; jd=(np.arange(-w//2-e,w//2+e)+int(dst*PD_))%NTH; o=np.arange(-w//2-e,w//2+e); js=((-o-1 if ayna else o)+int(src*PD_))%NTH; r0,r1=R(t0),min(HT,R(t1)); P=A[r0:r1][:,js].copy(); 
    d=np.clip(hed(dst)-bil[src],-.7,.7)*.8 if src in bil else 0; P=P+d; al=ss((w/2+e-np.abs(o+.5))/(2*e))[None,:,None]; ay=np.ones((r1-r0,1,1),np.float32); 
    if t0>1: ay[:,0,0]=ss((np.arange(r1-r0)+1)/8)
    al=al*ay; O[r0:r1][:,jd]; S_=O[r0:r1]; S_[:,jd]=S_[:,jd]*(1-al)+P*al
    return
UST={195:(105,1),210:(135,1),225:(165,0),240:(90,0),255:(150,1),270:(120,0),285:(180,1),300:(120,1),315:(90,1),330:(150,0),345:(165,1),0:(105,0),15:(180,0),30:(135,0),45:(120,0),60:(105,0),75:(90,0),90:(90,0),105:(105,0),120:(120,0),135:(135,0),150:(150,0),165:(165,0),180:(180,0)}
ALT_={30:(135,1),15:(105,1),0:(75,1),345:(135,0),330:(105,0),315:(75,0),300:(120,1),285:(135,0),270:(120,0),255:(105,1),240:(120,1),225:(75,1),210:(120,0),195:(135,1),180:(120,1),165:(135,1),150:(120,0),135:(135,0),120:(120,0),105:(105,0),90:(120,0),75:(75,0),60:(120,1),45:(75,0)}
Ls=A.copy()
for k,(s,m) in UST.items(): kopya(k,s,M_T-.13,T1+.04,bool(m))
for k,(s,m) in ALT_.items(): kopya(k,s,T1-.03,4.98,bool(m))
for a,al in ((SN,wS),(A,aA)): O=O*(1-al[...,None])+a*al[...,None]
# alt sira figurleri: pencere kamasmasini al, ortak tona yaklastir
for k in (0,15,30,45,75,105,135,165,195,225,255,285,315,330,345):
    jd=(np.arange(int(-7.5*PD_),int(7.5*PD_))+int(k*PD_))%NTH; r0,r1=R(T1+.12),HT; s_=O[r0:r1][:,jd]; md=np.median(s_[:R(1.2)].reshape(-1,3),0); hd=np.array([-3.75,-4.02,-4.45]); w=ss((7.0-np.abs(np.arange(len(jd))/PD_-7.5))/1.2)[None,:,None]*ss(np.arange(r1-r0)/20)[:,None,None]; O_=O[r0:r1]; O_[:,jd]=s_+(hd-md)*.75*w
# madalyon: eksik dilim
ic=T<M_T-.12; eks=ic&(aA<.99); 
from kucuk2 import itcek
R0=R(M_T-.1); kk=O[:R0].copy(); kk=np.concatenate([kk]*3,1); mm_=np.concatenate([(aA[:R0]>.99)]*3,1); f=itcek(kk,mm_)[:,NTH:2*NTH]; O[:R0]=np.where((aA[:R0]>.99)[...,None],O[:R0],f)
# alt kenar: pencere/figur asagi uzar, sonra bilezik
r0=R(4.93); O[r0:]=O[r0-1:r0]+(np.linspace(0,-.5,HT-r0)[:,None,None]); led=np.array([-1.75,-2.35,-4.1]); z=ss((T-5.44)/.03)[...,None]; nz=cv2.resize(np.random.default_rng(2).normal(0,1,(HT//3+1,NTH//3+1)).astype(np.float32),(NTH,HT))*.22; O=O*(1-z)+(led+nz[...,None])*z
O=np.clip(O,-9,1.4)
v=resim(cv2.resize(O,(2400,int(HT*2400/NTH*1.6)),interpolation=cv2.INTER_AREA)); cv2.imwrite(D+'shots/kg5.jpg',v[...,::-1])
if __name__=='__main__':
    L={l.ad:l for l in tum_levhalar()}['KG']; r=200; W=int(np.ceil(L.w*r)); vv,uu=np.mgrid[0:W,0:W]; a=(uu+.5)/r-L.R; b=(vv+.5)/r-L.R; tt=np.hypot(a,b); an=np.degrees(np.arctan2(b,a))%360; Op=np.concatenate([O[:,-4:],O,O[:,:4]],1); C=samp(Op,(an*PD_-.5+4).ravel(),(tt*RT-.5).ravel(),cv2.INTER_CUBIC).reshape(W,W,3); m=tt<L.R; np.savez(D+'lev2/KG.npz',im=np.clip(C,-9,1.4).astype(np.float16),m=m); cv2.imwrite(D+'shots/kg6.jpg',cv2.resize(resim(C,np.zeros_like(m),m),(1000,1000),interpolation=cv2.INTER_AREA)[...,::-1]); print(C.shape)
