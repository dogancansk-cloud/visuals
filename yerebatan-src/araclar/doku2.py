import cv2, numpy as np
exec(open('doku.py').read().split("yaz=lambda")[0])
yaz=lambda n,a,q=86: cv2.imwrite(T+n+'.jpg',a,[cv2.IMWRITE_JPEG_QUALITY,q])
def normal(a,k,s=1.2,sar=True):      # parlaklik -> yukseklik -> normal haritasi
    g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY).astype(np.float32)/255; g=g-cv2.GaussianBlur(g,(0,0),24,borderType=cv2.BORDER_WRAP if False else cv2.BORDER_REFLECT); g=cv2.GaussianBlur(g,(0,0),s)
    dx=(np.roll(g,-1,1)-np.roll(g,1,1))*k; dy=(np.roll(g,-1,0)-np.roll(g,1,0))*k
    n=np.dstack([-dx,dy,np.ones_like(g)]); n/=np.linalg.norm(n,axis=2,keepdims=True); return ((n[...,::-1]*.5+.5)*255).astype(np.uint8)
t=oku('tonoz')
a=isiksiz(duz(t,[(432,690),(1228,655),(1180,1470),(400,1452)],1024,1024),60,(.50,.375,.30),1.5); yaz('tonoz',a); yaz('tonoz_n',normal(a,5))
a=isiksiz(duz(t,[(372,470),(1285,455),(1262,600),(395,625)],1120,360),40,(.49,.365,.30),1.5)
a=doseme(a,96,True,True); a=cv2.resize(a,(1024,256)); yaz('kemer',a); yaz('kemer_n',normal(a,5))
z=oku('zemin'); a=duz(z,[(420,1560),(1180,1560),(1640,2030),(0,2030)],1100,1100)
g=cv2.cvtColor(a,cv2.COLOR_BGR2GRAY); a=isiksiz(cv2.cvtColor(g,cv2.COLOR_GRAY2BGR),70,(.40,.34,.27)); a=doseme(a,76); yaz('zemin',a); yaz('zemin_n',normal(a,4.5)); print('zemin',a.shape)
s=oku('sutun'); a=isiksiz(cv2.resize(s[1290:1780,2385:2580],(552,1392)),34,(.52,.47,.41),.5); a=doseme(a,40); a=cv2.resize(a,(512,1024)); yaz('puruzlu',a); yaz('puruzlu_n',normal(a,7))
z=oku('zemin'); a=isiksiz(duz(z,[(1310,330),(1412,330),(1420,930),(1312,930)],560,1100),60,(.56,.52,.46),.4); a=doseme(a,48); a=cv2.resize(a,(512,1024)); yaz('mermer',a); yaz('mermer_n',normal(a,3))
d=oku('duvar'); a=isiksiz(cv2.resize(d[760:1330,1360:1645],(585,1170)),70,(.42,.25,.18),.8); a=doseme(a,73); a=cv2.resize(a,(512,1024)); yaz('duvar',a); yaz('duvar_n',normal(a,5))
v=oku('siva'); a=isiksiz(cv2.resize(v[262:400,515:645],(560,594)),90,(.52,.44,.36),.8); a=cv2.resize(doseme(a,48),(512,512)); yaz('siva',a)
b=isiksiz(cv2.resize(t[140:470,1405:1520],(400,1100)),50,(.55,.50,.44),.4); b=cv2.resize(doseme(b,40),(512,512)); yaz('tas',b); yaz('tas_n',normal(b,5))
W=[]
for n in ('tonoz','kemer','zemin','puruzlu','mermer','duvar','siva','tas','tonoz_n','zemin_n'):
    a=cv2.imread(T+n+'.jpg'); a=cv2.resize(a,(int(a.shape[1]*360/a.shape[0]),360)); a=a[:,:420]; cv2.putText(a,n,(5,20),0,.6,(0,255,255),2); W.append(a)
u=np.hstack(W[:5]); w=np.hstack(W[5:]); m=max(u.shape[1],w.shape[1]); P=lambda q:np.pad(q,((0,0),(0,m-q.shape[1]),(0,0))); cv2.imwrite('doku_levha2.jpg',np.vstack([P(u),P(w)]))
# 2x2 doseme denemesi: dikis var mi
z=cv2.imread(T+'zemin.jpg'); p=cv2.imread(T+'puruzlu.jpg'); k=cv2.imread(T+'duvar.jpg'); q=[cv2.resize(np.tile(i,(2,2,1)),(600,600)) for i in (z,p,k)]; cv2.imwrite('doseme.jpg',np.hstack(q))
