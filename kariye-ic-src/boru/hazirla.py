# butun levhalari 200 px/m uret ve sakla
from lev import *
if __name__=='__main__':
    LL=tum_levhalar(); sec=sys.argv[1:]; kaynaklar(); r=200
    for L in LL:
        if sec and L.ad not in sec: continue
        t=time.time(); u,v,X=L.grid(r)
        if L.tur=='kubbe': continue
        im,bos,m=uret(L,r); a=getattr(L,'bul',None); np.savez(D+'lev/'+L.ad+'.npz',im=im.astype(np.float16),bos=bos,m=m); print(L.ad,im.shape,round(time.time()-t,1),flush=True)
