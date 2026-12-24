# her duvar hatti icin cepheden acilim: taramadan renk + maske
from k3 import *; import duvar, sys
def frames(pl):
    pl=np.array(pl,float); s=0; out=[]
    for a,b in zip(pl[:-1],pl[1:]):
        d=b-a; l=np.hypot(*d); d/=l; n=np.array([d[1],-d[0]])   # sol normal: (dx,dz)->(dz,-dx)
        out.append((a,d,n,s,l)); s+=l
    return out,s
def strip(pl,S=100,y0=-3.95,y1=1.0,front=0.30,back=0.35,P=None,I=None,U=None,T=None):
    if P is None: P,I,U=scan(); T=tex()
    fr,Ltot=frames(pl); W=int(round(Ltot*S)); H=int(round((y1-y0)*S)); C=np.zeros((H,W,3),np.uint8); M=np.zeros((H,W),bool); Dp=np.full((H,W),np.nan,np.float32); TI=np.full((H,W),-1,np.int32)
    for a,d,n,s,l in fr:
        q=P[:,[0,2]]-a; u=q@d; v=q@n; c0=int(round(s*S)); c1=int(round((s+l)*S)); w=c1-c0
        if w<1: continue
        ok=(v<front)&(v>-back)&(u>-0.3)&(u<l+0.3)&(P[:,1]>y0-.3)&(P[:,1]<y1+.3); J=I[ok[I].all(1)]
        if len(J)==0: continue
        idx=np.where(ok[I].all(1))[0]
        uv=np.stack([u*S*(w/(l*S))-.5,(y1-P[:,1])*S-.5],1); z=1000+(front-v); zb,tid,b1,b2=raster(uv,z,J,w,H,0.05); m=tid>=0; t=np.where(m,tid,0); b0=1-b1-b2
        q2=U[J[t,0]]*b0[...,None]+U[J[t,1]]*b1[...,None]+U[J[t,2]]*b2[...,None]; h_,w_=T.shape[:2]; c=cv2.remap(T,(q2[...,0]*w_-.5).astype(np.float32),(q2[...,1]*h_-.5).astype(np.float32),cv2.INTER_AREA if False else cv2.INTER_LINEAR); c[~m]=0
        C[:,c0:c1]=c; M[:,c0:c1]=m; Dp[:,c0:c1]=np.where(m,1000+front-zb-0,np.nan)+0; TI[:,c0:c1]=np.where(m,idx[t],-1)
    return C,M,Dp,TI,fr,Ltot
if __name__=='__main__':
    S=70; ims=[]
    for k in sys.argv[2:]:
        C,M,Dp,TI,fr,Lt=strip(duvar.L[k],S); im=C.copy(); im[~M]=(0,60,160)
        for a,d,n,s,l in fr: x=int(s*S); cv2.line(im,(x,0),(x,im.shape[0]),(255,0,255),1)
        for yy in (-3,-2,-1,0): cv2.line(im,(0,int((1-yy)*S)),(im.shape[1],int((1-yy)*S)),(0,255,255),1)
        im=cv2.copyMakeBorder(im,20,4,0,0,cv2.BORDER_CONSTANT,value=(255,255,255)); cv2.putText(im,'%s %.1fm  %s -> %s'%(k,Lt,duvar.L[k][0],duvar.L[k][-1]),(4,14),0,0.42,(0,0,0),1); ims.append(im)
    W=max(i.shape[1] for i in ims); ims=[cv2.copyMakeBorder(i,0,0,0,W-i.shape[1],cv2.BORDER_CONSTANT,value=(255,255,255)) for i in ims]; cv2.imwrite(D+'shots/'+sys.argv[1],np.vstack(ims)[...,::-1]); print(np.vstack(ims).shape)
