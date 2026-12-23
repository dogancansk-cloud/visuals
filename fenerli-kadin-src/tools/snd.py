import numpy as np, subprocess, sys, os
from scipy.signal import lfilter, butter, sosfilt, fftconvolve
SR=44100; R=np.random.default_rng(7)
NOTE={'C':0,'Db':1,'D':2,'Eb':3,'E':4,'F':5,'Gb':6,'G':7,'Ab':8,'A':9,'Bb':10,'B':11}
def hz(n): return 440*2**((NOTE[n[:-1]]+12*(int(n[-1])+1)-69)/12)
def T(s): return np.arange(int(s*SR))/SR
def bp(x,lo,hi,o=2): return sosfilt(butter(o,[lo,hi],'band',fs=SR,output='sos'),x)
def lp(x,f,o=2): return sosfilt(butter(o,f,'low',fs=SR,output='sos'),x)
def hp(x,f,o=2): return sosfilt(butter(o,f,'high',fs=SR,output='sos'),x)
def pluck(f,dur=3.2,bright=.55,damp=.22,decay=2.2,pos=.17):          # koto-like string
    n=int(dur*SR); D=SR/f-1.0; N=int(D); fr=D-N
    x=np.zeros(n); L=int(SR/f); b=R.uniform(-1,1,L); b=lfilter([bright],[1,-(1-bright)],b); b-=b.mean(); x[:L]=b
    p=max(1,int(L*pos)); y=x.copy(); y[p:]-=x[:-p]; x=y
    g=10**(-3/(f*decay*1.6)); c=np.convolve([damp/2,1-damp,damp/2],[1-fr,fr])*g
    a=np.zeros(N+4); a[0]=1; a[N:N+4]-=c; y=lfilter([1],a,x)
    y=y+.35*bp(y,180,420)+.2*bp(y,900,1500); t=T(dur)[:n]; y*=np.minimum(1,(dur-t)/.25)
    y+=.10*np.exp(-t*260)*R.uniform(-1,1,n); return y/np.max(np.abs(y))
def flute(f,dur,breath=.16,vib=.010,scoop=.035,top=1.0,rate=4.9):   # bamboo flute
    n=int((dur+.5)*SR); t=np.arange(n)/SR; env=np.clip(t/.16,0,1)**1.4*np.clip((dur+.45-t)/.45,0,1)**1.3; env*=1-.18*np.exp(-t*2.5)+.05*np.sin(2*np.pi*.7*t)
    v=vib*np.clip((t-.45)/.9,0,1)*np.sin(2*np.pi*rate*t+.6*np.sin(2*np.pi*.4*t)); fr=f*(1-scoop*np.exp(-t*11)+v); ph=2*np.pi*np.cumsum(fr)/SR
    y=np.sin(ph)+.30*top*np.sin(2*ph+.4)+.13*top*np.sin(3*ph)+.05*top*np.sin(4*ph)
    nz=R.normal(0,1,n); nz=bp(nz,f*.8,min(f*2.6,15000))+.4*bp(nz,2500,7000); y=y*(1+.5*v/vib*.2)+nz*breath*(1+2.2*np.exp(-t*9)); return y*env*.6
def drum(f=62,dur=1.6,slap=.35,dec=4.2,sweep=.9):
    t=T(dur); ph=2*np.pi*np.cumsum(f*(1+sweep*np.exp(-t*28)))/SR
    y=np.sin(ph)*np.exp(-t*dec)+.35*np.sin(1.59*ph)*np.exp(-t*dec*1.9)+.18*np.sin(2.3*ph)*np.exp(-t*dec*3); return y+slap*lp(R.normal(0,1,len(t)),1400)*np.exp(-t*45)
