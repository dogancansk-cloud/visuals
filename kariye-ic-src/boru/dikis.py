# levha ust kenarini hemen ustundeki tarama rengine uydur (yumusak, asagi dogru soner)
from son4 import *; from sahne import seritler; from renk1 import lin
import os,shutil
def tsrgb_log(c): return np.log2(np.maximum(lin(c),.0015))
if __name__=='__main__':
    VX,TR,VU,TP,TC,Y=model('e'); TT=[np.array(Image.open(D+'son_e%d.png'%k)) for k in (0,1)]; tip=np.array([c['tip']=='t' for c in Y['CH']]); s=tip[TC]; TR=TR[s]; TP=TP[s]; r=100; r2=200; os.makedirs(D+'lev2_ham',exist_ok=True); rap=[]
    for L in seritler():
        if L.ad!='IE': continue
        f=D+'lev2_ham/'+L.ad+'.npz'
        if not os.path.exists(f): shutil.copy(D+'lev2/'+L.ad+'.npz',f)
        q=np.load(f); A=q['im'].astype(np.float32); m=q['m']; H2,W2=m.shape; W=int(np.ceil(L.w*r)); dl=np.zeros((W,3),np.float32); wt=np.zeros(W,np.float32)
        for j,(a,d,n,s0,l) in enumerate(L.fr):
            if L.kip[j]!='d': continue
            y1=L.kes[j]+.34; y0=L.kes[j]+.11; v=VX[:,[0,2]]-a; u=v@d; w=v@n; ok=(w<.25)&(w>-.25)&(u>-.3)&(u<l+.3)&(VX[:,1]>y0-.4)&(VX[:,1]<y1+.4); J=TR[ok[TR].all(1)]; Jp=TP[ok[TR].all(1)]
            if len(J)==0: continue
            c=max(1,int(round(l*r))); h=int((y1-y0)*r); uv=np.stack([u*c/l-.5,(y1-VX[:,1])*r-.5],1); zb,tid,b1,b2=raster(uv,1000+(.25-w),J,c,h,.05); g=tid>=0; t=np.where(g,tid,0); b0=1-b1-b2; U_=VU[J[t,0]]*b0[...,None]+VU[J[t,1]]*b1[...,None]+VU[J[t,2]]*b2[...,None]; C=np.zeros((h,c,3),np.uint8)
            for k in (0,1): T=TT[k]; hh,ww=T.shape[:2]; o=cv2.remap(T,(U_[...,0]*ww-.5).astype(np.float32),(U_[...,1]*hh-.5).astype(np.float32),cv2.INTER_LINEAR); z=g&(Jp[t]==k); C[z]=o[z]
            lc=np.where(g[...,None],tsrgb_log(C),np.nan); yt=int(round((L.ytop-(L.kes[j]+.06))*r2)); yb=int(round((L.ytop-(L.kes[j]-.16))*r2)); i0=int(round(s0*r))
            with np.errstate(all='ignore'):
                S=np.nanmedian(lc,0)
            La=A[max(0,yt):yb]; 
            for x in range(c):
                x2=int((s0+(x+.5)*l/c)*r2)
                if x2>=W2 or i0+x>=W: continue
                if g[:,x].mean()>.5:
                    lv=np.median(La[:,max(0,x2-3):x2+4].reshape(-1,3),0); dl[i0+x]=np.clip(S[x]-lv,-1.6,1.6); wt[i0+x]=1
        if wt.sum()<5: continue
        k=lambda a,sg:cv2.GaussianBlur(a.reshape(1,W,-1).astype(np.float32),(0,0),sigmaX=sg,sigmaY=.1).reshape(W,-1)
        sm=k(dl*wt[:,None],9)/np.maximum(k(wt,9),1e-3); cf=np.clip(k(wt,9)*2,0,1); sm=np.clip(sm,-1.0,1.0)*cf; xs=(np.arange(W2)+.5)/r2; D_=np.stack([np.interp(xs*r-.5,np.arange(W),sm[:,i]) for i in range(3)],1); jj=np.clip(np.searchsorted(L.s0,xs,side='right')-1,0,len(L.kes)-1); ke=L.kes[jj]; kd=(L.kip[jj]=='d'); Yg=L.ytop-(np.arange(H2)+.5)/r2; fall=np.exp(-np.maximum(ke[None]-Yg[:,None],0)/.80)*((ke[None]<0)&kd[None]); B=A+D_[None]*fall[...,None]; np.savez(D+'lev2/'+L.ad+'.npz',im=np.clip(B,-9,1.6).astype(np.float16),m=m); rap.append((L.ad,np.round(np.abs(sm).mean(),2),np.round(np.abs(sm).max(),2)))
    print(rap)
