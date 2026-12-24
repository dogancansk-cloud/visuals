from boya import *; import sys
def yukle(ad): q=np.load(D+'lev/'+ad+'.npz'); return q['im'].astype(np.float32),q['bos'],q['m']
def resim(im,bos=None,m=None,renk=(0,150,70)):
    c=srgb(omuz(im.reshape(-1,3))).reshape(im.shape).astype(np.uint8)
    if bos is not None: c[bos&m]=renk; c[~m]=(20,20,30)
    return c
def izgarali(ad,S,ytop,im=None,bos=None,m=None,keskin=None,h=None):
    if im is None: im,bos,m=yukle(ad)
    c=resim(im,bos,m); f=S/200; c=cv2.resize(c,None,fx=f,fy=f,interpolation=cv2.INTER_AREA); H,W=c.shape[:2]
    for s in range(0,int(W/S)+1): cv2.line(c,(int(s*S),0),(int(s*S),H),(255,255,0),1); cv2.putText(c,str(s),(int(s*S)+2,H-3),0,.4,(255,0,0),1)
    for y in range(0,-4,-1):
        p=int((ytop-y)*S); 
        if 0<=p<H: cv2.line(c,(0,p),(W,p),(0,255,255),1); cv2.putText(c,str(y),(2,p-2),0,.4,(255,0,0),1)
    c=cv2.copyMakeBorder(c,15,3,0,0,cv2.BORDER_CONSTANT,value=(255,255,255)); cv2.putText(c,ad,(3,11),0,.42,(0,0,0),1); return c
def yigin(ims,out):
    W=max(i.shape[1] for i in ims); a=np.vstack([cv2.copyMakeBorder(i,0,0,0,W-i.shape[1],cv2.BORDER_CONSTANT,value=(255,255,255)) for i in ims]); cv2.imwrite(D+'shots/'+out,a[...,::-1],[1,90]); print(out,a.shape)
if __name__=='__main__':
    yt={'DE':-.08,'DE2':-.08,'DW':-.08,'DW2':-.08,'DS':-.08,'DN':-.08,'DN2':-.08}
    yigin([izgarali('DE',90,-.08),izgarali('DE2',90,-.08),izgarali('DS',90,-.08)],'b1.jpg'); yigin([izgarali('DW',90,-.08),izgarali('DW2',90,-.08),np.hstack([izgarali('DN',90,-.08),izgarali('DN2',90,-.08)])],'b2.jpg')
