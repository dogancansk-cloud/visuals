import sys,time; from lib import *
if __name__=='__main__': S=int(sys.argv[1]); Q=float(sys.argv[2]); only=sys.argv[3].split(',') if len(sys.argv)>3 else None
R=math.radians
class Yig:
    """kutu / prizma biriktirici: malzeme basina tek mesh"""
    def __init__(s): s.d={}
    def add(s,m,V,F):
        v,f=s.d.setdefault(m.name,([],[],m))[:2]; b=len(v); v.extend(V); f.extend([tuple(i+b for i in q) for q in F])
    def box(s,m,c,size,rz=0):
        x,y,z=[q/2 for q in size]; P=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
        ca,sa=math.cos(rz),math.sin(rz); V=[(c[0]+a*ca-b*sa,c[1]+a*sa+b*ca,c[2]+d) for a,b,d in P]
        s.add(m,V,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)])
    def cati(s,m,c,size,h,rz=0,ridge=.45):
        x,y=[q/2 for q in size]; r=x*ridge; P=[(-x,-y,0),(x,-y,0),(x,y,0),(-x,y,0),(-r,0,h),(r,0,h)]
        ca,sa=math.cos(rz),math.sin(rz); V=[(c[0]+a*ca-b*sa,c[1]+a*sa+b*ca,c[2]+d) for a,b,d in P]
        s.add(m,V,[(3,2,1,0),(0,1,5,4),(1,2,5),(2,3,4,5),(3,0,4)])
    def bas(s,bev=.012):
        for k,(v,f,m) in s.d.items():
            o=mesh(k,v,f,m,smooth=False); 
            if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=2; b.limit_method='ANGLE'
def isik():
    """genis sahne isigi: sol-on sicak alcak gunes, arkadan mavi gok"""
    for rot,e,c,an in (((R(62),0,R(-38)),2.3,'#ffc592',.25),((R(48),0,R(150)),1.5,'#8aa8ff',.5),((R(75),0,R(25)),.35,'#e9b9d8',.8)):
        l=bpy.data.lights.new('s','SUN'); l.energy=e; l.color=hexc(c)[:3]; l.angle=an; o=bpy.data.objects.new('s',l); bpy.context.scene.collection.objects.link(o); o.rotation_euler=rot
EVLER=['#e7b98a','#d98f6b','#c9d3c0','#f0dcb8','#b9727a','#8fb0b8','#e6a9a0','#d8c08c','#a9b6d0','#cf7f55']
def palet():
    d=[mat('ev%d'%i,c,rough=.85) for i,c in enumerate(EVLER)]
    return dict(ev=d,sn=mat('kar','#f4f7ff',rough=.7,sss=.15,bump=.15,bump_scale=5),lit=mat('lit','#d9822a',emit='#ff8f22',emit_s=.92),dim=mat('dim','#3d4d78',rough=.2,coat=.5),br=mat('kiremit','#b0563a',rough=.8),wd=mat('ah','#6d4630',rough=.8),pn=mat('cam','#23705a',rough=.95),st=mat('tas','#d9bd98',rough=.85,color2='#bd9a74',noise=1,noise_scale=5,bump=.4,bump_scale=8),dm=mat('kursun','#6f84ad',rough=.55),wh=mat('ak','#f3ead9',rough=.8),rd=mat('kir','#b8233a',rough=.7),dk=mat('demir','#22304f',rough=.5,metal=.3))
def ev(Y,P,rng,x,y,z,w,d,h,rz=0,pl=.62,kat=None):
    c=rng.choice(P['ev']); Y.box(c,(x,y,z+h/2-.15),(w,d,h+.3),rz); tip=rng.random()
    if tip<.72:
        Y.cati(P['br'],(x,y,z+h),(w*1.16,d*1.16),w*.30,rz); Y.cati(P['sn'],(x,y,z+h+.025),(w*1.09,d*1.09),w*.34,rz)
    else: Y.box(P['sn'],(x,y,z+h+.03),(w*1.08,d*1.08,.09),rz)
    if rng.random()<.5: Y.box(P['br'],(x+w*.25,y,z+h+w*.30),(w*.13,w*.13,w*.34),rz); Y.box(P['sn'],(x+w*.25,y,z+h+w*.49),(w*.16,w*.16,w*.06),rz)
    kat=kat or max(1,int(h/.30)); n=max(2,int(w/.20)); ca,sa=math.cos(rz),math.sin(rz)
    for k in range(kat):
        for i in range(n):
            px=(i-(n-1)/2)*w/n*.92; pz=z+(k+.55)*h/kat; m=P['lit'] if rng.random()<pl else P['dim']; q=-d/2-.004
            Y.box(m,(x+px*ca-q*sa,y+px*sa+q*ca,pz),(w/n*.46,.02,h/kat*.50),rz); Y.box(P['wh'],(x+px*ca-(q-.008)*sa,y+px*sa+(q-.008)*ca,pz-h/kat*.29),(w/n*.60,.035,.018),rz)
    if rng.random()<.35 and kat>1: # cumba
        q=-d/2-.05; Y.box(c,(x-q*sa,y+q*ca,z+h*.66),(w*.42,.12,h*.36),rz); Y.box(P['lit'],(x-(q-.065)*sa,y+(q-.065)*ca,z+h*.68),(w*.28,.02,h*.17),rz); Y.box(P['sn'],(x-q*sa,y+q*ca,z+h*.86),(w*.46,.16,.035),rz)
