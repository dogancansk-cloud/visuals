import cv2,json,sys,numpy as np
k=cv2.imread('/tmp/claude-0/s/707837718503/scratchpad/kw.png',0); X0,Z0,st=-6300,-3900,2
def tp(x,z): return int((x-X0)/st),int((z-Z0)/st)
c=cv2.cvtColor(k,cv2.COLOR_GRAY2BGR)
w=json.load(open('/tmp/v/istanbul3d/data/walls.json'))
for kk,col in (('main',(0,0,255)),('outer',(0,140,255))):
    for q in w['koc'][kk]:
        try:
            pts=np.array([tp(q[i],q[i+1]) for i in range(0,len(q)-1,2)]) if not isinstance(q[0],list) else np.array([tp(*p[:2]) for p in q]); cv2.polylines(c,[pts],False,col,3)
        except Exception as e: print(kk,str(q)[:120]); break
for b in w['boxes']:
    x,_,z,L,h,t,ry=b[:7]; dx,dz=np.cos(ry)*L/2,-np.sin(ry)*L/2; cv2.line(c,tp(x-dx,z-dz),tp(x+dx,z+dz),(200,0,200),3)
A=json.load(open('/tmp/v/istanbul3d/data/mosques.json'))['mosques']+json.load(open('/tmp/v/istanbul3d/data/wm17_asia.json'))['mosques']
for m in A: cv2.circle(c,tp(m['x'],m['z']),7,(0,150,0),2)
meta=json.load(open('/tmp/v/istanbul3d-v2/data/meta.json'))
for poly in meta['sea']:
    for r in poly: cv2.polylines(c,[np.array([tp(r[i],r[i+1]) for i in range(0,len(r),2)])],True,(220,120,0),2)
cv2.imwrite('ov.png',c)
def crop(x,z,w,h,o,mx=1500):
    a,b=tp(x,z);d=c[max(0,b):b+h//st,max(0,a):a+w//st];s=mx/max(d.shape[:2]);cv2.imwrite(o,cv2.resize(d,None,fx=s,fy=s,interpolation=cv2.INTER_AREA))
crop(-6300,-3900,12800,9700,'o0.png',1600);crop(-5200,-1900,3200,3000,'o1.png');crop(-1800,-700,2800,3200,'o2.png')
