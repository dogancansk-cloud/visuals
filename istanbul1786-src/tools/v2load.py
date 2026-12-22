import numpy as np,json,struct,sys
R='/home/claude/visuals/istanbul3d-v2/data/lm/'
ix=json.load(open(R+'index.json'));P=[];C=[];I=[];TI=[];n=0
for q,t in enumerate(ix['tiles']+ix['extra']):
    if not(-6300<t[2]<8900 and -8400<t[3]<5800): continue
    b=open(R+'lm_%d_%d.bin'%(t[0],t[1]),'rb').read();nv,ni,ox,oz=struct.unpack('<IIff',b[:16]);o=16
    p=np.frombuffer(b,'<u2',nv*3,o).reshape(-1,3);o+=nv*6;c=np.frombuffer(b,'u1',nv*3,o).reshape(-1,3);o+=nv*3;o+=(4-o%4)%4
    i=np.frombuffer(b,'<u2' if nv<65536 else '<u4',ni,o).reshape(-1,3).astype(np.int64)
    P.append(p*.05+np.array([ox,-60,oz]));C.append(c);I.append(i+n);TI.append(np.full(len(i),q));n+=nv
P=np.vstack(P);C=np.vstack(C);I=np.vstack(I);TI=np.concatenate(TI)
np.savez('gen/v2lm.npz',p=P.astype(np.float32),c=C,i=I.astype(np.int32),t=TI.astype(np.int16));print(len(P),len(I))
