import numpy as np
from dom import *
T=np.load(S+'gen/T.npy')
def ground(x,z):
    fx=(np.asarray(x,float)-X0)/STEP;fz=(np.asarray(z,float)-Z0)/STEP
    i=np.clip(np.floor(fx).astype(int),0,NX-2);j=np.clip(np.floor(fz).astype(int),0,NZ-2);u=np.clip(fx-i,0,1);v=np.clip(fz-j,0,1)
    a=T[j,i]/10;b=T[j,i+1]/10;c=T[j+1,i]/10;d=T[j+1,i+1]/10
    return np.where(u+v<=1,a+(b-a)*u+(c-a)*v,d+(c-d)*(1-u)+(b-d)*(1-v))
