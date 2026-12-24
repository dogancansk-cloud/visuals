# tas duvarlar: dis narteks + bati bolumu. bosluklar ayni yukseklikteki gercek tastan
from bak2 import *; from yama import *; import time
YT={'DE':-.08,'DEk':-.08,'DE2k':-.08,'DE2':-.08,'DW':-.08,'DW2':-.08,'DS':-.08,'DN':-.08,'BN':-.25,'BS':-.20}
# (s0,s1,ust,alt): yeniden orulecek yerler ve kaynak olmayacak yerler
SIL={'DE':[(0,3.02,-.5,-4),(2.95,4.45,-1.6,-4),(4.3,5.6,-3.3,-4)],'DE2':[(3.25,4.6,-2.55,-4),(4.62,5.5,-2.02,-4),(.55,.75,-3.2,-4),(1.55,2.0,-2.6,-4),(7.25,8.7,-1.0,-4),(7.0,8.7,-.18,-.25)],'DW':[(8.45,10.75,-2.55,-4),(8.45,9.2,-1.75,-4),(3.05,3.6,-.18,-4),(2.3,3.1,-.75,-1.3),(6.2,8.0,-1.0,-4),(0,11.4,-3.45,-4),(3.5,6.3,-2.45,-4)],'DW2':[(1.85,3.2,-2.45,-4),(3.1,5.0,-.95,-4),(5.15,5.75,-2.6,-4),(9.6,10.7,-2.6,-4),(6.15,9.75,-2.0,-4),(11.2,11.6,-1.0,-2.1),(10.5,17,-2.62,-4),(3.1,5.0,-.35,-.95),(5.68,6.35,-2.27,-4)],'DS':[(0,1.95,-1.35,-4),(3.6,7.3,-.05,-4)],'DN':[(0,1.0,-2.2,-4),(2.6,4.0,-3.0,-4)],'BN':[(0,7,-.1,-4)],'BS':[(0,4.6,-.42,-4),(4.4,7,-.2,-4)],'DEk':[],'DE2k':[]}
KORU={'DE':[(5.35,6.1,0,-2.4),(8.4,9.4,0,-2.4),(5.9,8.2,0,-.42)],'DE2':[(.5,1.7,0,-2.4),(4.55,5.55,0,-2.0),(0,.6,0,-.4)],'DW':[(4.15,5.05,0,-2.25),(6.2,7.95,0,-1.0),(10.6,11.4,-1.0,-2.7),(10.75,11.4,0,-4),(.85,1.3,0,-1.3),(2.9,3.6,0,-1.5)],'DW2':[(1.4,2.25,0,-2.4),(3.05,5.0,0,-.95),(5.65,6.55,0,-2.4),(6.75,9.75,0,-2.0),(12.7,13.1,0,-1.4),(14.9,15.3,0,-1.4),(9.9,11.4,0,-.5)],'DS':[(1.4,1.62,0,-.7),(0,4,0,-.25)],'DN':[(1.15,3.0,-.4,-4),(0,.35,-.6,-1.1),(0,.2,0,-4)],'BN':[],'BS':[]}
KAY={'DE':[(6.25,8.12,-.45,-3.95),(4.45,5.18,-.5,-3.15),(3.1,4.3,-.3,-1.5),(5.42,6.08,-2.45,-3.25),(8.45,9.35,-2.45,-3.95)],'DE2':[(1.75,4.42,-.25,-2.45),(1.75,3.18,-.25,-3.95),(5.65,7.0,-.3,-1.85),(.6,1.5,-2.45,-3.15)],'DN':[(.4,1.1,-.3,-2.1),(3.05,3.95,-.3,-2.9)],'DS':[(1.97,3.55,-.3,-3.95),(.1,1.33,-.3,-1.3)],'DW':[(8.25,9.85,-.3,-2.35),(10.0,10.5,-.3,-2.4)],'DW2':[(11.65,12.6,-.3,-2.55),(13.12,14.85,-1.0,-2.55),(15.35,16.9,-.3,-2.55),(10.1,11.15,-.6,-2.5)],'BN':[],'BS':[],'DEk':[],'DE2k':[]}
def taban(im,ok,r,s=.6):
    # cok yavas degisen aydinlik: normallestirilmis bulanik
    k=.25; h,w=im.shape[:2]; a=cv2.resize(im*ok[...,None],None,fx=k*.2,fy=k*.2,interpolation=cv2.INTER_AREA); b=cv2.resize(ok.astype(np.float32),(a.shape[1],a.shape[0]),interpolation=cv2.INTER_AREA); sg=s*r*k*.2; n=cv2.GaussianBlur(b,(0,0),sg); g=cv2.GaussianBlur(a,(0,0),sg)/np.maximum(n,1e-4)[...,None]; return cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC),cv2.resize(n,(w,h),interpolation=cv2.INTER_LINEAR)
