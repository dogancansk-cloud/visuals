# yeni yuruyus izgarasi: yeni duvarlara en az 30 cm (kapilarda 22 cm)
from sahne import *; import base64,json
w=np.load(D+'walk.npz'); m0=w['m']>0; z0_=w['zone']; x0,z0,r=float(w['x0']),float(w['z0']),float(w['r']); nz,nx=m0.shape; f=4; H,W=nz*f,nx*f; b=np.zeros((H,W),np.uint8); p=lambda q:(int(round((q[0]-x0)/r*f-.5)),int(round((q[1]-z0)/r*f-.5)))
for k,(pl,c,md) in duvar2.W.items():
    for a,d in zip(pl[:-1],pl[1:]): cv2.line(b,p(a),p(d),1,1)
for a,d in (((-4.50,-9.3),(-4.50,-10.9)),((-4.50,-4.3),(-4.50,-5.6)),((-14.07,-3.2),(-14.07,-1.0)),((-8.17,8.03),(-8.17,7.3)),((-9.30,-2.865),(-8.10,-2.865)),((-9.30,-1.235),(-8.10,-1.235)),((-7.10,5.86),(-7.10,7.02)),((-6.08,5.86),(-6.08,7.02)),((-4.77,-3.0),(-4.0,-3.0)),((-4.77,-1.38),(-4.0,-1.38))): cv2.line(b,p(a),p(d),1,1)
# IS ve BN'deki kemer acikligi, IE3'teki kapali kapi: aciklik hattini sil
for a,d in (((-7.06,5.88),(-6.12,5.88)),((-7.06,7.02),(-6.12,7.02))): cv2.line(b,p(a),p(d),0,5)
for a,d in (((-7.10,5.80),(-7.10,7.1)),((-6.08,5.80),(-6.08,7.1))): cv2.line(b,p(a),p(d),1,1)
for x,z,rr,y in SUT: cv2.circle(b,p((x,z)),int(rr/r*f),1,-1)
dt=cv2.distanceTransform((b==0).astype(np.uint8),cv2.DIST_L2,5)*r/f; g=lambda a:a[f//2::f,f//2::f][:nz,:nx]; dc=g(dt); X=x0+(np.arange(nx)+.5)*r; Z=z0+(np.arange(nz)+.5)*r; XX,ZZ=np.meshgrid(X,Z)
lim=np.full((nz,nx),.30); lim[(XX>-7.4)&(XX<-5.8)&(ZZ>5.4)&(ZZ<7.5)]=.24; lim[(XX>-9.5)&(XX<-7.9)&(ZZ>-3.2)&(ZZ<-.9)]=.26; lim[(XX>-5.1)&(XX<-3.4)&(ZZ>-3.2)&(ZZ<-1.1)]=.24
naos=(z0_==4)|((XX>-4.6)&(ZZ<4.0)); ok=(dc>=lim)&~naos; ok|=(naos&m0&(dc>=.2))
lab=cv2.connectedComponents(ok.astype(np.uint8),connectivity=4)[1]; s=lambda x,z:lab[int((z-z0)/r),int((x-x0)/r)]; print('etiketler dis,ic,par,naos',s(-11.6,2.2),s(-6.6,-6),s(5,9.7),s(1,-2)); ok=lab==s(-11.6,2.2)
print('eski',m0.sum(),'yeni',ok.sum(),'eklenen',(ok&~m0).sum(),'cikan',(m0&~ok).sum())
# bolge: bos kalanlara en yakin bolge
from scipy.ndimage import distance_transform_edt
ix=distance_transform_edt((z0_==0),return_distances=False,return_indices=True); zn=z0_[ix[0],ix[1]]; zn=np.where(ok,zn,0).astype(np.uint8); np.savez(D+'walk2.npz',m=ok.astype(np.uint8),zone=zn,x0=x0,z0=z0,r=r)
bits=np.packbits(ok.ravel().astype(np.uint8)); json.dump(dict(x0=x0,z0=z0,r=r,nx=nx,nz=nz,bits=base64.b64encode(bits.tobytes()).decode(),zone=base64.b64encode(zn.tobytes()).decode()),open(D+'walk2.json','w'))
im=np.zeros((nz,nx,3),np.uint8); im[m0]=(90,90,90); im[ok]=(60,170,60); im[ok&~m0]=(80,255,80); im[m0&~ok]=(200,60,60); im[g(b)>0]=(255,255,0); cv2.imwrite(D+'shots/walk2.png',cv2.resize(im,None,fx=4,fy=4,interpolation=cv2.INTER_NEAREST)[...,::-1])
