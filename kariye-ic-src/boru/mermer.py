# ic narteks mermer kaplama: gorunen panolar asagi devam eder; ikinci yesil kusak ve alt levhalar fotograftaki olculerle
from tasduvar import *; from yorgan import orgu,kopyala; import tasduvar as td
YT={'IW':.62,'IW2k':.62,'IWk':.62,'IW2':.62,'IS':.62,'IE':.62,'IE3':.62}; ads=['IW','IWk','IW2k','IW2','IS','IE','IE3']; r=200
K1=(-.505,-.765); K2=-1.925                     # birinci kusak (ust,alt); ikinci kusagin ustu (IMG_5718)
SIL={'IW':[(1.0,3.28,-.86,-4),(6.30,6.72,-.55,-4),(6.95,8,-.62,-4),(7.25,7.72,.7,-.55),(4.1,4.32,-1.0,-1.0)],'IWk':[(0,1,1,-4)],'IW2k':[(0,1,1,-4)],'IW2':[(0,1.78,.7,-4),(1.7,2.25,-1.05,-4)],'IS':[(2.25,3.4,-.28,-4),(2.05,2.35,-.45,-4),(3.2,3.4,.4,-4)],'IE':[(0,.28,-.4,-4),(.2,.6,-.85,-1.25),(1.35,1.68,-1.8,-4),(6.0,6.65,-1.75,-4)],'IE3':[(0,1.3,-.55,-4),(3.9,4.2,.7,-.7)]}
if __name__=='__main__':
    td.SIL.clear(); td.SIL.update(SIL); td.KORU.clear(); td.KAY.clear(); H0=.70; I,B,M,K,pos=birlesik(ads,YT,r,top=H0,bot=-3.95); H,W=B.shape; Yr=H0-(np.arange(H)+.5)/r; ok=M&~B
    X0=lambda a,s:pos[a][0]+int(s*r)
    # 1) ust ve orta bolge (kusak2 ustune kadar): ayni yukseklikteki gercek panolardan
    zon=np.zeros((H,W),bool); zon[(Yr>K2-.02)&(Yr<.62)]=True
    des=zon.copy(); des[:,X0('IE',1.66):X0('IE',5.92)]=False; des[:,X0('IE',6.62):X0('IE',7.75)]=False   # Deesis duvari ve Pavlus cercevesi ayri
    kay=ok&zon; 
    for a,s0,s1,y0,y1 in (('IE',1.6,8.2,1,-4),('IW2',0,2.12,1,-4),('IE3',3.2,6,1,-4),('IS',.75,2.4,-.2,-4),('IW',2.62,2.95,1,-.55),('IE3',0,2.2,1,-.45),('IW',6.9,8,1,-4)): kay[(Yr<y0)&(Yr>y1),X0(a,s0):X0(a,s1)]=False
    lo,n=taban(I,ok,r,.8); d=np.where(ok[...,None],I-lo,0).astype(np.float32); L=uzat(lo,ok&(n>.2),r)
    ce=None
    OY,OX,sen,rr=orgu(d,B&M&des,kay,M,r,blok=(1.1,.9),pay=.16,min_oran=.9,tekrar=.25,seed=11,dy_m=.36); out,yeni=kopyala(d,B&M,M,OY,OX,sen,rr,r); y=(yeni|(B&M&des))&M; A=np.where(y[...,None],out+np.where(ok[...,None],lo,L),I); np.savez(D+'lev2/_mermer1.npz',A=A.astype(np.float16),y=y)
    ims=[]
    for a in ads:
        x,w,o,h=pos[a]; ims.append(izgarali(a,90,H0,A[:,x:x+w],np.zeros((H,w),bool),M[:,x:x+w]))
    yigin([np.hstack(ims[:2]),np.hstack(ims[2:5]),ims[5],ims[6]],'m1.jpg')