def rim(): t=T(.14); return (np.sin(2*np.pi*820*t)*np.exp(-t*70)+.7*bp(R.normal(0,1,len(t)),900,3200)*np.exp(-t*60))*.8
def bell(f,dur=4,part=((1,1,.9),(2.76,.5,1.6),(5.4,.28,2.8),(8.9,.12,4.5)),beat=.7):
    t=T(dur); y=sum(a*np.exp(-t*d)*(np.sin(2*np.pi*f*r*t)+.6*np.sin(2*np.pi*(f*r+beat)*t)) for r,a,d in part); return y*np.clip(t/.004,0,1)*np.minimum(1,(dur-t)/.3)
def pad(fs,dur,cut=900,att=3,det=.0035):
    t=T(dur); y=np.zeros((len(t),2))
    for f in fs:
        for c in (0,1):
            for d in (-det,0,det): 
                p=R.uniform(0,6.28); ph=2*np.pi*f*(1+d*(1 if c else .8))*t+p+.25*np.sin(2*np.pi*.13*t+c); y[:,c]+=np.sin(ph)+.32*np.sin(2*ph)+.14*np.sin(3*ph)+.07*np.sin(4*ph)
    e=np.minimum(np.clip(t/att,0,1),np.clip((dur-t)/att,0,1)); e=np.sin(e*np.pi/2)**2
    y=np.stack([lp(y[:,0],cut),lp(y[:,1],cut)],1)*e[:,None]; return y/len(fs)/3
def verb(dur=2.8,cut=4200,pre=.02):
    n=int(dur*SR); t=np.arange(n)/SR; ir=np.stack([R.normal(0,1,n),R.normal(0,1,n)],1)*np.exp(-t*6.0/dur*1.15)[:,None]
    ir=np.stack([lp(hp(ir[:,c],160),cut) for c in (0,1)],1); ir=np.vstack([np.zeros((int(pre*SR),2)),ir]); return ir/np.sqrt((ir**2).sum(0))
class Mix:                                              # everything wraps round, so the loop has no seam
    def __init__(s,L): s.n=int(L*SR); s.dry=np.zeros((s.n,2)); s.wet=np.zeros((s.n,2))
    def add(s,y,at,g=1,pan=0,wet=.3):
        if y.ndim==1: a=(pan+1)*np.pi/4; y=np.stack([y*np.cos(a),y*np.sin(a)],1)*1.2
        i=(int(at*SR)+np.arange(len(y)))%s.n
        np.add.at(s.dry,i,y*g*(1-wet*.5)); np.add.at(s.wet,i,y*g*wet)
    def out(s,ir=None):
        if ir is None: return s.dry
        w=np.stack([fftconvolve(s.wet[:,c],ir[:,c]) for c in (0,1)],1); r=s.dry.copy(); np.add.at(r,np.arange(len(w))%s.n,w*1.1); return r
LOOP={}
def save(name,y,lufs=-20,loop=True,kb=96,mono=False,pk=.89):
    if y.ndim==1: y=np.stack([y,y],1)
    y=y-y.mean(0)
    def loud(z): z=np.stack([hp(z[:,c],60) for c in (0,1)],1); w=int(.4*SR); e=(z**2).sum(1); e=np.convolve(e,np.ones(w)/w,'same')[::w//2]; e=e[e>e.max()*10**-3.0]; e=e[e>e.mean()*.1]; return -0.69+10*np.log10(e.mean()+1e-12)
    y=y*10**((lufs-loud(y))/20); m=np.abs(y).max()
    if m>pk: y=np.tanh(y/pk*.98)*pk if m<pk*2.2 else y*pk/m
    if loop: p=int(.12*SR); LOOP[name]=round(len(y)/SR,7); y=np.vstack([y[-p:],y,y[:p]])
    if mono: y=y.mean(1,keepdims=True)
    y=np.clip(y,-1,1); raw=(y*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-v','error','-y','-f','s16le','-ar',str(SR),'-ac',str(y.shape[1]),'-i','-','-codec:a','libmp3lame','-b:a',f'{kb}k',f'snd/{name}.mp3'],input=raw,check=True)
    print(f'{name:9s} {len(y)/SR:6.1f}s peak {np.abs(y).max():.2f} {os.path.getsize(f"snd/{name}.mp3")//1024} KB')