def cam(P,x,y,z,k):
    for q in range(3): lathe('c',[(.24*(1-q*.25)*k,0),(.03*k,.34*k),(0,.35*k)],P['pn'],seg=14,loc=(x,y,z+(.08+q*.20)*k)); lathe('cs',[(.155*(1-q*.25)*k,.145*k),(.03*k,.365*k),(0,.375*k)],P['sn'],seg=14,loc=(x,y,z+(.08+q*.20)*k))
def arazi(P,x0,x1,y0,y1,fn,nx=140,ny=40):
    V=[];F=[]
    for j in range(ny+1):
        for i in range(nx+1):
            x=x0+(x1-x0)*i/nx; y=y0+(y1-y0)*j/ny; V.append((x,y,fn(x,y)))
    for j in range(ny):
        for i in range(nx): a=j*(nx+1)+i; F.append((a,a+1,a+nx+2,a+nx+1))
    return mesh('arazi',V,F,P['sn'])
def galata(P,x,y,z,k):
    st=P['st']; g=lambda pr,m,**a: lathe('g',[(r*k,h*k) for r,h in pr],m,loc=(x,y,z),**a)
    g([(0,-.5),(.44,-.5),(.42,0),(.385,.10),(.375,1.55),(.43,1.60),(.43,1.68),(.385,1.70),(.385,1.98),(.46,2.02),(.46,2.10),(.36,2.10),(.36,2.30),(0,2.30)],st)
    g([(.44,2.28),(.30,2.62),(.14,2.98),(.03,3.22),(.012,3.50),(0,3.50)],P['dm']); g([(.455,2.27),(.44,2.33),(.36,2.52),(.35,2.50)],P['sn']); g([(.25,2.74),(.145,2.99),(.04,3.24),(0,3.25)],P['sn']); g([(.47,2.095),(.49,2.13),(.40,2.16),(.37,2.13)],P['sn'])
    Y=Yig()
    for hz,n,ww,hh,r in ((1.84,14,.09,.17,.388),(2.20,14,.09,.13,.362)):
        for i in range(n):
            a=i/n*6.283; Y.box(P['lit'],(x+r*k*math.sin(a),y-r*k*math.cos(a),z+hz*k),(ww*k,.03*k,hh*k),a)
    for hz,off in ((1.30,0),(.95,.35),(.60,0),(.28,.35)):
        for i in range(8): a=i/8*6.283+off; Y.box(P['lit'] if (i+int(hz*10))%3 else P['dim'],(x+.381*k*math.sin(a),y-.381*k*math.cos(a),z+hz*k),(.075*k,.03*k,.15*k),a)
    Y.bas(.004)
