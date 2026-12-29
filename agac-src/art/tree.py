import sys; from lib import *
import time
S=int(sys.argv[1]) if len(sys.argv)>1 else 24; PX=int(sys.argv[2]) if len(sys.argv)>2 else 700
only=sys.argv[3].split(',') if len(sys.argv)>3 else None
s=reset(S); lights(1.25,(0,0,3))
W,H=7.2,8.6; camera((0,0,3.35),W,H,PX,pitch=9)
# her kat: (alt z, ust z, alt yaricap, ust yaricap, lob, faz)
TIERS=[(0.55,3.0,2.80,0.55,8,1.15),(1.95,4.05,2.24,0.42,7,0.55),(3.15,5.0,1.72,0.32,7,1.6),(4.2,5.85,1.24,0.22,6,0.75),(5.1,6.95,0.80,0.02,5,1.5)]
pine=mat('pine','#1d6a4c',rough=0.9)
ph=hair_mat('ph','#07483a','#1f8058',tip='#4fb884')
snow=mat('snow','#f6f9ff',rough=0.65,sss=0.25,bump=0.25,bump_scale=9)
sh=hair_mat('sh','#eaf1ff','#ffffff',rough=0.8)
def smooth(x): return x*x*(3-2*x)
groups=[]
for ti,(z0,z1,r0,r1,lob,f) in enumerate(TIERS):
    seg=lob*14; rings=22; V=[];F=[]
    def surf(t,a,off=0.0):
        # t: 0 ust, 1 alt kenar
        sc=0.5+0.5*math.cos(lob*a+f)      # 1: lob ucu
        sc=sc**0.7
        r=r1+(r0-r1)*(0.40*t+0.60*t**1.9)
        r*=1+0.13*(sc-0.5)*t**2
        z=z1+(z0-z1)*t**0.86-0.30*r0/2*(sc-0.35)*t**4
        # yastik gibi sismanlik
        puff=0.10*math.sin(math.pi*t)*(0.5+0.5*sc)
        return ((r+puff+off)*math.cos(a),(r+puff+off)*math.sin(a),z+off*0.8)
    for i in range(rings+1):
        t=i/rings
        for j in range(seg): V.append(surf(t,2*math.pi*j/seg))
    # alt dudak iceri kivrim
    base=rings*seg
    for q,(dr,dz) in enumerate([(-0.03,-0.07),(-0.12,-0.10),(-0.25,-0.05),(-0.5,0.12)]):
        for j in range(seg):
            x,y,z=V[base+j]; a=2*math.pi*j/seg; V.append((x+dr*math.cos(a),y+dr*math.sin(a),z+dz))
    R=rings+1+4
    for i in range(R-1):
        for j in range(seg): F.append((i*seg+j,(i+1)*seg+j,(i+1)*seg+(j+1)%seg,i*seg+(j+1)%seg))
    objs=[mesh('tier',V,F,pine)]
    cnt=int(26000*(r0/2.75)**1.4)+6000
    objs.append(fur_on(V,F,ph,cnt,0.17*(0.75+0.25*r0/2.75),0.0105,droop=0.55,jitter=0.42,seed=ti+1,curl=0.10,mask=lambda P:P[:,1]<0.35*r0))
    # kar ortusu: ustten asagi, kenari dalgali
    rng=np.random.default_rng(40+ti); ph_=rng.random(4)*6.28; 
    def edge(a):
        base=0.76 if ti<4 else 0.52
        e=base+0.13*math.sin(3*a+ph_[0])+0.10*math.sin(5*a+ph_[1])+0.07*math.sin(9*a+ph_[2])
        return max(0.30,min(0.90,e))
    SV=[];SF=[];sr=18; ss=seg
    if ti==4: pass
    for i in range(sr+1):
        q=i/sr
        for j in range(ss):
            a=2*math.pi*j/ss; e=edge(a); t=0.0+q*e
            th=0.115*(1-q**5)**0.5 if q<1 else 0.0
            th*=0.8+0.25*math.sin(4*a+ph_[3]+6*q)
            x,y,z=surf(t,a,0.03+th if q<1 else -0.03); SV.append((x,y,z))
    for i in range(sr):
        for j in range(ss): SF.append((i*ss+j,(i+1)*ss+j,(i+1)*ss+(j+1)%ss,i*ss+(j+1)%ss))
    o=mesh('snow',SV,SF,snow); md=o.modifiers.new('s','SUBSURF'); md.levels=1; md.render_levels=1; objs.append(o)
    objs.append(fur_on(SV,SF,sh,int(cnt*0.8),0.05,0.009,droop=0.2,jitter=0.8,seed=60+ti,mask=lambda P:P[:,1]<0.35*r0))
    groups.append(objs)
# govde
wood=mat('wood','#7a4a2c',rough=0.8,color2='#94603a',noise=1,noise_scale=5,bump=0.6,bump_scale=12)
trunk=[lathe('tr',[(0.0,-0.75),(0.56,-0.75),(0.50,-0.55),(0.36,0.1),(0.33,1.2),(0.0,1.2)],wood)]
import json
def sahne(x,y,z): p=math.radians(9); return (round(x,3),round(3.35+(z-3.35)*math.cos(p)+y*math.sin(p),3))
if only and 'veri' in only:
    tel=[]
    for ti,(z0,z1,r0,r1,lob,f) in enumerate(TIERS):
        def surf(t,a,off=0.0):
            sc=(0.5+0.5*math.cos(lob*a+f))**0.7; r=r1+(r0-r1)*(0.40*t+0.60*t**1.9); r*=1+0.13*(sc-0.5)*t**2
            z=z1+(z0-z1)*t**0.86-0.30*r0/2*(sc-0.35)*t**4; puff=0.10*math.sin(math.pi*t)*(0.5+0.5*sc); return ((r+puff+off)*math.cos(a),(r+puff+off)*math.sin(a),z+off*0.8)
        P=[]
        for i in range(61):
            u=i/60; a=-math.pi+0.06+u*(math.pi-0.12); t=(0.86 if ti<4 else .80)-.0*u+0.055*math.sin(u*math.pi*(5-ti if ti<4 else 2))
            P.append(sahne(*surf(t,a,0.13)))
        tel.append(P)
    json.dump(tel,open(os.path.join(OUT,'tel.json'),'w')); sys.exit()
allg=[('trunk',trunk)]+[(f'tier{i}',g) for i,g in enumerate(groups)]
for nm,g in allg:
    if only and nm not in only and 'all' not in only: continue
    if only and 'all' in only: break
    for n2,g2 in allg:
        for o in g2: o.visible_camera=(n2==nm)
    t=time.time(); render('tree_'+nm); print(nm,round(time.time()-t,1),flush=True)
if only and 'all' in only:
    t=time.time(); render('tree_all'); print('all',round(time.time()-t,1))
