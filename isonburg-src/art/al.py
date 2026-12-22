"""Nano Banana'dan gelen sayfayı oyuna alır.
python3 art/al.py 01_evler gelen_resim.png [gece_resmi.png]
Her hücredeki çizimi bulur, zemini siler, eski çizimin yerine ve boyuna oturtur -> art/gelen/. Sonra: build_atlas.py, build.py"""
import json,os,sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from sayfa import SAYFA,ROOT,HERE
K=2                                     # oyundaki çizimin kaç katı ayrıntı saklansın
GEL=os.path.join(HERE,'gelen'); os.makedirs(GEL,exist_ok=True)
def mask(im):
    a=np.asarray(im.convert('RGBA')).astype(float); rgb=a[...,:3]; al=a[...,3]/255
    if (al<.05).mean()>.12: return rgb,al,'şeffaf'
    b=np.concatenate([rgb[:6].reshape(-1,3),rgb[-6:].reshape(-1,3),rgb[:,:6].reshape(-1,3),rgb[:,-6:].reshape(-1,3)]); bg=np.median(b,0)
    d=np.sqrt(((rgb-bg)**2).sum(-1)); mg=bg[0]>180 and bg[2]>180 and bg[1]<120
    if mg:      # macenta: içerideki boşluklar da silinir, kenara bulaşan renk temizlenir
        s=np.clip((np.minimum(rgb[...,0],rgb[...,2])-rgb[...,1])/max(60,min(bg[0],bg[2])-bg[1]),0,1); al=np.clip(1-(s-.25)/.5,0,1)
        ex=np.clip(np.minimum(rgb[...,0],rgb[...,2])-rgb[...,1],0,None)*np.where(s>.12,1,0); rgb=rgb.copy(); rgb[...,0]-=ex; rgb[...,2]-=ex
        return rgb.clip(0,255),al,'macenta'
    near=d<38; lab,n=nd.label(near); ids=np.unique(np.concatenate([lab[0],lab[-1],lab[:,0],lab[:,-1]])); out=np.isin(lab,ids[ids>0]); al=1-nd.gaussian_filter(out.astype(float),.8)
    return rgb,np.clip((al-.35)/.4,0,1),'düz zemin'
def al(ad,yol,gece=None):
    global K; K=4 if ad.startswith('09') else 2      # simgeler küçük, daha çok ayrıntı
    c,r,L,_=SAYFA[ad]; J=json.load(open(os.path.join(ROOT,'out','atlas0.json'))) if os.path.exists(os.path.join(ROOT,'out','atlas0.json')) else json.load(open(os.path.join(ROOT,'out','atlas.json')))
    jp=os.path.join(GEL,'gelen.json'); G=json.load(open(jp)) if os.path.exists(jp) else {}
    im=Image.open(yol); rgb,A,tur=mask(im); H,W=A.shape; print(ad,im.size,tur)
    if gece: g=Image.open(gece); g=g.resize(im.size,Image.LANCZOS) if g.size!=im.size else g; grgb,gA,_t=mask(g)
    lab,n=nd.label(nd.binary_dilation(A>.5,iterations=max(2,W//400))); cw,ch=W/c,H/r
    com=nd.center_of_mass(A>.5,lab,range(1,n+1)); area=nd.sum(A>.5,lab,range(1,n+1)); boxes=nd.find_objects(lab)
    for i,nm in enumerate(L):
        cx,cy=i%c,i//c; ids=[k for k in range(n) if area[k]>cw*ch*.0006 and int(com[k][1]//cw)==cx and int(com[k][0]//ch)==cy]
        if not ids: print('  !',nm,'bulunamadı, eskisi kalıyor'); continue
        y0=min(boxes[k][0].start for k in ids); y1=max(boxes[k][0].stop for k in ids); x0=min(boxes[k][1].start for k in ids); x1=max(boxes[k][1].stop for k in ids)
        own=np.isin(lab[y0:y1,x0:x1],[k+1 for k in ids]); m=J[nm]
        def cut(R,Al):
            a=Al[y0:y1,x0:x1]*own; yy,xx=np.where(a>.4); return R[y0:y1,x0:x1],a,(yy.min(),yy.max()+1,xx.min(),xx.max()+1)
        R,a,(ya,yb,xa,xb)=cut(rgb,A); w=xb-xa; h=yb-ya; sc=m[2]*K/w; oran=(h/w)/(m[3]/m[2])
        def put(R,a,ad2):
            q=np.dstack([R*a[...,None],a*255]); q=q[ya:yb,xa:xb]; tw=max(1,round(w*sc)); th=max(1,round(h*sc)); ch4=[np.asarray(Image.fromarray(q[...,z].astype('float32'),'F').resize((tw,th),Image.BOX if sc<1 else Image.BICUBIC)) for z in range(4)]
            al2=(ch4[3]/255).clip(0,1); col=np.dstack(ch4[:3])/np.maximum(al2,1e-3)[...,None]; al2=((al2-.3)/.4).clip(0,1); o=Image.fromarray(np.dstack([col.clip(0,255),al2*255]).astype('uint8'),'RGBA')
            o.save(os.path.join(GEL,ad2.replace('~','_gece_')+'.png'),optimize=True); ox=m[4]*K; oy=m[5]*K+(th-m[3]*K); G[ad2]=[round(ox,1),round(oy,1),K]   # alt orta nokta sabit
        put(R,a,nm); s='  '+nm+' %dx%d -> %dx%d'%(w,h,round(w*sc),round(h*sc)); 
        if abs(oran-1)>.18: s+='   ! oran %%%d değişmiş'%round((oran-1)*100)
        if gece and nm+'~l' in J:
            R2,a2,_b=cut(grgb,gA); put(R2,a,nm+'~l'); s+=' + gece'
        print(s)
    json.dump(G,open(jp,'w'),indent=0,sort_keys=True)
if __name__=='__main__': al(*sys.argv[1:])