def cami(P,x,y,z,k,mi=((-1.45,.2),(1.45,.2),(-1.0,1.3),(1.0,1.3))):
    st=P['wh']; dm=P['dm']; sn=P['sn']; Y=Yig(); L=lambda pr,m,dx,dy,dz,s=1: lathe('m',[(r*k*s,h*k*s) for r,h in pr],m,loc=(x+dx*k,y+dy*k,z+dz*k),seg=40)
    Y.box(st,(x,y,z+.35*k),(2.1*k,1.9*k,1.1*k)); Y.box(sn,(x,y,z+.92*k),(2.16*k,1.96*k,.06*k)); Y.box(st,(x,y,z+1.1*k),(1.5*k,1.4*k,.36*k)); Y.box(sn,(x,y,z+1.29*k),(1.54*k,1.44*k,.05*k)); Y.box(st,(x,y-1.05*k,z+.20*k),(1.7*k,.4*k,.55*k)); Y.box(sn,(x,y-1.05*k,z+.5*k),(1.76*k,.46*k,.05*k))
    kub=[(.70*math.cos(a),.62*math.sin(a)) for a in np.linspace(0,math.pi/2,14)]
    L([(0,0),(.70,0),(.70,.22)],st,0,0,1.25); L(kub,dm,0,0,1.46); L([(.72*math.cos(a),.645*math.sin(a)) for a in np.linspace(.75,math.pi/2,9)],sn,0,0,1.465); L([(.02,0),(.045,.08),(.02,.14),(.01,.28),(0,.29)],P['lit'],0,0,2.08)
    for sx in (-1,1): L(kub,dm,sx*.62,-.35,.92,.52); L([(.73*math.cos(a),.66*math.sin(a)) for a in np.linspace(.8,math.pi/2,7)],sn,sx*.62,-.35,.92,.52)
    L(kub,dm,0,-.62,.92,.72); L([(.73*math.cos(a),.66*math.sin(a)) for a in np.linspace(.8,math.pi/2,7)],sn,0,-.62,.92,.72)
    for i in range(7): Y.box(P['lit'],(x+(i-3)*.27*k,y-.965*k,z+.62*k),(.12*k,.03*k,.22*k)); 
    for i in range(6): Y.box(P['lit'],(x+(i-2.5)*.27*k,y-1.265*k,z+.18*k),(.15*k,.03*k,.30*k))
    for i in range(12): a=i/12*6.283; Y.box(P['lit'],(x+.70*k*math.sin(a),y-.70*k*math.cos(a),z+1.36*k),(.09*k,.03*k,.12*k),a)
    for dx,dy in mi:
        L([(0,-.3),(.13,-.3),(.13,.95),(.085,1.05),(.08,2.05),(.135,2.12),(.135,2.20),(.075,2.21),(.07,2.75),(.105,2.80),(.105,2.86),(.065,2.87),(.06,3.10),(0,3.10)],st,dx,dy,0); L([(.085,3.08),(.05,3.36),(.012,3.62),(.006,3.76),(0,3.76)],dm,dx,dy,0); L([(.05,3.37),(.014,3.63),(0,3.64)],sn,dx-.004,dy-.02,.01)
        for hz in (2.15,2.83): L([(.137,-.012),(.143,0),(.137,.012)],P['lit'],dx,dy,hz)
    Y.bas(.006)
def tepe():
    """sol: Galata yamaci; sahne koordinati x -14..0.2"""
    W,H=14.4,6.6; cx,cz=-6.9,5.05; reset(S); isik(); camera((cx,0,cz),W,H,int(W*Q),pitch=8); P=palet(); rng=random.Random(11)
    def fn(x,y):
        a=2.35*math.exp(-((x+3.3)/2.5)**2)+1.75*math.exp(-((x+9.4)/2.9)**2)+1.1*math.exp(-((x+13.5)/2.0)**2); d=max(0,min(1,(y+1.6)/4.6)); d=d*d*(3-2*d)
        kiyi=max(0,min(1,(-.55-x)/1.6)); kiyi=kiyi*kiyi*(3-2*kiyi)
        return 2.02+.22*kiyi+a*d*kiyi*1.0-.9*(1-kiyi)
    arazi(P,-15,1.2,-1.75,5,fn); Y=Yig(); Y.box(P['st'],(-7.9,-1.78,1.95),(14.0,.14,.50)); Y.box(P['sn'],(-7.9,-1.76,2.23),(14.05,.22,.07))
    son=[]
    for r in range(8):
        y=-1.25+r*.62; x=-14.6+rng.uniform(0,.4)
        while x<-1.0:
            w=rng.uniform(.42,.72); h=rng.uniform(.42,.95); xc=x+w/2; x+=w+rng.uniform(.03,.20)
            if xc>-1.05: break
            if abs(xc+2.42)<.62 and y>.55: continue
            if abs(xc+8.9)<1.75 and y>.9: continue
            if rng.random()<.10: son.append((xc,y,rng.uniform(.8,1.2))); continue
            ev(Y,P,rng,xc,y+rng.uniform(-.08,.08),fn(xc,y),w,.5,h,rng.uniform(-.10,.10))
    Y.bas(); 
    for x,y,k in son: cam(P,x,y,fn(x,y),k)
    galata(P,-2.42,1.35,fn(-2.42,1.35)-.05,1.10); cami(P,-8.9,2.4,fn(-8.9,2.0)+.0,.98)
    for x,y,k in ((-1.62,1.0,1.15),(-1.30,.55,1.0),(-1.74,1.75,1.3),(-1.36,1.5,1.1),(-1.05,.95,.9),(-1.55,2.5,1.3),(-1.15,2.2,1.1),(-1.95,2.6,1.3),(-.95,.2,.8),(-3.15,1.1,.95),(-1.0,1.7,.95),(-3.05,2.0,1.1),(-1.7,.35,.85)): cam(P,x,y,fn(x,y)-.05,k)
    render('bg_tepe'); return W,H,cx,cz
