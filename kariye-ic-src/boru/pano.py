# parekklesion alt duvarlari: pano (dado) ve mezar nisi altindaki kaba orgu ayri ayri tamamlanir
import tasduvar as td; from tasduvar import *; from yorgan import orgu,kopyala
YT={'PNa':-2.26,'PNb':-2.26,'PN':-2.26,'PNk':-2.26,'PNc':-2.52,'PE':-2.76,'PSa':-1.85}; ads=list(YT)
SIL={'PNa':[(.02,.32,-2.62,-4),(0,2.7,-3.0,-4),(2.05,2.7,-2.7,-4),(2.2,2.7,-2.2,-2.6)],'PNb':[(4.15,4.80,-3.36,-4),(.68,1.85,-3.3,-4),(0,5.3,-3.70,-4),(0,.14,-3.3,-4)],'PN':[(1.2,2.32,-2.3,-4),(2.2,5.72,-3.18,-4),(4.35,5.05,-2.68,-4),(2.1,2.9,-2.2,-2.85),(2.3,4.4,-2.70,-3.3),(0,1.3,-3.72,-4),(5.0,5.72,-2.68,-4)],'PNk':[(0,2.7,-2.95,-4),(.55,.72,-2.7,-4),(2.05,2.7,-2.6,-4)],'PNc':[(0,.4,-2.6,-4),(.9,2.65,-2.52,-4),(0,4.9,-3.12,-4)],'PE':[(0,1,-2.7,-2.92),(0,1,-3.2,-4)],'PSa':[(1.52,2.24,-2.76,-4),(2.26,2.84,-2.72,-4),(4.80,5.62,-2.72,-4),(5.5,10.35,-2.70,-4),(1.6,2.3,-2.95,-4),(0,2.7,-3.3,-4),(2.5,3.2,-2.72,-4),(3.0,5.6,-2.98,-4),(12.4,13.0,-2.9,-4),(14.2,19.3,-2.66,-4),(16.2,17.5,-2.4,-4),(17.5,19.3,-1.95,-4),(10.0,10.62,-2.4,-4),(10.2,13.1,-3.74,-4)]}
PANO={'PNa':[(0,2.7)],'PNb':[(0,.66)],'PN':[(0,1.27),(5.02,5.72)],'PNk':[(0,.22)],'PNc':[(1.66,4.9)],'PE':[(0,1)],'PSa':[(0,5.7),(9.25,12.93),(16.42,19.3)]}
ORG={'PNb':[(.66,5.3)],'PN':[(1.27,5.02)],'PSa':[(5.7,9.25),(12.93,16.42)]}
KP={'PSa':[(10.68,12.42,-1.9,-3.95),(.03,2.5,-2.55,-3.28)],'PN':[(.05,1.16,-2.3,-3.95)],'PNb':[(.15,.62,-2.3,-3.72)],'PNc':[(3.95,4.82,-2.55,-3.1)],'PNa':[(.36,2.0,-2.3,-2.95)]}
KO={'PNb':[(1.9,5.15,-2.58,-3.95),(.75,1.6,-2.6,-3.28)],'PSa':[(13.05,14.05,-2.52,-3.95)],'PN':[(2.95,4.2,-2.62,-2.72)]}
def bolge(pos,Hs,tanim,tam=False,top=0.0,r=200):
    z=np.zeros(Hs,bool)
    for a,L in tanim.items():
        x,w,o,h=pos[a]
        for q in L:
            y0,y1=(q[2],q[3]) if tam else (0,-4); z[max(0,int((top-y0)*r)):int((top-y1)*r),x+int(q[0]*r):x+min(w,int(q[1]*r))]=True
    return z
if __name__=='__main__':
    td.SIL.clear(); td.SIL.update(SIL); td.KORU.clear(); td.KAY.clear(); td.KAY.update({a:[(0,30,0,-4)] for a in ads}); r=200; I,B,M,K,pos=birlesik(ads,YT); ok=M&~B; print(I.shape)
    lo,n=taban(I,ok,r,.45); d=np.where(ok[...,None],I-lo,0).astype(np.float32); L=uzat(lo,ok&(n>.2),r); A=I.copy(); yeniT=np.zeros_like(B)
    for nm,Bg,Kg,blk in (('pano',PANO,KP,(1.15,1.0)),('orgu',ORG,KO,(1.2,1.0))):
        b=bolge(pos,B.shape,Bg); k=bolge(pos,B.shape,Kg,True)&ok; OY,OX,sen,rr=orgu(d,(B&M)&b,k,M,r,blok=blk,pay=.16,min_oran=.93,tekrar=.35,seed=5,dy_m=.02); out,yeni=kopyala(d,B&M,M,OY,OX,sen,rr,r); y=yeni|((B&M)&b); A=np.where((y&M)[...,None],out+np.where(ok[...,None],lo,L),A); yeniT|=yeni
    kal=(B&M)&~yeniT; g=np.random.default_rng(1).normal(0,1,B.shape).astype(np.float32); g=cv2.GaussianBlur(g,(0,0),1.6)*.10+cv2.GaussianBlur(g,(0,0),9)*.35; A=np.where(kal[...,None],L+g[...,None],A); yaz(ads,A.astype(np.float32),pos)
    ims=[]
    for a in ('PNa','PNb','PN','PNk','PNc'): q=np.load(D+'lev2/'+a+'.npz'); ims.append(izgarali(a,150,YT[a],q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']))
    q=np.load(D+'lev2/PSa.npz'); s=izgarali('PSa',150,YT['PSa'],q['im'].astype(np.float32),np.zeros(q['m'].shape,bool),q['m']); yigin([np.hstack(ims[:2]),np.hstack(ims[2:4]),ims[4],s[:,:1500],s[:,1450:]],'b5.jpg')