def uzat(low,ok,r,adim=10):
    # aydinligi bosluga yumusakca uzat (dusuk cozunurlukte Laplace), yukseklige gore ortalama uzerine
    h,w=ok.shape; H,W=h//adim+1,w//adim+1; o=cv2.resize(ok.astype(np.float32),(W,H),interpolation=cv2.INTER_AREA); l=cv2.resize(low*ok[...,None],(W,H),interpolation=cv2.INTER_AREA)/np.maximum(o,1e-3)[...,None]; g=o>.5; pr=np.zeros((H,3),np.float32); last=None
    for y in range(H):
        if g[y].sum()>W*.04: last=np.median(l[y][g[y]],0)
        pr[y]=last if last is not None else np.median(l[g],0)
    pr=cv2.GaussianBlur(pr[:,None],(0,0),2)[:,0]; d=np.where(g[...,None],l-pr[:,None],0).astype(np.float32); wg=g.astype(np.float32)
    # coklu olcekli doldurma
    f=d.copy(); acc=wg.copy()
    for s in (2,4,8,16,32,64):
        n=cv2.GaussianBlur(wg,(0,0),s); e=cv2.GaussianBlur(d*wg[...,None],(0,0),s)/np.maximum(n,1e-5)[...,None]; t=np.clip((n-.05)/.2,0,1)*(1-acc); f+=e*t[...,None]*(1-wg[...,None]); acc+=t*(1-wg)
    f=f*1.0; f[~g]/=np.maximum(acc[~g],.35)[:,None]; f=np.where(g[...,None],d,cv2.GaussianBlur(np.where(g[...,None],d,f).astype(np.float32),(0,0),3)); return cv2.resize((f+pr[:,None]).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
def birlesik(ads,YT,r=200,top=0.0,bot=-3.95):
    H=int((top-bot)*r); I=[];B=[];M=[];S=[];K=[];pos={}; x=0
    for a in ads:
        im,bos,m=yukle(a); h,w=bos.shape; o=int(round((top-YT[a])*r)); A=np.zeros((H,w,3),np.float32); b=np.ones((H,w),bool); mm=np.zeros((H,w),bool); hh=min(h,H-o); A[o:o+hh]=im[:hh]; b[o:o+hh]=bos[:hh]; mm[o:o+hh]=m[:hh]; k=mm&~b
        def rc(q): return slice(max(0,int((top-q[2])*r)),max(0,int((top-q[3])*r))),slice(int(q[0]*r),int(q[1]*r))
        for q in SIL.get(a,[]): b[rc(q)]=True
        k&=~b
        if a in KAY:
            z=np.zeros_like(k)
            for q in KAY[a]: z[rc(q)]=True
            k&=z
        for q in KORU.get(a,[]): k[rc(q)]=False
        pos[a]=(x,w,o,h); x+=w+40; pad=np.zeros((H,40),bool); I+= [A,np.zeros((H,40,3),np.float32)]; B+=[b,~pad]; M+=[mm,pad]; K+=[k,pad]
    return np.hstack(I),np.hstack(B),np.hstack(M),np.hstack(K),pos
def keskinlik(im,ok,r):
    g=im.mean(2)*ok; hp=np.abs(g-cv2.GaussianBlur(g,(0,0),.012*r)); n=cv2.GaussianBlur(ok.astype(np.float32),(0,0),.07*r); return cv2.GaussianBlur(hp*ok,(0,0),.07*r)/np.maximum(n,1e-3)
def yaz(ads,A,pos,ek=''):
    for a in ads:
        x,w,o,h=pos[a]; im,bos,m=yukle(a); hh=min(h,A.shape[0]-o); im[:hh]=A[o:o+hh,x:x+w]; np.savez(D+'lev2/'+a+'.npz',im=im.astype(np.float16),m=m)
if __name__=='__main__':
    os.makedirs(D+'lev2',exist_ok=True); ads=['DE','DEk','DE2k','DE2','DN','DW','DW2','DS','BN','BS']; r=200; t=time.time(); I,B,M,K,pos=birlesik(ads,YT); ok=M&~B
    ke=keskinlik(I,ok,r); v=ke[K]; print(I.shape,'bos %.0f%%'%(100*(B&M).sum()/M.sum()),'keskinlik yuzdelik',np.round(np.percentile(v,[5,20,40,60,80]),3)); K&=ke>np.percentile(v,4)
    # penceredeki asiri parlak yerler kaynak olmasin
    K&=(I.mean(2)<-.6)
    lo,n=taban(I,ok,r); d=np.where(ok[...,None],I-lo,0).astype(np.float32); from yorgan import orgu,kopyala
    OY,OX,sen,rr=orgu(d,B&M,K,M,r,blok=(1.25,1.3),pay=.22,min_oran=.93,tekrar=.8); out,yeni=kopyala(d,B&M,M,OY,OX,sen,rr,r)
    L=uzat(lo,ok&(n>.25),r); a=cv2.GaussianBlur((B&M).astype(np.float32),(0,0),10)[...,None]; LL_=np.where((B&M)[...,None],L,lo); LL_=np.where(ok[...,None],lo,L); A=np.where((yeni|(B&M))[...,None],out+LL_,I); 
    kal=M&(B|~ok)&~yeni; 
    if kal.any(): # kaynaksiz kalan ince ust kenarlar: komsudan dikey uzat
        g=np.where((M&~kal)[...,None],A,0).astype(np.float32); w=(M&~kal).astype(np.float32)
        for q in (3,9,27): b=cv2.blur(w,(q,q)); c=cv2.blur(g*w[...,None],(q,q))/np.maximum(b,1e-4)[...,None]; z=kal&(b>.02)&(w==0); g[z]=c[z]; w[z]=1
        A=np.where(kal[...,None],g,A)
    yaz(ads,A,pos); np.savez(D+'lev2/_tas.npz',yeni=yeni,B=B&M); print('sure',round(time.time()-t))
    ims=[]
    for a in ('DE','DE2','DN','DS','DW','DW2','BN','BS'): q=np.load(D+'lev2/'+a+'.npz'); ims.append(izgarali(a,75,YT[a],q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']))
    yigin(ims,'t1.jpg')