def karsi():
    """uzak kiyi (Uskudar) + kopru; x -15..15"""
    W,H=31.0,5.0; cx,cz=0,4.75; reset(S); isik(); camera((cx,0,cz),W,H,int(W*Q*.72),pitch=8); P=palet(); rng=random.Random(5)
    def fn(x,y):
        a=.75+.55*math.exp(-((x-2.6)/2.2)**2)+.9*math.exp(-((x-12.8)/2.3)**2)+.35*math.sin(x*.9+1)+.5*math.exp(-((x+4)/3)**2); d=max(0,min(1,(y+1.2)/4.5)); return 2.72+.10+a*d*d*(3-2*d)
    arazi(P,-16.5,16.5,-1.25,4.5,fn,200,30); Y=Yig(); Y.box(P['st'],(0,-1.27,2.62),(33,.1,.30))
    ag=[]
    for r in range(7):
        y=-1.0+r*.62; x=-16+rng.uniform(0,.3)
        while x<16:
            w=rng.uniform(.26,.46); h=rng.uniform(.22,.52); xc=x+w/2; x+=w+rng.uniform(.02,.22)+(.35 if rng.random()<.12 else 0)
            if abs(xc-2.62)<.50 and 1.1<y<2.4: continue
            if rng.random()<.20: ag.append((xc,y,rng.uniform(.45,.75))); continue
            ev(Y,P,rng,xc,y,fn(xc,y),w,.34,h,rng.uniform(-.08,.08),pl=.55,kat=2 if h>.34 else 1)
    Y.bas(.006)
    for x,y,k in ag: cam(P,x,y,fn(x,y),k)
    cami(P,2.62,1.75,fn(2.62,1.6),.46,mi=((-1.45,.2),(1.45,.2)))
    # Bogaz koprusu
    st=mat('celik','#b9c6de',rough=.5,metal=.2); lit=mat('kl','#ff6fa0',emit='#ff5f96',emit_s=2.2); Y=Yig(); zt=4.35; yk=-1.9
    Y.box(st,(10.2,yk,zt),(12.4,.20,.10)); T=(6.4,13.2)
    for tx in T:
        for s in (-1,1): Y.box(st,(tx+s*.16,yk,4.55),(.10,.16,3.7))
        for zz in (3.4,4.9,5.7,6.33): Y.box(st,(tx,yk,zz),(.40,.14,.10))
    f=lambda x:(zt+.18+ (6.30-zt-.18)*((x-9.8)/3.4)**2) if T[0]<=x<=T[1] else (6.30-(6.30-zt)*min(1,(T[0]-x)/2.6) if x<T[0] else 6.30-(6.30-zt)*min(1,(x-T[1])/2.6))
    xs=np.linspace(3.9,15.8,120); Y.bas(.004); tube([(float(x),yk,f(float(x))) for x in xs],.030,st)
    for x in np.arange(4.1,15.7,.24):
        z=f(float(x)); 
        if z-zt>.08: tube([(float(x),yk,zt),(float(x),yk,z)],.008,st)
        sphere((float(x),yk-.03,z),.034,lit,seg=8)
    render('bg_karsi'); return W,H,cx,cz
