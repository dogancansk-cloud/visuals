from k3 import *; from maske import maske; import json
F=json.load(open(D+'floor.json')); FH=np.array(F['h']).reshape(F['nz'],F['nx'])/1000-4.0
def floor(x,z):
    x=np.asarray(x,float); z=np.asarray(z,float); fx=np.clip((x-F['x0'])/F['r'],0,F['nx']-1.001); fz=np.clip((z-F['z0'])/F['r'],0,F['nz']-1.001); i=np.floor(fx).astype(int); j=np.floor(fz).astype(int); a=fx-i; b=fz-j
    return (FH[j,i]*(1-a)+FH[j,i+1]*a)*(1-b)+(FH[j+1,i]*(1-a)+FH[j+1,i+1]*a)*b+0.06
def orto(n,x0,x1,z0,z1,S,dy=0.0):
    cam=Cam.load(D+'foto/'+n+'_cam.npz'); im=foto(n); k=im.shape[1]/cam.W; c=cam.scaled(k); W=int((x1-x0)*S);H=int((z1-z0)*S); zz,xx=np.mgrid[0:H,0:W]; X=(xx+.5)/S+x0; Z=(zz+.5)/S+z0; Y=floor(X,Z)+dy
    P=np.stack([X,Y,Z],-1).reshape(-1,3).astype(np.float64); uv,z=c.proj(P); m=maske(n,cam.W,cam.H).astype(np.uint8)*255; mm=samp(m,uv[:,0]/k,uv[:,1]/k,cv2.INTER_NEAREST,cv2.BORDER_CONSTANT,255)
    ok=(z>0.2)&(uv[:,0]>2)&(uv[:,1]>2)&(uv[:,0]<c.W-3)&(uv[:,1]<c.H-3)&(mm<128); ang=(cam.C[1]-P[:,1])/np.linalg.norm(P-cam.C,axis=1); res=c.K[0,0]/np.maximum(z,.1)*np.sqrt(np.clip(ang,0,1))
    o=samp_pir(pir(im),uv[:,0],uv[:,1],c.K[0,0]/np.maximum(z,.1)/S*np.clip(ang,0.1,1)); o[~ok]=0
    return np.clip(o,0,255).astype(np.uint8).reshape(H,W,3),ok.reshape(H,W),(res*ok).reshape(H,W)
if __name__=='__main__':
    S=80; row=[]
    for n in ('IMG_5717','IMG_5718','IMG_5716','IMG_5715'):
        o,ok,r=orto(n,-14.2,-8.0,-6,12,S); o=cv2.putText(o.copy(),n,(4,18),0,.6,(255,0,0),2); row.append(o)
    cv2.imwrite(D+'shots/zem1.jpg',np.hstack(row)[...,::-1]); print(np.hstack(row).shape)
    row=[]
    for n in ('IMG_5705','IMG_5706'):
        o,ok,r=orto(n,-3.5,14,6,13,S); o=(255*np.clip((o/255.0)**(1/1.7),0,1)).astype(np.uint8); o=cv2.putText(o.copy(),n,(4,18),0,.6,(255,0,0),2); row.append(o)
    cv2.imwrite(D+'shots/zem2.jpg',np.vstack(row)[...,::-1]); print(np.vstack(row).shape)
