exec(open('work/snd.py').read())
def noise(L,c=2): # seamless noise: random phases on the loop's own frequencies
    n=int(L*SR); 
    def one(): s=np.exp(1j*R.uniform(0,2*np.pi,n//2+1)); return s
    return n,[one() for _ in range(c)]
def shaped(L,fn,c=2):
    n,S_=noise(L,c); f=np.fft.rfftfreq(n,1/SR); a=fn(np.maximum(f,1)); y=np.stack([np.fft.irfft(s*a,n) for s in S_],1); return y/np.sqrt((y**2).mean())
def slow(L,lo,hi,k=3,seed=0): # slow periodic movement between lo and hi
    r=np.random.default_rng(seed); t=T(L); y=sum(np.sin(2*np.pi*m*t/L+r.uniform(0,6.28))/m**.5 for m in range(1,k+1)); y=(y-y.min())/(y.max()-y.min()); return lo+(hi-lo)*y
band=lambda lo,hi,s=1.0:(lambda f:1/(1+(lo/f)**(2*s))/(1+(f/hi)**(2*s)))
def drops(L,rate,flo,fhi,g=(.05,.5),dec=(60,220),bub=False):
    m=Mix(L)
    for _ in range(int(L*rate)):
        f=np.exp(R.uniform(np.log(flo),np.log(fhi))); d=R.uniform(*dec); t=T(min(.12,7/d)); w=np.sin(2*np.pi*f*t*(1+(R.uniform(.5,2.5)*t if bub else 0)))*np.exp(-t*d)*np.clip(t/.0006,0,1)
        m.add(w,R.uniform(0,L),R.uniform(*g)**2,R.uniform(-.9,.9),0)
    return m.dry
L=14
rain=shaped(L,band(500,7000,.8))*.5*slow(L,.8,1,4,1)[:,None]+shaped(L,band(90,420))*.18+drops(L,150,1400,6500,(.2,.9))*1.6+drops(L,9,500,1300,(.3,.9),(28,70),True)*1.6
save('rain',rain,-27,kb=80)
hard=shaped(L,band(260,5200,.8))*.6*slow(L,.75,1,5,2)[:,None]+shaped(L,band(60,300))*.32+drops(L,260,900,4800,(.2,.9))*1.3+drops(L,26,380,1100,(.3,.95),(26,60),True)*1.5
save('storm',hard,-25,kb=80)
win=shaped(L,band(120,900,1.4))*.6*slow(L,.7,1,4,3)[:,None]+drops(L,34,700,2200,(.2,.8),(60,140))*.9
save('window',win,-29,kb=64)
# water against stone
L=16; w=shaped(L,band(180,1100))*.22*slow(L,.5,1,3,4)[:,None]; m=Mix(L)
for k in range(15):
    at=k*L/15+R.uniform(-.3,.3); d=R.uniform(.7,1.4); t=T(d); e=np.sin(np.pi*np.clip(t/d,0,1)**.55)**2; y=bp(R.normal(0,1,len(t)),R.uniform(220,360),R.uniform(800,1500))*e; m.add(y,at,R.uniform(.25,.7),R.uniform(-.7,.7),0)
    for _ in range(R.integers(2,6)):
        f=R.uniform(320,900); tt=T(.13); m.add(np.sin(2*np.pi*f*tt*(1+2.2*tt))*np.exp(-tt*34),at+R.uniform(0,d),R.uniform(.03,.13),R.uniform(-.8,.8),0)
save('water',w*.5+m.dry,-29,kb=80)
# courtyard: air in the leaves
L=16; lv=shaped(L,band(1200,6500))*(slow(L,.05,1,5,8)**2)[:,None]*.5+shaped(L,band(70,360))*.5*slow(L,.5,1,3,9)[:,None]
save('leaves',lv,-32,kb=64)
# takoyaki griddle
L=10; sz=shaped(L,band(2200,9500))*.32*slow(L,.55,1,6,11)[:,None]+shaped(L,band(100,380))*.12+drops(L,210,2400,9000,(.1,.95),(150,420))*2.2+drops(L,7,500,1400,(.4,.9),(50,90),True)*1.2
save('griddle',sz,-31,kb=80)
# hotel room / parking lot: hum and far city
L=12; t=T(L); hum=lambda f,a:np.stack([np.sin(2*np.pi*round(f*L)/L*t+p) for p in (0,.7)],1)*a
rm=shaped(L,band(50,240))*.6+shaped(L,band(300,1200))*.10*slow(L,.4,1,3,12)[:,None]+hum(100,.10)+hum(200,.04)
save('room',rm,-36,kb=64)
lot=shaped(L,band(60,300))*.45*slow(L,.4,1,3,13)[:,None]+hum(100,.30)+hum(200,.20)+hum(300,.10)+hum(400,.07)+shaped(L,band(900,3500))*.05
save('lot',lot,-35,kb=64)
# first birds
L=18; m=Mix(L)
def chirp(kind):
    if kind==0: d=R.uniform(.05,.09); t=T(d); f0=R.uniform(3600,4700); f=f0*(1+.28*np.sin(np.pi*t/d)); 
    else: d=R.uniform(.14,.26); t=T(d); f0=R.uniform(2600,3300); f=f0*(1+.16*np.sin(2*np.pi*t*R.uniform(14,22))-.25*t/d)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/d)**1.2
at=.6
while at<L-1:
    pan=R.uniform(-.9,.9); g=R.uniform(.12,.5); k=R.integers(0,2)
    for j in range(R.integers(2,6)): m.add(chirp(k),at,g*R.uniform(.7,1),pan,.55); at+=R.uniform(.09,.2)
    at+=R.uniform(.7,2.4)
bd=m.out(verb(1.8,6000))+shaped(L,band(200,1400))*.012
save('birds',bd,-31,kb=64)
import json; json.dump(LOOP,open('work/loop_amb.json','w'))