def kizkulesi():
    W,H=3.4,4.2; cx,cz=0,1.62; reset(S); isik(); camera((cx,0,cz),W,H,int(H*Q*1.35),pitch=8); P=palet(); Y=Yig(); st=P['wh']
    lathe('ada',[(0,.10),(1.28,.10),(1.40,.0),(1.42,-.22),(1.36,-.34),(0,-.34)],P['st'],scale=(1,.62,1)); lathe('adak',[(0,.17),(1.18,.165),(1.36,.10),(1.33,.06),(0,.06)],P['sn'],scale=(1,.62,1))
    Y.box(st,(.0,0,.50),(1.56,.72,.72)); Y.cati(P['br'],(0,0,.86),(1.72,.88),.28,0,.7); Y.cati(P['sn'],(0,0,.885),(1.62,.80),.31,0,.7); Y.box(st,(.86,.0,.36),(.36,.56,.46)); Y.box(P['sn'],(.87,0,.61),(.42,.62,.06))
    for i in range(6): Y.box(P['lit'],((i-2.5)*.235,-.366,.42),(.12,.03,.26)); Y.box(P['br'],((i-2.5)*.235,-.366,.585),(.16,.04,.04))
    Y.box(P['wd'],(.86,-.29,.28),(.14,.03,.26)); Y.box(st,(-.18,0,1.45),(.50,.50,1.10)); Y.box(st,(-.18,0,2.02),(.64,.64,.10)); Y.box(P['sn'],(-.18,0,2.085),(.68,.68,.04)); Y.box(st,(-.18,0,2.25),(.44,.44,.36))
    for zz in (1.18,1.62): Y.box(P['lit'],(-.18,-.256,zz),(.12,.03,.22)); Y.box(P['lit'],(.076,0,zz),(.03,.12,.22))
    for s in (-1,0,1): Y.box(P['lit'],(-.18+s*.13,-.226,2.26),(.08,.03,.18))
    for i in range(9): Y.box(P['dk'],(-.18+(i-4)*.076,-.32,2.15),(.014,.014,.12)); 
    Y.box(P['dk'],(-.18,-.32,2.215),(.64,.016,.016)); Y.bas(.012)
    l=lambda pr,m: lathe('k',pr,m,loc=(-.18,0,0)); l([(.34,2.42),(.31,2.48),(.27,2.62),(.16,2.74),(.06,2.80),(.045,2.95),(.03,3.02),(.012,3.34),(0,3.35)],P['dm']); l([(.35,2.415),(.34,2.47),(.30,2.55),(.28,2.53)],P['sn']); l([(.24,2.66),(.165,2.755),(.06,2.82),(0,2.83)],P['sn'])
    f=mat('bay','#d8213c',rough=.7); o=box((-.04,0,3.26),(.27,.015,.16),f,bevel=.004); 
    render('bg_kizkulesi'); return W,H,cx,cz
def yer():
    """on zemin: karli rihtim + tas korkuluk; x -15..15"""
    W,H=31.0,5.8; cx,cz=0,-.75; reset(S); isik(); camera((cx,0,cz),W,H,int(W*Q*.80),pitch=9); P=palet(); rng=random.Random(3); st=mat('mermer','#e6dccb',rough=.75,bump=.25,bump_scale=8)
    ph=[rng.uniform(0,6) for _ in range(6)]
    def fn(x,y): return .10*math.exp(-(x/3.2)**2-((y)/2.2)**2)+.045*math.sin(x*1.1+ph[0]+y)*math.cos(y*1.3+ph[1])+.03*math.sin(x*2.3+ph[2]-y*1.7)-.02
    arazi(P,-16.5,16.5,-26,2.9,fn,260,200)
    for i in range(170):
        x,y=rng.uniform(-15,15),rng.uniform(-6,2); 
        if abs(x)<2.2 and y>-2: continue
        r=rng.uniform(.05,.22); sphere((x,y,fn(x,y)-r*.12),r,P['sn'],scale=(1.4,1,.45),seg=18)
    # patiler
    pt=mat('iz','#b9c6e8',rough=.9)
    for i in range(16):
        t=i/15; x=-14+13.0*t; y=-3.6+1.1*math.sin(t*5); s=(-1)**i*.09; sphere((x,y+s,fn(x,y+s)+.006),.075,pt,scale=(1.1,.9,.10),seg=14)
        for q in (-1,0,1): sphere((x+.10,y+s+q*.05,fn(x+.1,y+s)+.006),.028,pt,scale=(1,1,.12),seg=8)
    Y=Yig(); yk=2.55; Y.box(st,(0,yk,.10),(33,.42,.24)); Y.box(st,(0,yk,.84),(33,.34,.12)); Y.box(P['sn'],(0,yk,.925),(33,.37,.07))
    b=[(.045,0),(.085,.02),(.085,.05),(.05,.09),(.095,.22),(.085,.32),(.045,.46),(.08,.50),(.08,.54),(.05,.56)]
    bv=lathe('bab',b,st,seg=18); bm=bv.data; bpy.data.objects.remove(bv)
    x=-16
    while x<16:
        if abs((x+16)%2.6)<.26:
            Y.box(st,(x+.02,yk,.52),(.40,.44,1.02)); Y.box(st,(x+.02,yk,1.05),(.50,.54,.09)); sphere((x+.02,yk,1.09),.27,P['sn'],scale=(1,1,.52),seg=28); x+=.40; continue
        o=bpy.data.objects.new('b',bm); bpy.context.scene.collection.objects.link(o); o.location=(x,yk,.22); x+=.245
    Y.bas(.015); 
    for i in range(110): x=-16+i*.295+rng.uniform(-.1,.1); sphere((x,yk+.01,.95),rng.uniform(.12,.22),P['sn'],scale=(1.5,.95,.40),seg=18)
    render('bg_yer'); return W,H,cx,cz
