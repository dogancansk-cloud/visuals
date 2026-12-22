import numpy as np,sys
sys.path.insert(0,'/tmp/claude-0/s/707837718503/scratchpad')
from gcp import G
P=np.array([[g[1],g[2]] for g in G],float);W=np.array([[g[3],g[4]] for g in G],float)
A=np.c_[P,np.ones(len(P))]
use=np.ones(len(P),bool)
for it in range(6):
    C,_,_,_=np.linalg.lstsq(A[use],W[use],rcond=None); r=np.hypot(*(A@C-W).T); th=max(130,2.5*np.median(r[use])); n=r<th
    if (n==use).all(): break
    use=n
print(C.T); s=np.sqrt(abs(np.linalg.det(C[:2]))); print('m/px',s,'rot',np.degrees(np.arctan2(C[0,1],C[0,0])))
for g,q,u,d in sorted(zip(G,r,use,(A@C-W)),key=lambda t:-t[1]): print(g[0],round(q),'' if u else 'DISI',d.round())
print('ortanca',np.median(r[use]))
