# GLB icin ham diziler
from son4 import *; import sys,json
key=sys.argv[1]; VX,TR,VU,TP,TC,Y=model(key); os_=D+'glb2/'; import os; os.makedirs(os_,exist_ok=True); meta={'key':key,'sayfa':[]}
for k in (0,1):
    t=TR[TP==k]; u,inv=np.unique(t,return_inverse=True); I=inv.reshape(-1,3).astype(np.uint32); P=VX[u].astype(np.float32); U=VU[u].astype(np.float32); P.tofile(os_+'%s%d_p.bin'%(key,k)); U.tofile(os_+'%s%d_u.bin'%(key,k)); I.tofile(os_+'%s%d_i.bin'%(key,k)); meta['sayfa'].append(dict(nv=len(P),nt=len(I))); print(key,k,len(P),len(I))
a=D+'arka_son.npz'
if os.path.exists(a):
    q=np.load(a); q['P'].astype(np.float32).tofile(os_+'arka_p.bin'); q['C'].astype(np.uint16).tofile(os_+'arka_c.bin'); q['I'].astype(np.uint32).tofile(os_+'arka_i.bin'); meta['arka']=dict(nv=len(q['P']),nt=len(q['I'])); print('arka',len(q['P']),len(q['I']))
json.dump(meta,open(os_+key+'.json','w'))