def fener():
    W,H=1.3,3.9; cx,cz=0,1.80; reset(S); isik(); camera((cx,0,cz),W,H,int(H*Q*1.35),pitch=8); P=palet(); dk=mat('d','#1f2c4a',rough=.4,metal=.4,coat=.3); g=mat('g','#ffdf9a',emit='#ffbe5c',emit_s=1.25)
    lathe('f',[(0,0),(.20,0),(.20,.07),(.13,.12),(.15,.28),(.09,.36),(.055,.50),(.05,1.5),(.075,1.54),(.05,1.60),(.042,2.52),(.09,2.58),(.05,2.64),(0,2.64)],dk)
    for s in (-1,1): tube([(0,0,2.30),(s*.14,0,2.20),(s*.22,0,2.36),(s*.12,0,2.46)],.018,dk)
    lathe('c',[(0,2.64),(.12,2.65),(.22,2.98),(.21,3.02),(0,3.02)],g,seg=6); lathe('u',[(.27,3.0),(.24,3.06),(.12,3.18),(.05,3.24),(.05,3.30),(0,3.34)],dk,seg=6); lathe('uk',[(.265,3.03),(.21,3.13),(.10,3.23),(0,3.27)],P['sn'],seg=20)
    for i in range(6): a=i/6*6.283; tube([(.125*math.cos(a),.125*math.sin(a),2.64),(.232*math.cos(a),.232*math.sin(a),3.0)],.013,dk)
    render('bg_fener'); return W,H,cx,cz
def vapur2():
    W,H=3.2,1.9; cx,cz=0,.62; reset(S); isik(); camera((cx,0,cz),W,H,int(W*Q*1.1),pitch=8); P=palet(); w=mat('b','#fbfaf5',rough=.4); dk=mat('kh','#1b2540',rough=.4); yl=mat('sr','#f3b62e',rough=.4); wd=mat('ah','#9a5a30',rough=.6)
    def hull(z0,z1,k0,k1,m):
        V=[];F=[];N=64
        for z,k in ((z0,k0),(z1,k1)):
            for i in range(N): a=i/N*6.283; x=math.copysign(abs(math.cos(a))**.55,math.cos(a))*1.46*k; y=math.copysign(abs(math.sin(a))**.9,math.sin(a))*.36*k; V.append((x,y,z+.10*(abs(x)/1.46)**4*(z1>.1)))
        for i in range(N): F.append((i,(i+1)%N,N+(i+1)%N,N+i))
        F.append(tuple(range(N))[::-1]); F.append(tuple(range(N,2*N))); mesh('h',V,F,m)
    hull(-.12,.08,.90,.96,P['rd']); hull(.08,.24,.96,.99,dk); hull(.24,.32,.99,1.0,w); Y=Yig()
    Y.box(w,(0,0,.46),(2.30,.56,.30)); Y.box(wd,(0,0,.63),(2.44,.66,.045)); Y.box(w,(0,0,.77),(1.76,.46,.26)); Y.box(wd,(0,0,.92),(1.92,.56,.045)); Y.box(w,(-.62,0,1.03),(.34,.34,.20)); Y.box(w,(.72,0,1.03),(.34,.34,.20)); Y.box(P['sn'],(0,0,.955),(1.88,.52,.035))
    for x in (-.62,.72): Y.box(P['sn'],(x,0,1.15),(.40,.40,.06)); Y.box(P['lit'],(x,-.175,1.04),(.24,.02,.10))
    for i in range(15): Y.box(P['lit'],((i-7)*.150,-.283,.48),(.095,.02,.15))
    for i in range(11): Y.box(P['lit'],((i-5)*.152,-.233,.78),(.095,.02,.13))
    Y.bas(.010); lathe('bc',[(0,.90),(.15,.90),(.15,1.36),(0,1.36)],yl,scale=(1.25,.9,1),loc=(.05,0,0)); lathe('bk',[(.154,1.24),(.157,1.24),(.157,1.38),(0,1.385)],dk,scale=(1.25,.9,1),loc=(.05,0,0)); tube([(1.0,0,.9),(1.0,0,1.45)],.012,dk); tube([(-1.0,0,.9),(-1.0,0,1.45)],.012,dk); box((-1.11,0,1.38),(.20,.01,.12),mat('bay','#d8213c',rough=.7),bevel=.003)
    render('bg_vapur'); return W,H,cx,cz
