import numpy as np
from PIL import Image
def canli(im,doy=1.45,gama=.80,kaz=1.06,kontrast=.10,beyaz=.55):
    """canli renk: acar, doygunlastirir, gri-mor beyazlari temizler"""
    a=np.asarray(im.convert('RGBA')).astype(np.float32)/255; c=a[...,:3]; al=a[...,3:]
    c=np.clip(c,0,1)**gama*kaz
    c=c+kontrast*(c-.5)*(1-np.abs(2*np.clip(c,0,1)-1))*1.6          # orta tonlarda kontrast
    L=(c*np.array([.30,.59,.11],np.float32)).sum(-1,keepdims=True); mx=c.max(-1,keepdims=True); mn=c.min(-1,keepdims=True); s=(mx-mn)/(mx+1e-4)
    k=1+(doy-1)*np.clip(s*3.2-.30,0,1)*(1-.25*s)                     # grimsi alanlara dokunma, renklileri guclendir
    c=L+(c-L)*k
    w=np.clip((L-.60)/.30,0,1)*np.clip(1-s*3.4,0,1)*beyaz           # acik ve renksiz: beyaza cek
    c=c+(np.maximum(c,1.0*np.ones_like(c)*np.clip(L*1.10,0,1))-c)*w
    o=np.concatenate([np.clip(c,0,1),al],-1); return Image.fromarray((o*255+.5).astype(np.uint8),'RGBA')
if __name__=='__main__':
    S='noelbaba geyik penguen top kutupayisi minicam kartanesi mavitop kurabiyeadam lolipop celenk yildizcik'.split(); im=Image.new('RGB',(12*0+6*230,4*230),'#33459c')
    for i,n in enumerate(S):
        a=Image.open(f'prev/orn_{n}.png').convert('RGBA').resize((230,230),Image.LANCZOS); im.paste(a,(i%6*230,(i//6)*2*230),a); b=canli(a); im.paste(b,(i%6*230,((i//6)*2+1)*230),b)
    im.save('prev/_renk.png')
