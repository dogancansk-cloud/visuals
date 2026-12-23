# ana haritadaki (istanbul3d-v2) medrese, han, hamam, türbe, hisar ve kapı modellerinden 1786'da ayakta olanlar -> gen/yapi_sel.pkl
import pickle,numpy as np
D,W=pickle.load(open('gen/yapi.pkl','rb'))
BIRAK={'sultanahmet-medrese','t_ahmet','ibrahimpasa','cemberlitas'}   # eski sayfadaki model yeterli
S=[]
for k,d in D.items():
    if k in BIRAK: continue
    p,i,c=d['p'].astype(float),d['i'],d['c']
    if k=='tophane':                                                  # saat kulesi (1849) dışarıda
        m=p[i].mean(1);i=i[np.hypot(m[:,0]-326,m[:,2]+355)>25]
    if k=='tekfur':                                                   # 1786'da çatısız: kırmızı çatı saçak altına iner, koyu
        n_=np.cross(p[i[:,1]]-p[i[:,0]],p[i[:,2]]-p[i[:,0]]);u_=np.abs(n_[:,1])>.35*np.linalg.norm(n_,axis=1);cc=c[i[:,0]].astype(int);R=u_&(cc[:,0]>cc[:,2]*1.9)&(p[i].mean(1)[:,1]>p[:,1].max()-9);print('tekfur cati',R.sum(),p[i[R]][...,1].min(),p[i[R]][...,1].max());p=p.copy();c=c.copy();q=np.unique(i[R]);ye=p[i[R]][...,1].min();p[q,1]=ye-.5;c[q]=(112,98,80)
    w=W.get(k[2:] if k.startswith('t_') else k)
    if w and k!='tophane': P=[np.array(q,float) for q in w]
    elif k=='tophane': P=[np.array(q,float) for q in W['tophane']]+[np.array(q,float) for q in W['cesme']]
    elif k=='yedikule': P=[np.array([(-4770,3282),(-4675,3260),(-4600,3334),(-4617,3436),(-4743,3476),(-4772,3345)],float)]
    elif k=='t_gulbahar': P=[np.array([-2431,474.5])+6.5*np.c_[np.cos(np.linspace(0,6.28,9)[:-1]),np.sin(np.linspace(0,6.28,9)[:-1])]]
    else: P=[]
    u,inv=np.unique(np.c_[np.round(p[i.ravel()]*50),c[i.ravel()]].astype(np.int64),axis=0,return_inverse=True);v=u[:,:3]/50.;S.append(dict(k=k,v=v,i=inv.reshape(-1,3),c=u[:,3:].astype(np.uint8),P=P))
pickle.dump(S,open('gen/yapi_sel.pkl','wb'));print(len(S),'yapi',sum(len(s['i']) for s in S),'ucgen')