def marti2():
    for fr,(a1,a2) in enumerate(((38,14),(14,-6),(-14,-30),(10,26))):
        reset(max(16,S//2)); isik(); camera((0,0,0),2.4,1.6,int(200*max(1,Q/100)),pitch=4); w=mat('m','#ffffff',rough=.8); g=mat('g','#aab8d4',rough=.8); d=mat('d','#232b42',rough=.8)
        sphere((0,0,-.02),.20,w,scale=(1.9,.8,.80),rot=(0,R(-6),0)); sphere((.38,-.02,.08),.13,w); lathe('gg',[(.045,0),(.02,.14),(0,.16)],mat('gg','#f5a623',rough=.4),loc=(.48,-.02,.07),rot=(0,R(98),0)); sphere((.42,-.13,.11),.02,d,seg=10); lathe('ky',[(.10,0),(.14,.22),(0,.24)],w,loc=(-.30,0,-.01),rot=(0,R(-94),0),scale=(.35,1,1))
        for s in (-1,1):
            V=[];F=[];n=16;m=6; p=Vector((0,0,0)); 
            for i in range(n+1):
                t=i/n; an=R(a1 if t<.45 else a2); 
                if i: p=p+Vector((-.004-.018*(t>.45),s*math.cos(an)*.070,math.sin(an)*.070))
                c=.17*(1-t**2.2)+.012
                for j in range(m): q=j/(m-1)*2-1; V.append((p.x+q*c,p.y*1.0+s*.08,p.z+.06+.02*(1-q*q)))
            for i in range(n):
                for j in range(m-1): F.append((i*m+j,i*m+j+1,(i+1)*m+j+1,(i+1)*m+j))
            o=mesh('kn',V,F,g); o.data.materials.append(d); 
            for q,pp in enumerate(o.data.polygons): pp.material_index=1 if q//(m-1)>n*.80 else 0
            sd=o.modifiers.new('s','SOLIDIFY'); sd.thickness=.03; o.rotation_euler=(0,0,R(s*-22)); o.scale=(1,1,1)
        # yandan-onden gorunum icin tum kusu dondur
        e=bpy.data.objects.new('e',None); bpy.context.scene.collection.objects.link(e)
        for o in list(bpy.context.scene.objects):
            if o.type in('MESH','CURVE') and o.parent is None: o.parent=e
        e.rotation_euler=(0,0,R(-52)); render('bg_marti%d'%fr)
    return 2.4,1.6,0,0
def hediyeler():
    W,H=2.5,1.6
    import types; src=open('orn.py').read().split("ALL=dict")[0].replace("S=int(sys.argv[1]); PX=int(sys.argv[2]); only=sys.argv[3].split(',') if len(sys.argv)>3 else None",""); ns={}; exec(src,ns)
    def kutu(loc,sz,c,r,rz,dots):
        a=mat('k',c,rough=.5,coat=.2); rb=mat('r',r,rough=.4,metal=.2,coat=.5); w=mat('w',dots,rough=.6); x,y,z=sz
        def f():
            box((0,0,z/2),(x,y,z),a,bevel=.04); box((0,0,z*.92),(x*1.07,y*1.07,z*.22),a,bevel=.04)
            for q in (0,1): box((0,0,z*.52),((x*.16,y*1.09,z*1.02) if q else (x*1.09,y*.16,z*1.02)),rb,bevel=.015)
            for i in range(6): an=i/6*6.283; tor=torus((x*.15*math.cos(an),y*.15*math.sin(an),z*1.03+.08),.12*x/.7,.032*x/.7,rb,rot=(R(90),0,an),scale=(1.1,.62,1))
            sphere((0,0,z*1.03+.09),.07*x/.7,rb)
            for i in range(-3,4):
                for j in range(1,6):
                    px=i*x*.15+(x*.075 if j%2 else 0); pz=j*z*.145
                    if x*.12<abs(px)<x*.46: sphere((px,-y/2-.004,pz),.024,w,scale=(1,.3,1),seg=10); sphere((-x/2-.004,px*y/x,pz),.024,w,scale=(.3,1,1),seg=10)
        ns['grp'](f,rot=(0,0,R(rz)),loc=loc)
    for nm,arg in (('hediye1',((0,0,0),(1.0,.8,.72),'#c8213c','#f7ddb0',22,'#ffd9d9')),('hediye2',((0,0,0),(.72,.72,.95),'#1f6f8c','#f5b83c',-24,'#d5f2ff')),('hediye3',((0,0,0),(.80,.70,.48),'#f0c26a','#c8213c',14,'#fff5dc'))):
        reset(S); isik(); camera((0,0,.62),1.7,1.7,int(1.7*Q*1.35),pitch=9); P=palet(); kutu(*arg); render('bg_'+nm)
    return 1.7,1.7,0,.62
def uyuyan():
    src=open('orn.py').read().split("ALL=dict")[0].replace("S=int(sys.argv[1]); PX=int(sys.argv[2]); only=sys.argv[3].split(',') if len(sys.argv)>3 else None",""); ns={}; exec(src,ns); furry=ns['furry']
    for nm,ac in (('kedi_uyur',0),('kedi_uyanik',1)):
        reset(S); isik(); camera((0,0,.42),1.9,1.5,int(1.9*Q*1.35),pitch=12); P=palet(); body=mat('k','#e8913f',rough=.9); K=1.0
        ms=mat('min','#1f6f5c',rough=.95,sheen=.5,bump=.5,bump_scale=30); lathe('minder',[(0,0),(.70,0),(.82,.07),(.80,.17),(.62,.20),(0,.17)],ms,scale=(1.05,.72,1),sub=1); 
        b=sphere((-.08,.08,.36),.46,body,scale=(1.25,.95,.72)); furry(b,'#d9792a','#f2a658',26000,.07,tip='#ffc685')
        t=tube([(-.50,.10,.28),(-.62,-.22,.26),(-.28,-.44,.25),(.16,-.46,.25)],[.12,.12,.11,.075],body); t.data.resolution_u=8
        dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(t.evaluated_get(dg)); o=bpy.data.objects.new('kuy',me); bpy.context.scene.collection.objects.link(o); bpy.data.objects.remove(t); furry(o,'#c9651c','#f2a658',14000,.055,tip='#ffc685',seed=14)
        hz=.40+.10*ac; h=sphere((.40,-.20,hz),.31,body,scale=(1.08,.95,.88)); 
        furry(h,'#d9792a','#f2a658',20000,.05,tip='#ffc685',seed=4,mask=lambda P:~((P[:,1]<-.36)&(np.abs(P[:,2]-(hz+.02))<(.075 if ac else .02))&(np.abs(np.abs(P[:,0]-.40)-.125)<.06)))
        for s in (-1,1):
            e=lathe('kul',[(.115,0),(.08,.10),(.014,.20),(0,.205)],body,loc=(.40+s*.20,-.18,hz+.19),rot=(0,R(s*22),0),scale=(1,.55,1)); furry(e,'#d9792a','#f2a658',4000,.03,tip='#ffc685',seed=8); lathe('k2',[(.065,0),(.042,.07),(0,.14)],mat('p','#f7b1a6',rough=.9),loc=(.40+s*.197,-.228,hz+.205),rot=(0,R(s*22),0),scale=(1,.35,1))
        mz=sphere((.40,-.445,hz-.065),.115,mat('mz','#fff4e2',rough=.9),scale=(1.15,.6,.75)); furry(mz,'#fff0da','#ffffff',4500,.025,seed=11); k=mat('goz','#1a1420',rough=.15,coat=1); sphere((.40,-.525,hz-.025),.030,mat('br','#d6566a',rough=.3,coat=.6),scale=(1.25,.7,.8)); w=mat('w','#ffffff',emit='#ffffff',emit_s=.6)
        for s in (-1,1):
            if ac: sphere((.40+s*.125,-.468,hz+.03),.045,k,scale=(1,.6,1.15)); sphere((.40+s*.125-.012,-.496,hz+.047),.013,w,seg=10)
            else: tube([(.40+s*.125-.05,-.470,hz+.025),(.40+s*.125,-.492,hz-.005),(.40+s*.125+.05,-.470,hz+.025)],.010,k)
            for q in (-1,0,1): tube([(.40+s*.10,-.505,hz-.06+.012*q),(.40+s*.24,-.52,hz-.05+.03*q),(.40+s*.35,-.49,hz-.055+.055*q)],[.006,.005,.002],mat('by','#ffffff',rough=.5))
        p=sphere((.24,-.47,.24),.10,mat('pw','#fff4e2',rough=.9),scale=(1.4,1,.7)); furry(p,'#fff0da','#ffffff',4000,.035,seed=9); render('bg_'+nm)
    return 1.9,1.5,0,.42
if __name__=='__main__':
    import json
    for nm,fn in dict(tepe=tepe,karsi=karsi,kizkulesi=kizkulesi,yer=yer,fener=fener,vapur=vapur2,marti=marti2,hediye=hediyeler,kedi=uyuyan).items():
        if only and nm not in only: continue
        t=time.time(); r=fn(); print(nm,r,round(time.time()-t,1),flush=True)
        f=os.path.join(OUT,'bg_meta.json'); d=json.load(open(f)) if os.path.exists(f) else {}; d[nm]=r; json.dump(d,open(f,'w'))
