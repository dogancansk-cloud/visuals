# Dörtnal kayıtlarından döngüler ve tek nal vuruşları keser. python3 tools/nal_kes.py
import subprocess, numpy as np, wave, os
U='/mnt/user-data/uploads/hipodrom-menajer/ses-kaynak/'; C='/home/claude/menajer/ses/'; SR=44100
def oku(i):
    r=subprocess.run(['ffmpeg','-v','error','-i',U+f'{i}.ogg','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True); return np.frombuffer(r.stdout,np.float32).astype(float)
def yaz(ad,x,kb=96):
    w=wave.open('/tmp/y.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-0.97,0.97)*32767).astype(np.int16).tobytes()); w.close(); subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/y.wav','-b:a',f'{kb}k',C+ad+'.mp3']); return os.path.getsize(C+ad+'.mp3')
def rms(x): return 20*np.log10(np.sqrt(np.mean(x**2))+1e-9)
def zarf(x,ms=8):
    n=int(SR*ms/1000); y=np.sqrt(np.convolve(x**2,np.ones(n)/n,'same')); return y
def yuksek(x,f):
    a=np.exp(-2*np.pi*f/SR); y=np.zeros_like(x); p=0; q=0
    X=np.fft.rfft(x); fr=np.fft.rfftfreq(len(x),1/SR); X*=1/np.sqrt(1+(f/np.maximum(fr,1))**4); return np.fft.irfft(X,len(x))
# en düzenli ve en yüksek 6-7 saniyelik bölüm; sonu başına bindirilir
def dongu(ad,i,L,hedef=-19,hp=70):
    x=yuksek(oku(i),hp); X=0.35; n=int(L*SR); en=None
    for s in np.arange(0.3,len(x)/SR-L-X-0.3,0.25):
        a=x[int(s*SR):int((s+L+X)*SR)]; sg=[rms(a[int(k*SR):int((k+0.8)*SR)]) for k in np.arange(0,L,0.8)]; p=np.mean(sg)-2.2*np.std(sg)
        if en is None or p>en[0]: en=(p,s,np.std(sg))
    s=en[1]; a=x[int(s*SR):int((s+L+X)*SR)].copy(); m=int(X*SR); t=np.linspace(0,1,m); o=a[:n].copy(); o[:m]=o[:m]*np.sqrt(t)+a[n:n+m]*np.sqrt(1-t); g=10**((hedef-rms(o))/20); o*=g; o=np.tanh(o*1.05)/1.05; o=np.concatenate([o[-int(0.15*SR):],o,o[:int(0.2*SR)]]); print(ad,'kaynak',i,'bas %.1f'%s,'dalga %.1f dB'%en[2],'kb',yaz(ad,o)//1024)
dongu('nal2',619070,7.0); dongu('nal3',497693,5.6); dongu('nal4',547967,6.4); dongu('nal5',653091,6.0)
dongu('teker2',437084,6.2,-20,130); dongu('teker3',437112,6.0,-20,110); dongu('kosum',481830,6.0,-22,300)
# tek vuruşlar: önü sessiz, kendisi kısa ve net
def vurus(i,k,ad0,hp=60):
    x=yuksek(oku(i),hp); e=zarf(x,4); H=44; z=e[:len(e)//H*H].reshape(-1,H).max(1); d=[]
    for p in range(120,len(z)-220):
        if z[p]>0.22*z.max() and z[p]==z[p-25:p+26].max(): on=z[p-90:p-15].mean(); so=z[p+90:p+150].mean(); d.append((z[p]/(on+so*0.6+1e-6),p*H))
    d.sort(reverse=True); al=[]
    for q,p in d:
        if all(abs(p-w)>0.12*SR for w in al): al.append(p)
        if len(al)>=k: break
    for n,p in enumerate(al):
        a=x[p-int(0.012*SR):p+int(0.15*SR)].copy(); m=len(a); f=np.ones(m); f[:200]=np.linspace(0,1,200); f[int(m*0.45):]=np.linspace(1,0,m-int(m*0.45))**1.6; a*=f; a*=0.8/np.abs(a).max(); print(ad0+str(n+1),'yer %.2f'%(p/SR),'oran %.1f'%d[n][0],'kb %.1f'%(yaz(ad0+str(n+1),a,80)/1024))
vurus(619070,6,'tak'); vurus(479742,4,'tok')
