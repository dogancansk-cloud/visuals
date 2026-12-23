exec(open('work/snd.py').read())
IR=verb(2.6,5000,.015); IRs=verb(.7,6000,.008)
def one(name,parts,L,ir=None,lufs=-20,kb=80,mono=True):
    m=Mix(L)
    for y,at,g,pan,wet in parts: m.add(y,at,g,pan,wet)
    y=m.out(ir) if ir is not None else m.dry; t=np.arange(len(y))/SR; y=y*np.clip((L-t)/min(.4,L*.25),0,1)[:,None]; save(name,y,lufs,False,kb,mono)
nz=lambda d:R.normal(0,1,int(d*SR))
def e(d,a,r): t=T(d); return np.clip(t/a,0,1)*np.exp(-t*r)
one('shutter',[(bp(nz(.05),1800,7000)*e(.05,.001,90),.01,.5,0,.1),(bp(nz(.06),900,4200)*e(.06,.001,70),.085,.4,0,.1),(np.sin(2*np.pi*240*T(.05))*e(.05,.001,90),.012,.3,0,0)],.35,IRs,-24)
one('paper',[(bp(nz(.32),1500,8500)*np.sin(np.pi*np.linspace(0,1,int(.32*SR)))**.7*(1+.8*np.sign(np.sin(np.linspace(0,90,int(.32*SR))))*R.uniform(0,1,int(.32*SR))),.02,.3,-.2,.1),(bp(nz(.12),2200,9000)*e(.12,.01,28),.33,.35,.2,.1)],.6,IRs,-28)
st=nz(.55); one('match',[(bp(st,2600,9500)*np.clip(T(.55)/.02,0,1)*np.exp(-T(.55)*5)*(1+R.normal(0,.6,len(st)).clip(0)),.02,.4,0,.15),(lp(nz(1.3),900)*np.sin(np.pi*np.linspace(0,1,int(1.3*SR))**.35)**1.5,.12,.35,0,.2),(bp(nz(1.2),300,1500)*e(1.2,.05,3.2),.12,.3,0,.2)],1.7,IRs,-25)
def pour():
    L=2.6; m=Mix(L); t=T(2.2); y=bp(nz(2.2),500,4200)*np.clip(t/.15,0,1)*np.clip((2.2-t)/.6,0,1)*.30; m.add(y,.02,1,0,.2)
    for _ in range(150):
        f=R.uniform(480,1900); tt=T(.07); a=R.uniform(.05,2.1); m.add(np.sin(2*np.pi*f*tt*(1+3*tt))*np.exp(-tt*60),a,R.uniform(.05,.28)*np.clip((2.3-a)/.8,.1,1),R.uniform(-.4,.4),.2)
    return m
m=pour(); y=m.out(IRs); y*=np.clip((2.6-np.arange(len(y))/SR)/.4,0,1)[:,None]; save('pour',y,-26,False,80)
for i,f in enumerate(('D5','A5','D6')): one(f'chime{i+1}',[(bell(hz(f),3.4),.01,.5,0,.5),(bell(hz(f)*.5,3.0),.01,.18,0,.5)],3.8,IR,-25,80,False)
one('rin',[(bell(hz('A4')*1.005,4.4,((1,1,.55),(2.71,.35,1.1),(5.1,.12,2.4)),.9),.01,.5,0,.5)],4.8,IR,-26,80,False)
one('clap',[(rim(),.01,.8,0,.5),(rim(),.62,.6,0,.5),(rim(),1.02,.5,0,.5),(rim(),1.28,.42,0,.5),(rim(),1.45,.36,0,.5),(rim(),1.57,.32,0,.5)],2.9,IR,-24,80,False)
one('taiko',[(drum(52,2.2,.3,3),.01,1,0,.55)],3.2,IR,-22,80,False)
def far(): 
    p=[]; 
    for k,(a,v) in enumerate([(0,1),(.55,.6),(.82,.6),(1.1,.9),(1.65,.6),(1.92,.7),(2.2,1),(2.75,.6),(3.02,.6),(3.3,.9)]): p.append((lp(drum(66,1.4,.2,5),420),.05+a,v*np.clip(1.15-a/5,.4,1),-.5,.85))
    return p
one('drumsfar',far(),5.4,verb(3.4,1200,.09),-30,80,False)
one('tap',[(rim(),.004,.6,0,.25),(np.sin(2*np.pi*410*T(.06))*e(.06,.001,60),.004,.4,0,.2)],.32,IRs,-27)
one('puff',[(lp(nz(.5),1500)*np.sin(np.pi*np.linspace(0,1,int(.5*SR))**.45)**2,.01,.5,0,.4),(bell(hz('G5'),3.2),.30,.22,.1,.7),(bell(hz('D5'),3.2),.75,.16,-.1,.7)],4.2,IR,-28,80,False)
