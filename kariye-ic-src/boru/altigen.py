# altigen doseme izgarasi: derz cizgilerine gore konum, aralik, aci
from bak2 import *; from scipy.optimize import minimize
def hexmesafe(x,z,p):
    # p: x0,z0,sx (sutun araligi),sz (dikey aralik),th ; doner: hucre no (i,j), hucre ici konum, kenara uzaklik (m)
    x0,z0,sx,sz,th=p; c,s=np.cos(th),np.sin(th); X=(x-x0)*c+(z-z0)*s; Z=-(x-x0)*s+(z-z0)*c; i0=np.round(X/sx); best=None
    for di in (-1,0,1):
        i=i0+di; off=np.where(i.astype(int)%2!=0,.5,0); j=np.round(Z/sz-off); cx=i*sx; cz=(j+off)*sz; d=(X-cx)**2*(sz/(sx*2/np.sqrt(3)))**2+(Z-cz)**2
        if best is None: best=[d,i,j,X-cx,Z-cz]
        else:
            m=d<best[0]
            for k,v in enumerate((d,i,j,X-cx,Z-cz)): best[k]=np.where(m,v,best[k])
    _,i,j,u,v=best; a=np.abs(v); h=sz/2; w=sx*2/np.sqrt(3)/2  # yarim yukseklik; kose yaricapi
    e1=h-np.abs(v); e2=(sx-np.abs(u))*1.0; nx,nz=np.sqrt(3)/2,.5; e2=h-(np.abs(u)*nx*(sz/ (sx*2/np.sqrt(3)))+np.abs(v)*nz); return i.astype(int),j.astype(int),u,v,np.minimum(e1,e2)
def uydur(im,ok,x0,z0,r,kutu,ilk,ad):
    # kutu: (x0,x1,z0,z1) dunya; derzler acik renk
    g=im.mean(2); n=cv2.GaussianBlur(ok.astype(np.float32),(0,0),.05*r); b=cv2.GaussianBlur(np.where(ok,g,0).astype(np.float32),(0,0),.05*r)/np.maximum(n,1e-3); hp=np.clip(cv2.GaussianBlur(np.where(ok,g-b,0).astype(np.float32),(0,0),.006*r),-.3,.3); a,b_,c,d=kutu; ys,xs=np.nonzero(ok[int((c-z0)*r):int((d-z0)*r),int((a-x0)*r):int((b_-x0)*r)]); k=np.random.default_rng(0).choice(len(ys),min(60000,len(ys)),False); X=(xs[k]+.5)/r+a; Z=(ys[k]+.5)/r+c; v=hp[ys[k]+int((c-z0)*r),xs[k]+int((a-x0)*r)]; v=v-v.mean()
    f=lambda p:-(v*np.exp(-(hexmesafe(X,Z,p)[4]/.014)**2)).sum()/len(v)
    best=(1e9,None)
    for ox in np.arange(0,2*ilk[2],.04):
        for oz in np.arange(0,ilk[3],.04):
            p=[a+ox,c+oz,ilk[2],ilk[3],0.0]; e=f(p)
            if e<best[0]: best=(e,p)
    p=np.array(best[1]); 
    for st in ((.02,.02,.006,.006,.02),(.008,.008,.002,.002,.006),(.003,.003,.0008,.0008,.002)):
        s=minimize(f,p,method='Nelder-Mead',options=dict(initial_simplex=np.array([p]+[p+np.eye(5)[i]*st[i] for i in range(5)]),maxiter=600,xatol=1e-5,fatol=1e-7)); p=s.x
    print(ad,'skor %.5f'%-f(p),'x0 %.3f z0 %.3f sutun %.4f dikey %.4f aci %.2f derece'%(p[0],p[1],p[2],p[3],np.degrees(p[4]))); return p
if __name__=='__main__':
    im,bos,m=yukle('Zdis'); r=200; ok=m&~bos; x0,z0=-14.15,-12.60; p=uydur(im,ok,x0,z0,r,(-12.0,-9.7,-4.6,-1.3),(0,0,.333,.385),'dis kapi onu'); p2=uydur(im,ok,x0,z0,r,(-13.2,-9.8,-4.4,-.8),(0,0,.333,.385),'dis genis'); p3=uydur(im,ok,x0,z0,r,(-13.0,-9.8,1.0,5.0),(0,0,.333,.385),'dis guney')
    im2,bos2,m2=yukle('Zpar'); ok2=m2&~bos2; q=uydur(im2,ok2,-9.17,5.90,r,(.2,3.2,7.9,11.6),(0,0,.333,.385),'par')
    np.savez(D+'altigen.npz',p=p2,q=q)
    def ciz(im,x0,z0,k,p,out):
        a,b,c,d=k; s=im[int((c-z0)*r):int((d-z0)*r),int((a-x0)*r):int((b-x0)*r)]; o=resim(s); H,W=o.shape[:2]; zz,xx=np.mgrid[0:H,0:W]; e=hexmesafe((xx+.5)/r+a,(zz+.5)/r+c,p)[4]; o2=o.copy(); o2[e<.004]=(255,0,0); return np.hstack([o,o2])
    A=ciz(im,x0,z0,(-13.2,-9.6,-5,0),p2,''); B=ciz(im2,-9.17,5.90,(-1,3.6,7.4,12),q,''); h=max(A.shape[0],B.shape[0]); cv2.imwrite(D+'shots/hx.jpg',np.hstack([cv2.copyMakeBorder(A,0,h-A.shape[0],0,6,cv2.BORDER_CONSTANT),cv2.copyMakeBorder(B,0,h-B.shape[0],0,0,cv2.BORDER_CONSTANT)])[...,::-1])
