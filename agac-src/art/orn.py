import sys, time; from lib import *
S=int(sys.argv[1]); PX=int(sys.argv[2]); only=sys.argv[3].split(',') if len(sys.argv)>3 else None
R=math.radians
def gold(): return mat('gold','#f2b53a',rough=0.28,metal=0.85,coat=0.3)
def hook(z):
    g=gold(); lathe('cap',[(0,-0.02),(0.13,-0.02),(0.14,0.08),(0.10,0.13),(0,0.14)],g,loc=(0,0,z)); torus((0,0,z+0.21),0.085,0.022,g,rot=(R(90),0,0),seg=40,seg2=12)
def loop(z,c='#c8213c',y=0):
    m=mat('ip',c,rough=0.8,sheen=.4); torus((0,y,z+0.12),0.10,0.026,m,rot=(R(90),0,0),seg=40,seg2=12,scale=(0.8,1.25,1))
def eyes(x,y,z,r=0.055,sx=1):
    k=mat('goz','#1a1420',rough=0.12,coat=1); w=mat('w','#ffffff',rough=0.3,emit='#ffffff',emit_s=.6)
    for s in (-1,1): sphere((s*x,y,z),r,k,scale=(1,0.6,1.15)); sphere((s*x-0.018,y-r*0.6,z+0.022),r*0.28,w,seg=16)
def cheeks(x,y,z,r=0.075,c='#f08a8a'):
    m=mat('yanak',c,rough=0.9)
    for s in (-1,1): sphere((s*x,y,z),r,m,scale=(1,0.3,0.7),rot=(0,0,s*0.35))
def furry(verts_obj,c1,c2,count,length=0.06,tip=None,seed=3,radius=0.007,mask=None):
    me=verts_obj.data; mw=np.array(verts_obj.matrix_basis)
    V=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',V); V=V.reshape(-1,3)
    bpy.context.view_layer.update(); mw=np.array(verts_obj.matrix_world); V=(mw[:3,:3]@V.T).T+mw[:3,3]
    F=[tuple(p.vertices) for p in me.polygons]
    return fur_on(V,F,hair_mat('t',c1,c2,tip=tip),count,length,radius,droop=0.25,jitter=0.45,seed=seed,mask=mask)
def scarf(z,r,c1,c2,tail=True,h=0.10):
    a=mat('atki',c1,rough=0.95,sheen=.5,bump=.6,bump_scale=40); b=mat('atki2',c2,rough=0.95,sheen=.5)
    torus((0,0,z),r,h,a,scale=(1,1,1.05))
    if tail:
        o=box((0.20,-r-0.07,z-0.22),(0.20,0.08,0.42),a,bevel=0.035,rot=(R(-8),R(-10),0))
        for i in range(2): box((0.215+0.012*i,-r-0.095,z-0.28-0.09*i),(0.205,0.075,0.035),b,bevel=0.012,rot=(R(-8),R(-10),0))
def santa(z,r,tilt=0.15,x=0):
    red=mat('sap','#c8213c',rough=0.9,sheen=.6,bump=.4,bump_scale=50)
    V=[(x,0,z),(x+0.02,0,z+0.22),(x+0.10,0,z+0.42),(x+0.26,0,z+0.50),(x+0.40,-0.02,z+0.40)]
    tube(V,[r*0.92,r*0.80,r*0.52,r*0.30,r*0.16],red)
    b=torus((x,0,z+0.0),r*0.92,0.085,mat('k','#ffffff',rough=.9),scale=(1,1,.95)); furry(b,'#eef2ff','#ffffff',9000,0.05,seed=5)
    p=sphere((x+0.43,-0.02,z+0.34),0.095,mat('k','#ffffff',rough=.9)); furry(p,'#eef2ff','#ffffff',4000,0.05,seed=6)

def kardanadam():
    w=mat('w','#ffffff',rough=.8,sss=.3,bump=.35,bump_scale=9)
    a=sphere((0,0,-.45),.56,w,scale=(1,.95,.94)); b=sphere((0,-.02,.27),.42,w)
    furry(a,'#eaf1ff','#ffffff',22000,.035,seed=2); furry(b,'#eaf1ff','#ffffff',15000,.03,seed=4,mask=lambda P:~((P[:,1]<-.32)&(np.abs(np.abs(P[:,0])-.15)<.07)&(np.abs(P[:,2]-.34)<.09)))
    eyes(.15,-.40,.34,.058); cheeks(.26,-.36,.19,.065); lathe('h',[(.065,0),(.05,.12),(.02,.30),(0,.33)],mat('hv','#f07a12',rough=.6),loc=(0,-.40,.24),rot=(R(93),0,0))
    k=mat('dg','#1a1420',rough=.4); 
    for z in (-.38,-.60): sphere((0,-.545+.03*(z<-.5),z),.05,k,scale=(1,.6,1))
    scarf(-.03,.34,'#c8213c','#ffffff')
    fs=mat('fes','#c8213c',rough=.9,sheen=.6); torus((0,0,.60),.27,.075,mat('br','#1f8058',rough=.95,sheen=.5,bump=.6,bump_scale=40)); sphere((0,0,.60),.29,mat('br2','#1f8058',rough=.95,sheen=.5,bump=.6,bump_scale=40),scale=(1,1,.95)); p=sphere((0,0,.92),.10,w); furry(p,'#eef2ff','#ffffff',4000,.05,seed=7)
    loop(.96,'#f2b53a')
def top():
    r=mat('kt','#c8213c',rough=.10,coat=1,metal=.35); g=gold(); w=mat('by','#ffffff',rough=.3,coat=.6)
    sphere((0,0,0),.80,r,seg=80)
    for z in (-.20,.20): torus((0,0,z),math.sqrt(.80**2-z*z)+.003,.022,g)
    rr=lambda z:math.sqrt(.80**2-z*z)+.006; P=[]; n=22
    for i in range(n*2): a=i/(n*2)*6.283; z=.11 if i%2 else -.11; P.append((rr(z)*math.cos(a),rr(z)*math.sin(a),z))
    for i in range(n*2): tube([P[i],P[(i+1)%(n*2)]],.022,w); sphere(P[i],.022,w,seg=10)
    for i in range(n): 
        a=(i*2+1)/(n*2)*6.283; sphere((rr(-.10)*math.cos(a),rr(-.10)*math.sin(a),-.10),.030,g,seg=14); a=(i*2)/(n*2)*6.283; sphere((rr(.10)*math.cos(a),rr(.10)*math.sin(a),.10),.030,g,seg=14)
    for z in (.42,-.42):
        for i in range(16): a=i/16*6.283; sphere((rr(z)*math.cos(a),rr(z)*math.sin(a),z),.034,w,seg=14)
    hook(.78)

def grp(fn,rot=(0,0,0),loc=(0,0,0),k=1):
    """fn icinde olusturulan nesneleri bir arada dondur"""
    sc=bpy.context.scene.collection; old=set(sc.objects); fn(); e=bpy.data.objects.new('g',None); sc.objects.link(e)
    for o in set(sc.objects)-old-{e}:
        if o.parent is None: o.parent=e
    e.rotation_euler=rot; e.location=loc; e.scale=(k,k,k); return e
def yazi(t,loc,size,m,rot=(R(90),0,0),ex=.02):
    c=bpy.data.curves.new('tx','FONT'); c.body=t; c.size=size; c.extrude=ex; c.align_x='CENTER'; c.align_y='CENTER'; c.offset=size*.02; c.materials.append(m)
    o=bpy.data.objects.new('tx',c); bpy.context.scene.collection.objects.link(o); o.location=loc; o.rotation_euler=rot; return o
def kurdele(loc,k,m):
    x,y,z=loc
    for s in (-1,1): torus((x+s*.17*k,y,z),.13*k,.045*k,m,rot=(R(90),R(s*25),0),scale=(1.15,.72,1))
    sphere((x,y-.03*k,z),.075*k,m)
    for s in (-1,1): tube([(x,y-.02*k,z-.02*k),(x+s*.10*k,y-.06*k,z-.14*k),(x+s*.17*k,y-.05*k,z-.30*k)],[.05*k,.05*k,.045*k],m)
def askilar(x,z0,ztop,ybow=.0):
    ip=mat('ip','#f2b53a',rough=.5,metal=.6)
    for s in (-1,1): tube([(s*x,0,z0),(s*x*.80,0,z0+(ztop-z0)*.45),(0,0,ztop)],.018,ip)
def can():
    g=mat('can','#f5b433',rough=.24,metal=.7,coat=.5,emit='#ff9a1e',emit_s=.06); red=mat('kur','#c8213c',rough=.6,sheen=.5); d=mat('d','#8a5a12',rough=.4,metal=.7)
    lathe('c',[(0,.62),(.16,.61),(.29,.54),(.36,.40),(.41,.12),(.49,-.16),(.64,-.38),(.70,-.47),(.695,-.53),(.62,-.54),(.55,-.44),(0,-.20)],g,sub=2)
    torus((0,0,-.36),.635,.022,d); torus((0,0,.05),.432,.018,d); sphere((0,-.05,-.60),.15,g); 
    kurdele((0,-.36,.52),1.25,red); 
    ye=mat('yp','#1f8058',rough=.5,coat=.3)
    for s in (-1,1): sphere((s*.34,-.30,.60),.15,ye,scale=(1.5,.3,.7),rot=(0,R(s*-24),0))
    torus((0,0,.72),.085,.024,g,rot=(R(90),0,0)); loop(.76)
def hediye():
    a=mat('kutu','#157f8c',rough=.5,coat=.2); r=mat('kr','#f5b83c',rough=.35,metal=.35,coat=.5); w=mat('bn','#e9fbff',rough=.6)
    def f():
        box((0,0,-.28),(1.18,1.18,.86),a,bevel=.05); box((0,0,.20),(1.28,1.28,.24),a,bevel=.05)
        for q in (0,1): box((0,0,-.05),((.20,1.31,1.0) if q else (1.31,.20,1.0)),r,bevel=.02); 
        for q in (0,1): box((0,0,.33),((.20,1.30,.03) if q else (1.30,.20,.03)),r,bevel=.01)
        rng=random.Random(2)
        for sx in range(-2,3):
            for sz in range(3):
                x=sx*.23+(.115 if sz%2 else 0); z=-.58+sz*.22
                if abs(x)<.16 or abs(x)>.52: continue
                sphere((x,-.592,z),.035,w,scale=(1,.3,1),seg=14); sphere((-.592,x,z),.035,w,scale=(.3,1,1),seg=14)
        for i in range(8):
            an=i/8*6.283; tor=torus((.19*math.cos(an),.19*math.sin(an),.50),.17,.045,r,rot=(R(90),0,0),scale=(1.1,.62,1)); tor.rotation_euler=(R(90),R(0),an)
        sphere((0,0,.52),.11,r)
    grp(f,rot=(0,0,R(28)),loc=(0,0,-.10),k=.94); loop(.60)
def eldiven():
    m=mat('el','#c8213c',rough=.95,sheen=.6); n=m.node_tree.nodes; L=m.node_tree.links; b=n['Principled BSDF']
    wv=n.new('ShaderNodeTexWave'); wv.inputs['Scale'].default_value=9; wv.inputs['Distortion'].default_value=0; wv.bands_direction='X'
    w2=n.new('ShaderNodeTexWave'); w2.inputs['Scale'].default_value=12; w2.bands_direction='Z'; mx=n.new('ShaderNodeMath'); mx.operation='MULTIPLY'; tc=n.new('ShaderNodeTexCoord')
    for q in (wv,w2): L.new(tc.outputs['Object'],q.inputs['Vector'])
    L.new(wv.outputs['Fac'] if 'Fac' in wv.outputs else wv.outputs[1],mx.inputs[0]); L.new(w2.outputs['Fac'] if 'Fac' in w2.outputs else w2.outputs[1],mx.inputs[1]); bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.9; bp.inputs['Distance'].default_value=.04; L.new(mx.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    def f():
        sphere((0,0,.06),.60,m,scale=(.92,.42,1.18),seg=64); sphere((.50,-.02,-.06),.24,m,scale=(.80,.85,1.55),rot=(0,R(38),0),seg=48)
        cf=mat('mn','#ffffff',rough=.9); c=torus((0,0,-.60),.40,.15,cf,scale=(1.05,.62,1.1)); furry(c,'#eef2ff','#ffffff',24000,.06,seed=5)
        w=mat('ds','#ffffff',rough=.9)
        for i in range(6):
            a=i/6*3.1416
            for s in (-1,1):
                for r in (.06,.12,.18,.24): sphere((s*r*math.cos(a),-.252*math.sqrt(max(.05,1-(r/.62)**2))-.005,.16+s*r*math.sin(a)),.030,w,scale=(1,.5,1),seg=12)
                sphere((s*.18*math.cos(a+.22),-.250,.16+s*.18*math.sin(a+.22)),.024,w,scale=(1,.5,1),seg=10); sphere((s*.18*math.cos(a-.22),-.250,.16+s*.18*math.sin(a-.22)),.024,w,scale=(1,.5,1),seg=10)
    grp(f,rot=(0,R(-8),0),loc=(-.06,0,.02)); loop(.76,'#ffffff')
def kozalak():
    a=mat('kz','#7a4522',rough=.6,color2='#a86a38',noise=1,noise_scale=5); sn=mat('kar','#ffffff',rough=.8,sss=.3); ga=math.pi*(3-math.sqrt(5)); N=118
    sphere((0,0,-.06),.42,mat('ic','#3a1d0c',rough=.9),scale=(1,1,1.7))
    for i in range(N):
        t=i/N; an=i*ga; r=.56*math.sin(math.pi*(t*.88+.09))**.75; z=.66-1.42*t; tilt=R(62-70*t)
        o=sphere((r*math.cos(an),r*math.sin(an),z),.17,a,scale=(1.05,.80,.30),rot=(0,-tilt+R(20),an),seg=20)
        if i<96: 
            q=r+.135*math.cos(tilt-R(20)); sphere((q*math.cos(an),q*math.sin(an),z+.135*math.sin(tilt-R(20))+.032),.082,sn,scale=(1,1.25,.42),rot=(0,-tilt+R(20),an),seg=16)
    kurdele((0,-.16,.80),1.0,mat('kr','#c8213c',rough=.6,sheen=.5)); loop(.88,'#f2b53a')
def baston():
    w=mat('w','#ffffff',rough=.22,coat=.8); r=mat('r','#d1183a',rough=.22,coat=.8); P=[]
    for i in range(41): P.append(Vector((.34,0,-.98+1.30*i/40)))
    for i in range(1,45): a=math.pi*i/44*1.06; P.append(Vector((.34*math.cos(a),0,.32+.34*math.sin(a)+.0)))
    for i in range(1,9): P.append(P[-1]+(P[-1]-P[-2]).normalized()*.03)
    n=len(P); m=48; V=[];F=[];Mi=[]; acc=0
    for i,p in enumerate(P):
        d=(P[min(i+1,n-1)]-P[max(i-1,0)]).normalized(); u=Vector((0,1,0)); q=d.cross(u); 
        if i: acc+=(p-P[i-1]).length
        k=.145
        for j in range(m): a=j/m*6.283; V.append(p+q*(k*math.cos(a))+u*(k*math.sin(a)))
    L=0
    for i in range(n-1):
        L+=(P[i+1]-P[i]).length
        for j in range(m):
            F.append((i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j)); ph=(L*3.3+j/m)%1; Mi.append(0 if ph<.5 else 1)
    def f():
        o=mesh('b',V,F); o.data.materials.append(r); o.data.materials.append(w)
        for p,k in zip(o.data.polygons,Mi): p.material_index=k
        sphere(P[0],.145,w); sphere(P[-1],.145,r); kurdele((.34,-.17,-.10),1.15,mat('y','#1f8058',rough=.6,sheen=.5))
    grp(f,rot=(0,R(8),0),loc=(-.02,0,.10)); loop(.88,'#f2b53a')
def kalp():
    m=mat('kl','#d3203f',rough=.95,sheen=.7,bump=.5,bump_scale=45); n=90; rings=16; C=[]
    for i in range(n):
        t=i/n*6.283; C.append((16*math.sin(t)**3/19,(13*math.cos(t)-5*math.cos(2*t)-2*math.cos(3*t)-math.cos(4*t))/19+.06))
    V=[];F=[]
    for sd in (-1,1):
        b=len(V)
        for k in range(rings+1):
            s=k/rings; y=.30*math.sqrt(max(0,1-s**2.6))
            for x,z in C: V.append((x*s,sd*y,z*s))
        for k in range(rings):
            for j in range(n):
                q=(b+k*n+j,b+(k+1)*n+j,b+(k+1)*n+(j+1)%n,b+k*n+(j+1)%n); F.append(q if sd<0 else q[::-1])
    o=mesh('k',V,F,m); w=mat('dk','#ffffff',rough=.8)
    for i in range(0,n):
        if i%3: continue
        x,z=C[i]; x2,z2=C[(i+1)%n]; s=.83; an=math.atan2(z2-z,x2-x); sphere((x*s,-.30*math.sqrt(1-s**2.6)-.012,z*s),.036,w,scale=(1.35,.5,.42),rot=(0,-an,0),seg=12)
    furry(o,'#c01a38','#e0405c',30000,.03,seed=4,radius=.006,mask=lambda P:P[:,1]<.05); loop(.44,'#f2b53a',y=0)

class KB:
    """yumusak govde: kure/kapsul toplami + voxel remesh"""
    def __init__(s): s.V=[]; s.F=[]
    def s(s_,loc,r,scale=(1,1,1),rot=None,seg=28):
        n=seg//2; b=len(s_.V); from mathutils import Euler
        M=Euler(rot).to_matrix() if rot else None
        for i in range(n+1):
            for j in range(seg):
                a=2*math.pi*j/seg; t=math.pi*i/n; p=Vector((r*math.sin(t)*math.cos(a)*scale[0],r*math.sin(t)*math.sin(a)*scale[1],-r*math.cos(t)*scale[2]))
                if M: p=M@p
                s_.V.append((p.x+loc[0],p.y+loc[1],p.z+loc[2]))
        for i in range(n):
            for j in range(seg): s_.F.append((b+i*seg+j,b+i*seg+(j+1)%seg,b+(i+1)*seg+(j+1)%seg,b+(i+1)*seg+j))
        return s_
    def cap(s,pts,rs,n=8,scale=(1,1,1)):
        for (p,q),(a,b) in zip(zip(pts,pts[1:]),zip(rs,rs[1:])):
            for i in range(n+1): t=i/n; s.s(tuple(p[k]+(q[k]-p[k])*t for k in range(3)),a+(b-a)*t,scale,seg=20)
        return s
    def bitir(s,m,voxel=.035,yumus=6,oy=1.0,loc=(0,0,0)):
        o=mesh('kb',s.V,s.F,m); r=o.modifiers.new('r','REMESH'); r.mode='VOXEL'; r.voxel_size=voxel; r.use_smooth_shade=True
        k=o.modifiers.new('s','SMOOTH'); k.factor=.5; k.iterations=yumus; o.scale=(1,oy,1); o.location=loc
        dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(o.evaluated_get(dg)); o2=bpy.data.objects.new('kb2',me); bpy.context.scene.collection.objects.link(o2); o2.scale=o.scale; o2.location=o.location; bpy.data.objects.remove(o)
        if not me.materials: me.materials.append(m)
        me.polygons.foreach_set('use_smooth',[True]*len(me.polygons)); bpy.context.view_layer.update(); return o2
def bere(z,r,c,c2,x=0,pom=True):
    m=mat('ber',c,rough=.95,sheen=.5,bump=.6,bump_scale=40); m2=mat('ber2',c2,rough=.95,sheen=.5,bump=.6,bump_scale=40)
    torus((x,0,z),r*.98,r*.24,m2,scale=(1,1,1.15)); sphere((x,0,z),r*1.04,m,scale=(1,1,.98))
    if pom: p=sphere((x,0,z+r*1.12),r*.33,mat('pp','#ffffff',rough=.9)); furry(p,'#eef2ff','#ffffff',4000,.05,seed=7)
def kar_deseni(c,k,n,up,m,r=.010):
    """c merkezli, n normalli duzlemde kucuk kar tanesi"""
    n=Vector(n).normalized(); u=Vector(up)-n*Vector(up).dot(n); u.normalize(); v=n.cross(u); c=Vector(c)
    for i in range(6):
        a=i/6*6.283; d=u*math.cos(a)+v*math.sin(a); tube([c,c+d*k*.5,c+d*k],r,m)
        for q in (.45,.72):
            for s in (-1,1): e=u*math.cos(a+s*1.0)+v*math.sin(a+s*1.0); tube([c+d*k*q,c+d*k*q+e*k*.15,c+d*k*q+e*k*.28],r*.85,m)
def kure():
    gl=mat('cam','#ffffff',rough=0,trans=1,ior=1.03,coat=.35); bs=mat('taban','#a3142c',rough=.3,coat=.6); g=gold(); sn=mat('kar','#ffffff',rough=.8,sss=.3)
    st=mat('ev','#b5602e',rough=.7); win=mat('win','#e8902e',emit='#ff9d2e',emit_s=1.2); pn=mat('cm','#1f8058',rough=.9); kp=mat('kapi','#c8213c',rough=.6)
    lathe('t',[(0,-.95),(.60,-.95),(.64,-.90),(.60,-.72),(.52,-.60),(.50,-.52),(0,-.52)],bs,sub=1); torus((0,0,-.90),.625,.03,g); torus((0,0,-.55),.505,.03,g)
    sphere((0,0,.08),.74,gl,seg=80); sphere((0,0,-.62),.52,sn,scale=(1.05,1.05,.42),seg=48)
    box((.10,0,-.24),(.44,.36,.30),st,bevel=.02)
    V=[(-.17,.24,-.10),(-.17,-.24,-.10),(.37,-.24,-.10),(.37,.24,-.10),(.10,-.24,.22),(.10,.24,.22)]
    for dz,m,k in ((0,st,1),(.035,sn,1)): mesh('c',[(x*(1.0 if k else 1)+(0),y*(1.0 if dz==0 else 1.06),z+dz) for x,y,z in V],([(1,2,4),(3,0,5),(0,1,4,5)[::-1],(2,3,5,4)[::-1],(0,3,2,1)] if dz==0 else [(0,1,4,5)[::-1],(2,3,5,4)[::-1]]),m,smooth=False)
    box((.10,-.19,-.29),(.10,.03,.18),kp,bevel=.02); 
    for x in (-.04,.24): box((x,-.19,-.22),(.08,.03,.09),win,bevel=.012)
    box((.24,.05,.12),(.08,.08,.22),st,bevel=.01); box((.24,.05,.24),(.10,.10,.04),sn,bevel=.015); sphere((.10,-.245,.04),.035,win,scale=(1,.4,1))
    for x,y,k in ((-.36,-.06,1.35),(-.16,-.33,.70),(.44,-.16,.85),(-.20,.25,1.5)):
        for q in range(3): lathe('a',[(.15*(1-q*.25)*k,0),(.02*k,.20*k),(0,.21*k)],pn,loc=(x,y,-.40+q*.12*k)); lathe('as',[(.085*(1-q*.25)*k,.09*k),(.0,.22*k)],sn,loc=(x,y,-.40+q*.12*k))
    rng=random.Random(9)
    for i in range(80):
        a,b,r=rng.uniform(0,6.28),rng.uniform(-.5,1.5),rng.uniform(.35,.69); x,y,z=r*math.cos(b)*math.cos(a),r*math.cos(b)*math.sin(a),r*math.sin(b)+.08
        if y<.35: sphere((x,y,z),.016,sn,seg=8)
    lathe('cp',[(0,.78),(.10,.79),(.08,.84),(0,.85)],g); loop(.82,'#f2b53a')
def kedi():
    c1,c2,tp='#7f8aa6','#aab4cb','#d7deec'; body=mat('k','#98a3bd',rough=.9)
    b=sphere((0,.05,-.45),.50,body,scale=(1,.9,1)); furry(b,c1,c2,26000,.07,tip=tp)
    gg=sphere((0,-.34,-.44),.28,mat('gg','#ffffff',rough=.9),scale=(.95,.5,1.25)); furry(gg,'#eef2ff','#ffffff',8000,.05,seed=21)
    h=sphere((0,-.05,.22),.52,body,scale=(1.08,.95,.92)); furry(h,c1,c2,30000,.06,tip=tp,mask=lambda P:~((P[:,1]<-.34)&(np.abs(P[:,0])<.36)&(P[:,2]>.06)&(P[:,2]<.40)&(np.abs(np.abs(P[:,0])-.21)<.09)))
    for s in (-1,1):
        e=lathe('kul',[(.19,0),(.13,.16),(.02,.33),(0,.34)],body,loc=(s*.33,-.02,.55),rot=(0,R(s*20),0),scale=(1,.55,1)); furry(e,c1,c2,6000,.04,tip=tp,seed=8)
        lathe('kul2',[(.11,0),(.07,.12),(0,.23)],mat('p','#f7b1b6',rough=.9),loc=(s*.325,-.10,.57),rot=(0,R(s*20),0),scale=(1,.35,1))
        p=sphere((s*.24,-.38,-.72),.16,mat('pw','#ffffff',rough=.9),scale=(1,1.1,.8)); furry(p,'#eef2ff','#ffffff',5000,.045,seed=9)
    mz=sphere((0,-.47,.08),.19,mat('mz','#ffffff',rough=.9),scale=(1.15,.6,.75)); furry(mz,'#eef2ff','#ffffff',7000,.035,seed=11)
    sphere((0,-.61,.145),.05,mat('br','#e8788c',rough=.3,coat=.6),scale=(1.25,.7,.8)); eyes(.21,-.50,.26,.075); cheeks(.36,-.47,.10,.07); kk=mat('biy','#ffffff',rough=.5)
    for s in (-1,1):
        for q in (-1,0,1): tube([(s*.18,-.57,.09+.02*q),(s*.40,-.60,.10+.05*q),(s*.58,-.55,.09+.09*q)],[.009,.008,.003],kk)
    scarf(-.20,.40,'#c8213c','#ffffff'); t=tube([(.42,.12,-.68),(.72,.05,-.62),(.80,0,-.30),(.68,0,-.10)],[.11,.11,.10,.07],body); loop(.72,'#f2b53a')
def kopek():
    c1,c2,tp='#c98f55','#e5b98a','#f6d9b4'; body=mat('k','#d8a26c',rough=.9)
    b=sphere((0,.05,-.45),.52,body,scale=(1,.9,1)); furry(b,c1,c2,26000,.07,tip=tp)
    gg=sphere((0,-.36,-.44),.30,mat('gg','#fff4e2',rough=.9),scale=(.95,.5,1.25)); furry(gg,'#fff0da','#ffffff',9000,.05,seed=21)
    h=sphere((0,-.05,.22),.52,body,scale=(1.05,.95,.95)); furry(h,c1,c2,30000,.055,tip=tp,mask=lambda P:~((P[:,1]<-.34)&(np.abs(P[:,2]-.29)<.12)&(np.abs(np.abs(P[:,0])-.21)<.10)))
    for s in (-1,1):
        e=sphere((s*.50,-.06,.26),.20,mat('kl','#8a5630',rough=.9),scale=(.55,.55,1.55),rot=(0,R(s*-16),0)); furry(e,'#7a4826','#a06a3e',9000,.06,tip='#b98455',seed=8)
        p=sphere((s*.24,-.38,-.74),.16,mat('pw','#fff4e2',rough=.9),scale=(1,1.1,.8)); furry(p,'#fff0da','#ffffff',5000,.045,seed=9)
    mz=sphere((0,-.49,.07),.23,mat('mz','#fff4e2',rough=.9),scale=(1.05,.75,.80)); furry(mz,'#fff0da','#ffffff',9000,.035,seed=11)
    k=mat('br','#1a1420',rough=.18,coat=1); sphere((0,-.665,.165),.075,k,scale=(1.25,.8,.85)); tube([(0,-.67,.12),(0,-.68,.03),(-.08,-.65,-.02)],.014,k); tube([(0,-.68,.03),(.08,-.65,-.02)],.014,k)
    sphere((0,-.645,-.055),.055,mat('dl','#f0708a',rough=.4,coat=.4),scale=(1,.5,1.35)); eyes(.21,-.50,.29,.075); santa(.62,.38); scarf(-.20,.42,'#1f8058','#ffffff'); loop(1.10,'#f2b53a')
def kartanesi():
    m=mat('buz','#bfe0ff',rough=.12,coat=1,metal=.25,emit='#8cc4ff',emit_s=.22); w=mat('kr','#ffffff',rough=.25,coat=.8,emit='#dcecff',emit_s=.15)
    for i in range(6):
        a=math.pi/2+i/6*6.283; d=Vector((math.cos(a),0,math.sin(a))); tube([d*.10,d*.5,d*.86],[.085,.070,.060],m); sphere(d*.90,.095,w)
        for q,l in ((.36,.20),(.60,.27)):
            for s in (-1,1): e=Vector((math.cos(a+s*.95),0,math.sin(a+s*.95))); tube([d*q,d*q+e*l*.6,d*q+e*l],[.055,.050,.045],m); sphere(d*q+e*l*1.05,.056,w,seg=20)
        b=a+math.pi/6; d2=Vector((math.cos(b),0,math.sin(b))); sphere(d2*.235,.085,w,scale=(1,.8,1),seg=24)
    sphere((0,0,0),.17,m,scale=(1,.7,1)); sphere((0,-.10,0),.085,w); loop(.98,'#f2b53a')
def kurabiyeadam():
    b=mat('zen','#a9602a',rough=.75,color2='#c67c3c',noise=1,noise_scale=5,bump=.35,bump_scale=16); ic=mat('sekr','#ffffff',rough=.4,coat=.4)
    K=KB(); K.s((0,0,.48),.42); K.cap([(0,0,.10),(0,0,-.36)],[.31,.34]); K.cap([(-.12,0,.02),(-.62,0,.14)],[.21,.20]); K.cap([(.12,0,.02),(.62,0,.14)],[.21,.20]); K.cap([(-.12,0,-.40),(-.33,0,-.86)],[.23,.22]); K.cap([(.12,0,-.40),(.33,0,-.86)],[.23,.22])
    K.bitir(b,.032,7,oy=.50); Y=-.205
    def ic_(P): tube([(x,Y+(.018 if abs(x)>.45 or z<-.7 else 0),z) for x,z in P],.026,ic)
    for s in (-1,1):
        ic_([(s*.60,.32),(s*.55,.24),(s*.61,.16),(s*.55,.08),(s*.60,-.02)]); ic_([(s*.17,-.76),(s*.24,-.70),(s*.30,-.77),(s*.38,-.70),(s*.46,-.76)])
    ic_([(-.20,.36),(-.11,.27),(0,.245),(.11,.27),(.20,.36)]); 
    P=[(.36*math.cos(a),.48+.36*math.sin(a)+(.035 if i%2 else -.01)) for i,a in enumerate(np.linspace(R(25),R(155),13))]; tube([(x,Y+.035,z) for x,z in P],.026,ic)
    e=mat('g','#2a1410',rough=.2,coat=1); 
    for s in (-1,1): sphere((s*.15,Y-.012,.53),.052,e,scale=(1,.6,1.1)); sphere((s*.15-.015,Y-.046,.552),.015,ic,seg=10); sphere((s*.27,Y+.005,.40),.062,mat('y','#f08a8a',rough=.9),scale=(1,.3,.7))
    for z,c in ((.02,'#c8213c'),(-.17,'#1f8a4c'),(-.36,'#f2b53a')): sphere((0,Y-.015,z),.068,mat('dg',c,rough=.15,coat=1),scale=(1,.6,1))
    loop(.82,'#c8213c')
def geyik():
    c1,c2,tp='#8a5228','#b9794a','#dba877'; body=mat('k','#a2663a',rough=.9)
    b=sphere((0,.05,-.50),.48,body,scale=(1,.9,1)); furry(b,c1,c2,24000,.065,tip=tp); gg=sphere((0,-.32,-.50),.28,mat('gg','#f6dfc0',rough=.9),scale=(.95,.5,1.2)); furry(gg,'#f0d3ac','#fff0da',8000,.05,seed=21)
    h=sphere((0,-.03,.14),.46,body,scale=(1.0,.95,1.0)); furry(h,c1,c2,26000,.05,tip=tp,mask=lambda P:~((P[:,1]<-.30)&(np.abs(P[:,2]-.24)<.12)&(np.abs(np.abs(P[:,0])-.19)<.10)))
    mz=sphere((0,-.42,-.03),.27,mat('mz','#f6dfc0',rough=.9),scale=(1.05,.75,.78)); furry(mz,'#f0d3ac','#fff0da',9000,.035,seed=11)
    sphere((0,-.65,.06),.105,mat('br','#e0162f',rough=.12,coat=1,emit='#ff2038',emit_s=.25)); tube([(-.09,-.60,-.10),(0,-.625,-.135),(.09,-.60,-.10)],.013,mat('a','#3a1d10',rough=.4)); eyes(.19,-.44,.24,.072); cheeks(.33,-.40,.06,.065)
    an=mat('boy','#e3c08f',rough=.7,bump=.3,bump_scale=12)
    for s in (-1,1):
        e=sphere((s*.50,-.02,.36),.15,body,scale=(1.5,.5,.72),rot=(0,R(s*-22),0)); furry(e,c1,c2,5000,.04,tip=tp,seed=8); sphere((s*.51,-.08,.36),.09,mat('ki','#f7b9a6',rough=.9),scale=(1.5,.4,.6),rot=(0,R(s*-22),0))
        tube([(s*.17,.0,.52),(s*.26,0,.74),(s*.44,0,.92),(s*.46,0,1.10)],[.058,.054,.048,.036],an); tube([(s*.27,0,.76),(s*.20,0,.90),(s*.20,0,1.02)],[.045,.040,.032],an); tube([(s*.42,0,.90),(s*.56,0,.93),(s*.63,0,1.02)],[.042,.038,.030],an)
        p=sphere((s*.22,-.34,-.80),.13,mat('ty','#4a2a18',rough=.7),scale=(1,1.1,.8))
    scarf(-.24,.38,'#1f8058','#ffffff'); loop(.60,'#f2b53a')
def penguen():
    kr=mat('k','#27345c',rough=.9); w=mat('w','#ffffff',rough=.9)
    b=sphere((0,0,-.18),.66,kr,scale=(1,.92,1.10)); furry(b,'#1b2647','#3d4e80',34000,.05,tip='#5c70a8')
    g=sphere((0,-.20,-.28),.52,w,scale=(1,.88,1.12)); furry(g,'#f2f5ff','#ffffff',22000,.04,seed=5,mask=lambda P:P[:,1]<-.35)
    for s in (-1,1): f=sphere((s*.19,-.36,.20),.25,w,scale=(1,.85,1.05)); furry(f,'#f2f5ff','#ffffff',9000,.035,seed=6+s,mask=lambda P:~((P[:,1]<-.45)&(np.abs(P[:,2]-.235)<.10)&(np.abs(np.abs(P[:,0])-.18)<.09)))
    o=mat('o','#f59a23',rough=.4,coat=.4); lathe('g',[(.10,0),(.07,.10),(.02,.20),(0,.21)],o,loc=(0,-.56,.10),rot=(R(96),0,0),scale=(1.2,.75,1)); eyes(.18,-.575,.24,.066); cheeks(.32,-.52,.08,.065)
    for s in (-1,1):
        k=sphere((s*.68,-.05,-.20),.34,kr,scale=(.32,.62,1.2),rot=(0,R(s*-24),0)); furry(k,'#1b2647','#3d4e80',9000,.045,tip='#5c70a8',seed=12+s)
        for q in (-1,0,1): tube([(s*.24,-.32,-.86),(s*.24+q*.10,-.50,-.90)],[.07,.055],o)
    bere(.46,.38,'#2f8fd0','#ffffff'); loop(.98,'#f2b53a')
def kutupayisi():
    c1,c2='#e9eefc','#ffffff'; body=mat('k','#ffffff',rough=.9)
    b=sphere((0,.05,-.45),.54,body,scale=(1,.9,.98)); furry(b,c1,c2,28000,.06); h=sphere((0,-.05,.22),.50,body,scale=(1.08,.95,.92)); furry(h,c1,c2,30000,.05,mask=lambda P:~((P[:,1]<-.34)&(np.abs(P[:,2]-.28)<.11)&(np.abs(np.abs(P[:,0])-.20)<.10)))
    for s in (-1,1):
        e=sphere((s*.38,.0,.60),.16,body,scale=(1,.6,1)); furry(e,c1,c2,5000,.04,seed=8); sphere((s*.375,-.085,.60),.085,mat('ki','#c3cfe8',rough=.9),scale=(1,.4,1))
        p=sphere((s*.27,-.38,-.76),.17,body,scale=(1,1.1,.85)); furry(p,c1,c2,5000,.045,seed=9); a=sphere((s*.48,-.18,-.36),.17,body,scale=(.85,.9,1.5),rot=(0,R(s*-22),0)); furry(a,c1,c2,6000,.045,seed=10+s)
    mz=sphere((0,-.47,.07),.21,body,scale=(1.1,.7,.78)); furry(mz,c1,c2,8000,.03,seed=11); k=mat('br','#1a1a2a',rough=.18,coat=1); sphere((0,-.63,.145),.078,k,scale=(1.3,.75,.85)); tube([(-.08,-.60,-.015),(0,-.625,-.045),(.08,-.60,-.015)],.013,k); eyes(.20,-.49,.28,.068); cheeks(.35,-.45,.09,.07)
    scarf(-.19,.42,'#2f7fd0','#ffffff'); loop(.68,'#f2b53a')
def noelbaba():
    red=mat('kz','#c8172f',rough=.85,sheen=.5); w=mat('w','#ffffff',rough=.9); ten=mat('ten','#f3b48c',rough=.55,sss=.35); dk=mat('dk','#1a1420',rough=.35,coat=.4); g=gold()
    b=sphere((0,.05,-.42),.62,red,scale=(1,.92,.95)); furry(b,'#a8102a','#d92a44',26000,.03,seed=3,radius=.006)
    torus((0,.05,-.48),.605,.072,dk,scale=(1.01,.93,1.0)); box((0,-.55,-.48),(.24,.07,.20),g,bevel=.03); box((0,-.585,-.48),(.13,.04,.10),dk,bevel=.02)
    h=sphere((0,-.04,.24),.40,ten); 
    K=KB(); K.s((0,-.18,-.02),.30,(1.15,.75,1.1)); K.s((-.25,-.16,.10),.16); K.s((.25,-.16,.10),.16); K.s((0,-.26,-.22),.20,(1,.7,1.1)); bd=K.bitir(w,.045,5); furry(bd,'#eef1fb','#ffffff',30000,.085,seed=5)
    for s in (-1,1): 
        by=sphere((s*.11,-.45,.115),.115,w,scale=(1.35,.6,.62),rot=(0,R(s*18),0)); furry(by,'#ffffff','#ffffff',4500,.045,seed=6+s); ka=sphere((s*.16,-.400,.452),.050,w,scale=(1.5,.6,.6),rot=(0,R(s*-14),0)); furry(ka,'#ffffff','#ffffff',1500,.03,seed=9+s)
        el=sphere((s*.60,-.20,-.36),.17,mat('eld','#1f8058',rough=.9,sheen=.4)); k=torus((s*.545,-.12,-.26),.13,.055,w,rot=(R(30),R(s*40),0)); furry(k,'#eef2ff','#ffffff',4000,.035,seed=13+s); kol=tube([(s*.42,.0,-.05),(s*.56,-.08,-.20)],[.18,.15],red); ay=sphere((s*.27,-.28,-.94),.18,dk,scale=(1,1.25,.72))
    sphere((0,-.475,.225),.078,mat('bur','#ee8f78',rough=.5,sss=.4)); eyes(.145,-.425,.325,.054); cheeks(.265,-.37,.215,.062,'#ee7f72'); santa(.49,.42); loop(.97,'#f2b53a')
def cuce():
    gv=mat('gv','#8b93ab',rough=.95,sheen=.4,bump=.4,bump_scale=30); w=mat('w','#ffffff',rough=.9); ten=mat('ten','#f0ac84',rough=.55,sss=.4); sp=mat('sap','#1d6f52',rough=.95,sheen=.5,bump=.6,bump_scale=34); sp2=mat('sap2','#c8213c',rough=.95,sheen=.5,bump=.6,bump_scale=34)
    sphere((0,.08,-.58),.50,gv,scale=(1.05,.85,.85)); K=KB(); K.cap([(0,-.18,-.05),(0,-.30,-.42),(0,-.30,-.80)],[.40,.34,.10],scale=(1,.62,1)); bd=K.bitir(w,.045,5); furry(bd,'#e8ecf8','#ffffff',34000,.12,seed=5,mask=None)
    o=tube([(0,0,-.10),(0,0,.20),(.03,0,.52),(.12,0,.80),(.27,-.02,.98)],[.50,.43,.29,.16,.06],sp); torus((0,0,-.07),.50,.095,sp2,scale=(1,.95,1.0)); p=sphere((.30,-.03,.99),.095,w); furry(p,'#eef2ff','#ffffff',4000,.05,seed=6)
    for x,z,y in ((-.20,.18,-.40),(.12,.14,-.44),(-.03,.40,-.345),(.24,.36,-.28)): kar_deseni((x,y-.012,z),.075,(x*.8,-1,.35),(0,0,1),w,.010)
    sphere((0,-.50,-.13),.135,ten,scale=(1.05,.95,.95)); 
    for s in (-1,1): sphere((s*.26,-.28,-.96),.17,mat('ayk','#4a2f22',rough=.6),scale=(1,1.3,.65)); sphere((s*.50,-.16,-.46),.14,sp2)
    loop(1.02,'#f2b53a')
def corap():
    kr=mat('kr','#c8213c',rough=.95,sheen=.6,bump=.7,bump_scale=46); w=mat('w','#ffffff',rough=.9); ye=mat('ye','#1f8058',rough=.95,sheen=.5,bump=.7,bump_scale=46)
    K=KB(); K.cap([(-.12,0,.42),(-.12,0,-.34)],[.35,.33],scale=(1,.75,1)); K.cap([(-.12,0,-.42),(.14,0,-.60),(.46,0,-.62)],[.35,.32,.28],scale=(1,.78,1)); K.bitir(kr,.035,7)
    sphere((.52,0,-.60),.275,ye,scale=(.80,.80,1.0)); sphere((-.30,0,-.60),.23,ye,scale=(.78,1.0,1.0),rot=(0,R(-30),0))
    c=torus((-.12,0,.50),.33,.155,w,scale=(1,.80,1.05)); furry(c,'#e9eefc','#ffffff',26000,.06,seed=5)
    for x,z in ((-.12,.08),(-.12,-.22)): kar_deseni((x,-.275,z),.13,(0,-1,0),(0,0,1),w,.014)
    b=[]; r=mat('r','#d1183a',rough=.22,coat=.8)
    for i in range(11): z=.62+i*.030; torus((.06,-.02,z),.0001,.052,(r if i%4<2 else w),seg=16,seg2=12,scale=(1,1,.7))
    for i in range(12): a=math.pi*(1-i/11); torus((.06+.10+.10*math.cos(a),-.02,.95+.10*math.sin(a)),.0001,.052,(r if i%4<2 else w),seg=16,seg2=12)
    a=sphere((-.28,-.02,.70),.16,mat('ay','#b9794a',rough=.9)); furry(a,'#a2663a','#d09a68',7000,.03,seed=7); 
    for s in (-1,1): sphere((-.28+s*.115,-.02,.83),.060,mat('ay2','#a2663a',rough=.9)); sphere((-.28+s*.055,-.172,.735),.020,mat('g','#1a1420',rough=.15,coat=1),seg=12)
    sphere((-.28,-.165,.685),.055,mat('ag','#f0d3ac',rough=.8),scale=(1,.6,.75)); sphere((-.28,-.20,.70),.018,mat('g2','#1a1420',rough=.2),seg=10); loop(.70,'#f2b53a',y=.10)
def celenk():
    gr=mat('g','#175c42',rough=.9); t=torus((0,0,-.08),.60,.19,gr,rot=(R(90),0,0)); 
    me=t.data; bpy.context.view_layer.update(); furry_mat=hair_mat('ph2','#07483a','#1f8058',tip='#4fb884'); M=np.array(t.matrix_world); V=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',V); V=V.reshape(-1,3); V=(M[:3,:3]@V.T).T+M[:3,3]
    fur_on(V,[tuple(p.vertices) for p in me.polygons],furry_mat,26000,.17,.011,droop=.15,jitter=.75,seed=4); rd=mat('b','#d3183a',rough=.12,coat=1); g=gold(); rng=random.Random(4)
    for i in range(7):
        a=R(90)+i/7*6.283+.45; rr=.60+rng.uniform(-.07,.07); x,z=rr*math.cos(a),rr*math.sin(a)-.08
        if i%2==0:
            for q in range(3): sphere((x+.075*math.cos(q*2.1),-.25,z+.075*math.sin(q*2.1)),.066,rd)
        else: sphere((x,-.25,z),.105,g)
    sn=mat('kar','#ffffff',rough=.8,sss=.3)
    for i in range(16): a=rng.uniform(R(15),R(165)); sphere((.62*math.cos(a),-.10+rng.uniform(-.05,.05),.62*math.sin(a)+.08),rng.uniform(.06,.12),sn,scale=(1.5,1,.45),rot=(0,-a+R(90),0),seg=18)
    kurdele((0,-.30,.52),1.7,mat('kur','#c8213c',rough=.55,sheen=.6)); loop(.72,'#f2b53a')
def fenersus():
    m=mat('mt','#b8172f',rough=.3,coat=.7); g=gold(); gl=mat('cam','#ffffff',rough=.0,trans=1,ior=1.02,coat=.3); mu=mat('mum','#fff3da',rough=.6,sss=.5); al=mat('al','#ffb347',emit='#ffa030',emit_s=3.2); sn=mat('kar','#ffffff',rough=.8,sss=.3)
    def f():
        box((0,0,-.86),(.98,.98,.12),m,bevel=.04); box((0,0,-.77),(.86,.86,.08),g,bevel=.02)
        for x in (-.37,.37):
            for y in (-.37,.37): box((x,y,-.28),(.085,.085,.94),m,bevel=.02)
        box((0,0,.22),(.92,.92,.10),m,bevel=.03); lathe('cati',[(.60,.26),(.50,.36),(.24,.56),(.16,.60),(.16,.68),(.10,.74),(0,.76)],m,seg=4,rot=(0,0,R(45))); lathe('catik',[(.46,.41),(.25,.575),(.18,.62),(0,.64)],sn,seg=24)
        for s in (-1,1):
            for q in (0,1): 
                p=(s*.37,0,-.28) if q else (0,s*.37,-.28); 
                for e in (-1,1): tube([(p[0] if q else -.33*e,p[1] if not q else -.33*e,-.72),(p[0] if q else 0,p[1] if not q else 0,-.27),(p[0] if q else .33*e,p[1] if not q else .33*e,.16)],.012,g)
        lathe('mum',[(0,-.74),(.15,-.74),(.15,-.34),(.12,-.32),(0,-.33)],mu); lathe('alev',[(0,-.32),(.055,-.25),(.06,-.18),(.03,-.08),(0,.0)],al)
        lathe('ks',[(0,-.735),(.40,-.735),(.36,-.70),(0,-.68)],sn)
    l=bpy.data.lights.new('m','POINT'); l.energy=5; l.color=(1,.62,.25); l.shadow_soft_size=.1; o=bpy.data.objects.new('m',l); bpy.context.scene.collection.objects.link(o); o.location=(0,-.30,-.15)
    grp(f,rot=(0,0,R(24)),loc=(0,0,0),k=.98); torus((0,0,.83),.10,.022,g,rot=(R(90),0,0)); loop(.90)
def findikkiran():
    red=mat('kr','#c8172f',rough=.35,coat=.5); blue=mat('mv','#1f4fa8',rough=.4,coat=.4); w=mat('w','#fbf6ea',rough=.45,coat=.3); dk=mat('dk','#1a1626',rough=.3,coat=.6); ten=mat('ten','#f0b48e',rough=.5,coat=.2); g=gold(); sc=mat('sc','#ffffff',rough=.9)
    box((0,0,-1.02),(.66,.46,.09),mat('tb','#1f8058',rough=.4,coat=.4),bevel=.03)
    for s in (-1,1): lathe('bc',[(0,-.98),(.135,-.98),(.135,-.68),(.12,-.66),(0,-.66)],dk,loc=(s*.155,0,0)); sphere((s*.155,-.07,-.93),.13,dk,scale=(1,1.35,.55)); lathe('pn',[(0,-.68),(.115,-.68),(.125,-.42),(0,-.42)],w,loc=(s*.155,0,0))
    lathe('gv',[(0,-.46),(.30,-.46),(.31,-.38),(.27,-.16),(.30,.12),(.24,.18),(0,.18)],red); torus((0,0,-.20),.275,.035,dk); box((0,-.285,-.20),(.12,.05,.10),g,bevel=.02)
    for z in (-.06,.04): 
        for s in (-1,1): sphere((s*.09,-.275,z),.030,g,seg=14)
    for s in (-1,1): sphere((s*.33,0,.11),.115,g,scale=(1.1,1,.6)); tube([(s*.34,0,.06),(s*.40,-.03,-.14),(s*.37,-.08,-.30)],[.085,.080,.070],red); torus((s*.37,-.08,-.29),.066,.026,g); sphere((s*.37,-.09,-.37),.075,ten)
    lathe('bas',[(0,.17),(.20,.17),(.235,.24),(.235,.52),(0,.52)],ten); lathe('sp',[(0,.50),(.27,.50),(.275,.54),(.25,.56),(.265,.98),(.24,1.03),(0,1.04)],dk); torus((0,0,.56),.255,.028,g); torus((0,0,.98),.262,.024,g); sphere((0,-.255,.77),.075,g,scale=(1,.5,1.2))
    eyes(.092,-.215,.43,.036); sphere((0,-.245,.37),.038,ten); 
    for s in (-1,1): tube([(0,-.245,.315),(s*.08,-.255,.30),(s*.15,-.22,.335)],[.026,.026,.010],dk)
    box((0,-.225,.262),(.14,.05,.036),w,bevel=.008); bd=sphere((0,-.17,.19),.13,sc,scale=(1.1,.7,.85)); furry(bd,'#eef1fb','#ffffff',7000,.05,seed=5); 
    for s in (-1,1): k=sphere((s*.225,.02,.36),.07,sc,scale=(.6,1,1.6)); furry(k,'#eef1fb','#ffffff',2500,.04,seed=7+s)
    cheeks(.155,-.19,.355,.038,'#ee7f72'); loop(1.02,'#f2b53a')
def kizak():
    wd=mat('wd','#c98a4b',rough=.5,color2='#e0a868',noise=1,noise_scale=4,coat=.3); red=mat('kr','#c8172f',rough=.3,coat=.7); g=gold(); ip=mat('ip','#f4e6c8',rough=.9)
    def f():
        for i in range(5): box((.03,-.30+.15*i,-.22),(1.36,.12,.055),wd,bevel=.02)
        for x in (-.38,.42): box((x,0,-.27),(.09,.72,.05),wd,bevel=.02)
        for s in (-1,1):
            tube([(.78,s*.31,-.55),(-.48,s*.31,-.55),(-.80,s*.31,-.47),(-.92,s*.31,-.22),(-.80,s*.31,-.04),(-.64,s*.31,-.12)],.040,red)
            for x in (-.38,.42): tube([(x,s*.30,-.28),(x,s*.31,-.53)],.032,red)
        a=mat('kutu','#1f8058',rough=.5,coat=.2); 
        box((.18,0,.08),(.52,.46,.52),a,bevel=.03); box((.18,0,.08),(.54,.10,.54),g,bevel=.01); box((.18,0,.08),(.12,.48,.54),g,bevel=.01); 
        for i in range(6): an=i/6*6.283; torus((.18+.08*math.cos(an),.08*math.sin(an),.41),.075,.022,g,rot=(R(90),0,an),scale=(1.1,.62,1))
        k2=mat('kutu2','#c8213c',rough=.5,coat=.2); box((-.30,.02,-.03),(.32,.36,.30),k2,bevel=.03); box((-.30,.02,-.03),(.08,.38,.32),mat('b','#ffffff',rough=.5),bevel=.01)
        tube([(-.80,-.31,-.05),(-1.0,-.1,.10),(-.98,.1,.10),(-.80,.31,-.05)],.016,ip)
    grp(f,rot=(R(0),0,R(-22)),loc=(.05,0,0)); ip2=mat('ip3','#f2b53a',rough=.5,metal=.6)
    for s in (-1,1): tube([(s*.62,0,-.16+(.05 if s<0 else 0)),(s*.46,0,.46),(0,0,.92)],.018,ip2)
    loop(.90,'#f2b53a')
def paten():
    w=mat('w','#fdfdff',rough=.35,coat=.4); ce=mat('ce','#c9d6ea',rough=.12,metal=1.0); red=mat('kr','#c8213c',rough=.5,sheen=.3); 
    K=KB(); K.cap([(-.22,0,.46),(-.20,0,-.05)],[.27,.27],scale=(1,.82,1)); K.cap([(-.20,0,-.16),(.12,0,-.30),(.46,0,-.36)],[.29,.25,.20],scale=(1,.85,1)); K.s((-.26,0,-.30),.25,(1,.85,.9)); K.bitir(w,.032,6)
    box((-.02,0,-.55),(1.02,.30,.075),mat('tb','#7a4a2c',rough=.4,coat=.5),bevel=.03); box((-.33,0,-.62),(.20,.22,.12),mat('tb2','#7a4a2c',rough=.4,coat=.5),bevel=.03)
    for x in (-.33,.28): box((x,0,-.72),(.10,.06,.20),ce,bevel=.02)
    box((.0,0,-.85),(1.22,.045,.11),ce,bevel=.018); tube([(.60,0,-.85),(.72,0,-.80),(.74,0,-.70)],[.050,.042,.026],ce)
    c=torus((-.22,0,.60),.235,.12,mat('kf','#ffffff',rough=.9),scale=(1.05,.88,1)); furry(c,'#ffd9e0','#ffffff',16000,.055,seed=5)
    for i in range(6): z=.38-.105*i; x=.035+.028*max(0,i-3)*2.4; tube([(x-.06,-.235,z),(x+.03,-.20,z-.03),(x+.09,-.06,z-.05)],.017,red); tube([(x-.08,-.23,z-.05),(x+.03,-.20,z),(x+.09,-.06,z+.0)],.017,red)
    kurdele((.02,-.27,.36),.85,red); kar_deseni((-.27,-.232,.02),.12,(0,-1,0),(0,0,1),mat('kd','#7fb7ee',rough=.4),.012); ip2=mat('ip3','#c8213c',rough=.6); tube([(-.22,0,.62),(-.10,0,.80),(0,0,.90)],.022,ip2); loop(.88,'#c8213c')
def minicam():
    pn=mat('p','#1d6a4c',rough=.9); ph=hair_mat('ph3','#0a4d3b','#238a60',tip='#5cc490'); g=gold(); cols=['#c8213c','#f2b53a','#3f8fe0','#ffffff','#e86a9a']; rng=random.Random(6)
    for q,(z,r,h) in enumerate(((-.62,.66,.62),(-.24,.52,.56),(.12,.37,.52))):
        prof=[(r*.55,-.02),(r,.0),(r*.96,.06),(r*.55,h*.55),(.03,h),(0,h)]; o=lathe('k',prof,pn,loc=(0,0,z)); bpy.context.view_layer.update(); V=[(v.co.x,v.co.y,v.co.z+z) for v in o.data.vertices]; fur_on(V,[tuple(p.vertices) for p in o.data.polygons],ph,int(17000*r/.66)+3000,.12,.010,droop=.4,jitter=.45,seed=q+1,mask=lambda P:P[:,1]<.2)
        for i in range(6-q): a=R(-160)+i/(5-q)*R(140); rr=r*.93; sphere((rr*math.cos(a),rr*math.sin(a)-.03,z+.10+.03*(i%2)),.066,mat('b%d'%(i+q),cols[(i*2+q)%5],rough=.15,coat=1),seg=24)
    lathe('gv',[(0,-.86),(.10,-.86),(.10,-.6),(0,-.6)],mat('gd','#7a4a2c',rough=.8)); lathe('sk',[(0,-1.02),(.24,-1.02),(.31,-.76),(.34,-.75),(.34,-.70),(0,-.72)],mat('sak','#c8213c',rough=.4,coat=.5)); torus((0,0,-.73),.325,.028,g)
    V=[];N=10
    for i in range(N): a=math.pi/2+i/N*6.283; r=.19 if i%2==0 else .088; V.append((r*math.cos(a),-.02,.74+r*math.sin(a)))
    V+=[(0,-.09,.74),(0,.05,.74)]; F=[]
    for i in range(N): F+=[(i,10,(i+1)%N)[::-1],(i,(i+1)%N,11)[::-1]]
    y=mesh('y',V,F,mat('yl','#ffbf3a',rough=.3,metal=.5,coat=.5,emit='#ffa928',emit_s=.5),smooth=False); m=y.modifiers.new('b','BEVEL'); m.width=.014; m.segments=3; m.limit_method='NONE'; loop(.90,'#f2b53a')
def kurabiyeev():
    b=mat('zen','#a9602a',rough=.75,color2='#c67c3c',noise=1,noise_scale=5,bump=.35,bump_scale=16); b2=mat('zen2','#8a4a1e',rough=.75,bump=.3,bump_scale=14); ic=mat('sekr','#ffffff',rough=.4,coat=.4); win=mat('win','#ffb347',emit='#ffa030',emit_s=1.1); C=[mat('s%d'%i,c,rough=.15,coat=1) for i,c in enumerate(('#d3183a','#1f9a55','#f7b52c','#3f8fe0','#e86a9a'))]
    def f():
        sphere((0,0,-.80),.80,ic,scale=(1.05,1.0,.13)); box((0,0,-.42),(.98,.84,.70),b,bevel=.04)
        V=[(-.49,-.42,-.09),(.49,-.42,-.09),(0,-.42,.46),(-.49,.42,-.09),(.49,.42,-.09),(0,.42,.46)]; mesh('al',V,[(0,1,2),(5,4,3),(0,2,5,3),(1,4,5,2)],b,smooth=False)
        for s in (-1,1):
            o=box((s*.34,0,.19),(.86,1.08,.085),b2,bevel=.03,rot=(0,R(s*48.5),0)); o2=box((s*.355,0,.225),(.84,1.10,.05),ic,bevel=.024,rot=(0,R(s*48.5),0))
            for i in range(9): sphere((s*.655,-.50+.125*i,-.115-.03*(i%2)),.062,ic,scale=(1,1,1.5),seg=16)
            for i in range(4):
                for j in range(2): sphere((s*(.20+.24*j)+s*.05,-.36+.24*i,.42-.27*j+.01),.062,C[(i+j*2+(s>0))%5],seg=18)
        tube([(-.67,-.53,-.13),(-.34,-.53,.24),(0,-.53,.60)],.046,ic); tube([(.67,-.53,-.13),(.34,-.53,.24),(0,-.53,.60)],.046,ic)
        box((0,-.43,-.52),(.26,.05,.46),b2,bevel=.04); tube([(-.15,-.45,-.74),(-.15,-.45,-.36),(0,-.45,-.24),(.15,-.45,-.36),(.15,-.45,-.74)],.024,ic); sphere((.07,-.47,-.52),.026,C[2],seg=12)
        for s in (-1,1): box((s*.32,-.43,-.36),(.18,.04,.20),win,bevel=.02); tube([(s*.32-.11,-.45,-.48),(s*.32+.11,-.45,-.48)],.020,ic); tube([(s*.32-.11,-.45,-.24),(s*.32+.11,-.45,-.24)],.020,ic); tube([(s*.32,-.455,-.46),(s*.32,-.455,-.26)],.011,ic)
        sphere((0,-.445,.12),.085,C[0],scale=(1,.4,1)); torus((0,-.45,.12),.115,.022,ic,rot=(R(90),0,0)); box((.30,.10,.52),(.17,.17,.34),b,bevel=.02); box((.30,.10,.70),(.21,.21,.06),ic,bevel=.025)
        for i,x in enumerate((-.52,.50)): sphere((x,-.52,-.66),.09,C[i*2+1],seg=20)
    grp(f,rot=(0,0,R(-20)),loc=(0,0,.04),k=1.0); loop(.66,'#c8213c')
def mavitop():
    b=mat('mv','#1c5fc0',rough=.10,coat=1,metal=.35); w=mat('w','#ffffff',rough=.35,coat=.4); sphere((0,0,0),.80,b,seg=80)
    for a,e,k in ((-90,8,.30),(-38,34,.20),(-142,-24,.22),(-52,-34,.20),(-128,38,.16),(-20,-6,.18),(-160,14,.15),(-90,-48,.15),(-86,56,.13)):
        a,e=R(a),R(e); n=Vector((math.cos(e)*math.cos(a),math.cos(e)*math.sin(a),math.sin(e))); kar_deseni(n*.803,k,n,(0,0,1),w,.013)
    rng=random.Random(5)
    for i in range(70): a,z=rng.uniform(R(-175),R(-5)),rng.uniform(-.92,.92); q=math.sqrt(1-z*z); sphere((.803*q*math.cos(a),.803*q*math.sin(a),.803*z),rng.uniform(.010,.020),w,seg=8)
    hook(.78)
def altintop():
    g=mat('gl','#f7b93c',rough=.26,metal=.55,coat=.6,emit='#ff9a1e',emit_s=.10); t=mat('tr','#0f7f86',rough=.15,metal=.4,coat=1); w=mat('w','#fff4d6',rough=.3,coat=.6)
    lathe('d',[(0,.60),(.10,.60),(.16,.55),(.10,.50),(.18,.46),(.40,.34),(.50,.14)],g,sub=1,seg=72); lathe('d1',[(.50,.14),(.535,.02),(.52,-.10)],t,sub=1,seg=72); lathe('d2',[(.52,-.10),(.44,-.28),(.26,-.44),(.17,-.50),(.21,-.56),(.15,-.62),(.10,-.72),(.055,-.90),(.03,-1.02),(.045,-1.06),(0,-1.10)],g,sub=1,seg=72)
    torus((0,0,.14),.503,.022,g); torus((0,0,-.10),.523,.022,g)
    for i in range(14): a=i/14*6.283; sphere((.532*math.cos(a),.532*math.sin(a),.02),.034,w,seg=14)
    for i in range(24): a=i/24*6.283; sphere((.445*math.cos(a),.445*math.sin(a),.27),.020,w,seg=10); sphere((.462*math.cos(a),.462*math.sin(a),-.235),.020,w,seg=10)
    hook(.58)
def pembetop():
    p=mat('pm','#f08fae',rough=.32,coat=.8,metal=.15,color2='#f7b3c6',noise=1,noise_scale=2); pr=mat('inci','#fff6ee',rough=.12,coat=1); g=gold(); sphere((0,0,0),.80,p,seg=80)
    for k in range(5):
        for i in range(34):
            t=i/33; z=.72-1.44*t; r=math.sqrt(max(0,.80**2-z*z)); a=k/5*6.283+t*3.0; x,y=r*math.cos(a),r*math.sin(a)
            if y<.15: sphere((x*1.005,y*1.005,z*1.005),.030,(pr if i%3 else g),seg=14)
    hook(.78)
def yildizcik():
    m=mat('yl','#f7b52c',rough=.9,sheen=.5); K=KB(); K.s((0,0,-.05),.36)
    for i in range(5): a=math.pi/2+i/5*6.283; K.cap([(0,0,-.05),(.66*math.cos(a),0,-.05+.66*math.sin(a))],[.34,.115],n=12)
    o=K.bitir(m,.035,8,oy=.62); furry(o,'#f0a41c','#ffc94f',46000,.035,tip='#ffe08a',seed=4,radius=.006,mask=lambda P:~((P[:,1]<-.15)&(np.abs(P[:,2]-.0)<.09)&(np.abs(np.abs(P[:,0])-.13)<.075)))
    eyes(.13,-.225,.0,.055); cheeks(.25,-.20,-.11,.060); tube([(-.055,-.245,-.115),(0,-.255,-.145),(.055,-.245,-.115)],.012,mat('a','#6a2a10',rough=.5)); santa(.46,.20); loop(.92,'#f2b53a')
def melek():
    w=mat('w','#ffffff',rough=.6,sss=.2,coat=.15); ten=mat('ten','#f7c3a0',rough=.5,sss=.35); sc=mat('sc','#e0a040',rough=.6); g=gold(); kn=mat('kn','#eaf2ff',rough=.7)
    lathe('et',[(0,-.92),(.58,-.92),(.62,-.86),(.56,-.70),(.36,-.20),(.20,.10),(.15,.16),(0,.18)],w,sub=1); torus((0,0,-.80),.595,.024,g); 
    for i in range(16): a=i/16*6.283; sphere((.605*math.cos(a),.605*math.sin(a),-.905),.075,w,seg=16)
    for i in range(6): a=R(-165)+i*R(30); r=.445; kar_deseni((r*math.cos(a)*1.02,r*math.sin(a)*1.02,-.45),.085,(math.cos(a),math.sin(a),.35),(0,0,1),g,.010)
    sphere((0,-.02,.40),.30,ten); K=KB(); K.s((0,.05,.47),.31); K.s((-.22,.02,.33),.13); K.s((.22,.02,.33),.13); K.s((-.24,.03,.19),.10); K.s((.24,.03,.19),.10); h=K.bitir(sc,.035,4); furry(h,'#d08a2a','#f0c060',16000,.05,seed=5,mask=lambda P:P[:,1]>-.30)
    eyes(.105,-.305,.40,.040); cheeks(.18,-.265,.32,.045); tube([(-.045,-.325,.305),(0,-.33,.285),(.045,-.325,.305)],.010,mat('a','#b0503c',rough=.5))
    for s in (-1,1): 
        for q,(l,an) in enumerate(((.62,38),(.56,14),(.44,-10))): sphere((s*(.16+l*.55*math.cos(R(an))),.16,.0+l*.55*math.sin(R(an))),l*.5,kn,scale=(1,.16,.36),rot=(0,R(-s*an),0),seg=32)
        tube([(s*.16,-.05,.08),(s*.24,-.22,-.10),(s*.05,-.33,-.10)],[.085,.080,.060],w); sphere((s*.035,-.36,-.09),.055,ten)
    y=sphere((0,-.40,-.02),.0001,g); torus((0,.0,.80),.18,.024,mat('hl','#ffd257',rough=.25,metal=.6,emit='#ffc63a',emit_s=.6),rot=(R(14),0,0)); loop(.80,'#f2b53a')
def ay():
    m=mat('ay','#ffd873',rough=.55,sss=.25,coat=.2,color2='#ffe7a3',noise=1,noise_scale=3); K=KB(); n=26
    for i in range(n+1): t=i/n; a=R(62)+t*R(236); r=.035+.285*math.sin(math.pi*t)**.8; K.s((.16+.52*math.cos(a),0,-.08+.62*math.sin(a)),r,(1,.85,1),seg=22)
    K.bitir(m,.030,6,oy=.85); k=mat('g','#5a3214',rough=.4); tube([(-.44,-.232,.05),(-.37,-.262,.0),(-.29,-.250,.05)],.015,k); sphere((-.38,-.235,-.14),.065,mat('yn','#f59a7a',rough=.9),scale=(1,.35,.7)); tube([(-.24,-.235,-.17),(-.19,-.232,-.20),(-.14,-.21,-.17)],.013,k)
    grp(lambda:santa(.0,.25),rot=(0,R(-30),0),loc=(-.02,0,.46)); ip=mat('ip','#f2b53a',rough=.5,metal=.6); tube([(.36,0,.42),(.40,0,.14)],.012,ip)
    V=[];N=10; cx,cz=.40,-.04
    for i in range(N): a=math.pi/2+i/N*6.283; r=.20 if i%2==0 else .095; V.append((cx+r*math.cos(a),0,cz+r*math.sin(a)))
    V+=[(cx,-.08,cz),(cx,.08,cz)]; F=[]
    for i in range(N): F+=[(i,10,(i+1)%N)[::-1],(i,(i+1)%N,11)[::-1]]
    y=mesh('y',V,F,mat('yl','#ffbf3a',rough=.3,metal=.5,coat=.5,emit='#ffa928',emit_s=.4),smooth=False); b=y.modifiers.new('b','BEVEL'); b.width=.016; b.segments=3; b.limit_method='NONE'; loop(.98,'#f2b53a')
def davul():
    r=mat('kr','#c8172f',rough=.35,coat=.6); b=mat('mv','#1c4f9c',rough=.4,coat=.5); g=gold(); d=mat('der','#fff6e4',rough=.6); wd=mat('wd','#d9a262',rough=.5,coat=.3)
    def f():
        lathe('g',[(0,-.52),(.66,-.52),(.66,.28),(0,.28)],r); 
        for z in (-.48,.24): lathe('h',[(.655,z-.09),(.71,z-.08),(.71,z+.08),(.655,z+.09)],b,sub=0); torus((0,0,z+.085),.70,.020,g); torus((0,0,z-.085),.70,.020,g)
        lathe('d',[(0,.335),(.60,.33),(.66,.30)],d); n=9
        for i in range(n):
            a,b2=i/n*6.283,(i+.5)/n*6.283; c=(i+1)/n*6.283; P=lambda q,z:(.675*math.cos(q),.675*math.sin(q),z); M=lambda q1,q2,z1,z2:P((q1+q2)/2,(z1+z2)/2); tube([P(a,.15),M(a,b2,.15,-.39),P(b2,-.39)],.018,g); tube([P(b2,-.39),M(b2,c,-.39,.15),P(c,.15)],.018,g); sphere(P(a,.15),.042,g,seg=14); sphere(P(b2,-.39),.042,g,seg=14)
        for s in (-1,1): tube([(s*.42,-.36,.40),(s*-.30,.20,.46)],.036,wd); sphere((s*.44,-.375,.40),.080,wd)
    grp(f,rot=(R(16),0,0),loc=(0,0,-.10)); kurdele((0,-.70,-.10),1.0,mat('kur','#1f8058',rough=.55,sheen=.6)); askilar(.62,.06,.92); loop(.90,'#f2b53a')
def mantar():
    r=mat('kr','#d3182f',rough=.25,coat=.8); w=mat('w','#fff8ea',rough=.6,sss=.3); st=mat('sp','#fbeed4',rough=.7,sss=.3,bump=.2,bump_scale=10)
    lathe('sap',[(0,-.84),(.30,-.84),(.37,-.74),(.33,-.45),(.27,-.10),(.28,.06),(0,.08)],st,sub=1); lathe('alt',[(.20,-.02),(.72,-.05),(.76,.0)],mat('alt','#f3dcb8',rough=.8),sub=1); lathe('sap2',[(.76,-.01),(.80,.06),(.74,.26),(.55,.50),(.28,.66),(0,.71)],r,sub=2,seg=72)
    rng=random.Random(8)
    for a,h,k in ((-95,.22,.12),(-50,.30,.095),(-140,.34,.10),(-20,.14,.10),(-165,.12,.085),(-75,.52,.085),(-120,.56,.070),(-30,.50,.07),(-112,.08,.065),(-68,.07,.06)):
        a=R(a); q=[(.76,.0),(.80,.06),(.74,.26),(.55,.50),(.28,.66)]; 
        for (r1,z1),(r2,z2) in zip(q,q[1:]):
            if z1<=h<=z2: rr=r1+(r2-r1)*(h-z1)/(z2-z1); nz=(r1-r2)/((z2-z1)+1e-6); break
        n=Vector((math.cos(a),math.sin(a),max(0,nz))).normalized(); o=sphere(Vector((rr*math.cos(a),rr*math.sin(a),h))*1.0+n*.02,k,w,scale=(1,1,.34)); o.rotation_euler=n.to_track_quat('Z','Y').to_euler()
    eyes(.12,-.315,-.34,.050); cheeks(.21,-.285,-.43,.050); tube([(-.05,-.335,-.44),(0,-.345,-.47),(.05,-.335,-.44)],.012,mat('a','#6a2a10',rough=.5)); gr=mat('yos','#2c8a4a',rough=.9); y=sphere((0,0,-.88),.46,gr,scale=(1,.85,.20)); furry(y,'#1f7a3e','#5cba62',9000,.07,seed=4); loop(.70,'#f2b53a')
def kus():
    a='#7a5a44'; b=sphere((0,.02,-.14),.62,mat('k','#8a6750',rough=.9),scale=(1,1.02,.96)); furry(b,'#6b4c38','#a07a5e',30000,.055,tip='#c09a7c')
    g=sphere((0,-.17,-.20),.52,mat('gg','#e2522b',rough=.9),scale=(.96,.98,.95)); furry(g,'#cc3b1c','#f06a34',24000,.045,tip='#ff8f55',seed=5,mask=lambda P:(P[:,1]<-.25)&~((np.abs(P[:,2]-.09)<.10)&(np.abs(np.abs(P[:,0])-.21)<.09)))
    al=sphere((0,-.30,-.46),.36,mat('al','#fff4e2',rough=.9),scale=(1,.85,.80)); furry(al,'#fff0da','#ffffff',10000,.045,seed=7,mask=lambda P:P[:,1]<-.3)
    eyes(.21,-.615,.09,.066); cheeks(.36,-.56,-.07,.065); lathe('gg',[(.075,0),(.045,.10),(0,.17)],mat('o','#f5b03a',rough=.35,coat=.4),loc=(0,-.67,.01),rot=(R(94),0,0)); o=mat('ay','#d9822a',rough=.6)
    for s in (-1,1):
        k=sphere((s*.60,.02,-.16),.32,mat('kn','#6b4c38',rough=.9),scale=(.35,.85,1.1),rot=(R(18),R(s*-14),0)); furry(k,'#58402f','#8a6750',11000,.05,tip='#b08a6c',seed=12+s)
        for q in (-1,0,1): tube([(s*.18,-.22,-.72),(s*.18,-.26,-.84),(s*.18+q*.08,-.38,-.87)],[.030,.030,.022],o)
    bere(.42,.33,'#c8213c','#ffffff'); loop(.87,'#f2b53a')
def tilki():
    c1,c2,tp='#d0621c','#f08a3a','#ffb878'; body=mat('k','#e2752a',rough=.9)
    b=sphere((0,.05,-.48),.48,body,scale=(1,.9,1)); furry(b,c1,c2,24000,.065,tip=tp); gg=sphere((0,-.33,-.46),.28,mat('gg','#ffffff',rough=.9),scale=(.9,.5,1.25)); furry(gg,'#fff2e4','#ffffff',8000,.055,seed=21)
    h=sphere((0,-.02,.18),.50,body,scale=(1.12,.92,.88)); furry(h,c1,c2,28000,.05,tip=tp,mask=lambda P:~((P[:,1]<-.30)&(np.abs(P[:,2]-.25)<.10)&(np.abs(np.abs(P[:,0])-.21)<.09)))
    for s in (-1,1):
        y=sphere((s*.28,-.33,.06),.21,mat('yk','#ffffff',rough=.9),scale=(1.05,.6,.85),rot=(0,R(s*22),0)); furry(y,'#fff2e4','#ffffff',7000,.05,seed=13+s,mask=lambda P:P[:,2]<.19)
        e=lathe('kul',[(.20,0),(.14,.20),(.02,.42),(0,.43)],body,loc=(s*.34,.02,.46),rot=(0,R(s*16),0),scale=(1,.55,1)); furry(e,c1,c2,7000,.04,tip=tp,seed=8); lathe('kul2',[(.12,0),(.08,.15),(0,.29)],mat('p','#4a2a20',rough=.9),loc=(s*.335,-.07,.49),rot=(0,R(s*16),0),scale=(1,.35,1)); p=sphere((s*.22,-.36,-.78),.14,mat('pt','#4a2a20',rough=.9),scale=(1,1.1,.8)); furry(p,'#3a201a','#5a3a30',4500,.04,seed=9)
    K=KB(); K.cap([(0,-.34,.10),(0,-.60,.05)],[.20,.085]); bn=K.bitir(mat('bn','#ffffff',rough=.9),.035,4); furry(bn,'#fff2e4','#ffffff',7000,.028,seed=11); sphere((0,-.69,.075),.062,mat('br','#1a1420',rough=.18,coat=1),scale=(1.15,.8,.85)); eyes(.21,-.455,.25,.066)
    K=KB(); K.cap([(.34,.15,-.72),(.66,.08,-.60),(.78,.04,-.26)],[.13,.21,.17]); q=K.bitir(body,.04,5); furry(q,c1,c2,14000,.075,tip=tp,seed=15); u=sphere((.80,.03,-.08),.15,mat('uc','#ffffff',rough=.9),scale=(1,1,1.25)); furry(u,'#fff2e4','#ffffff',6000,.07,seed=16)
    scarf(-.20,.40,'#2f7fd0','#ffffff'); loop(.60,'#f2b53a')
def baykus():
    c1,c2,tp='#8f6a4a','#c39a70','#ead0ac'; body=mat('k','#a9825e',rough=.9); K=KB(); K.s((0,0,-.12),.66,(1,.90,1.08))
    for s in (-1,1): K.cap([(s*.34,0,.36),(s*.50,-.02,.70)],[.18,.04],n=8)
    b=K.bitir(body,.045,3); furry(b,c1,c2,40000,.055,tip=tp,mask=lambda P:~((P[:,1]<-.40)&(np.abs(P[:,2]-.20)<.13)&(np.abs(np.abs(P[:,0])-.22)<.13)))
    g=sphere((0,-.20,-.34),.48,mat('gg','#fff0d6',rough=.9),scale=(.95,.88,.98)); furry(g,'#f6e0bc','#fff8ea',16000,.05,seed=5,mask=lambda P:P[:,1]<-.34); ku=mat('ds','#b98a5c',rough=.9)
    for z,n in ((-.26,4),(-.42,3),(-.58,2)):
        for i in range(n): x=(i-(n-1)/2)*.18; y=-.20-.42*math.sqrt(max(.05,1-(x/.46)**2-((z+.34)/.47)**2)); tube([(x-.05,y-.045,z+.03),(x,y-.065,z-.02),(x+.05,y-.045,z+.03)],.016,ku)
    w=mat('w','#fff8ea',rough=.9)
    for s in (-1,1):
        d=sphere((s*.215,-.44,.20),.245,w,scale=(1,.45,1)); furry(d,'#fff0d6','#ffffff',8000,.03,seed=6+s,mask=lambda P,s=s:((P[:,0]-s*.215)**2+(P[:,2]-.20)**2)>.125**2); sphere((s*.205,-.535,.20),.115,mat('g1','#f2a52c',rough=.15,coat=1),scale=(1,.45,1)); sphere((s*.20,-.575,.20),.076,mat('g2','#1a1420',rough=.1,coat=1),scale=(1,.45,1)); sphere((s*.20-.025,-.607,.228),.022,mat('g3','#ffffff',emit='#ffffff',emit_s=.6),seg=12)
        k=sphere((s*.62,.0,-.20),.34,mat('kn','#7a5638',rough=.9),scale=(.34,.80,1.25),rot=(0,R(s*-12),0)); furry(k,'#6b4a30','#9a7450',11000,.05,tip='#c39a70',seed=12+s)
        for q in (-1,0,1): sphere((s*.22+q*.075,-.50,-.80),.052,mat('ay','#f0a02c',rough=.5),scale=(1,1.5,.8),seg=16)
    lathe('gg',[(.07,0),(.045,.10),(0,.16)],mat('o','#f0a02c',rough=.35,coat=.4),loc=(0,-.56,.12),rot=(R(125),0,0)); scarf(-.10,.60,'#c8213c','#ffffff',h=.075); loop(.52,'#f2b53a')
def kokina():
    y=mat('yp','#136b45',rough=.28,coat=.6,color2='#2a9560',noise=1,noise_scale=3); r=mat('b','#d3142c',rough=.10,coat=1); sn=mat('kar','#ffffff',rough=.8,sss=.3)
    def yaprak(rot,k,oy):
        V=[];F=[];n=48;m=9
        def yar(t): 
            b=.25*math.sin(math.pi*t**.9)**.8; q=(t*5.0)%1.0; return b*(.72+.28*abs(math.cos(math.pi*q)))+.004
        for i in range(n+1):
            t=i/n; w=yar(t)*k
            for j in range(m): q=j/(m-1)*2-1; V.append((q*w,-.10*math.sin(math.pi*t)*k+abs(q)*w*.38-.02,.10+t*.92*k))
        for i in range(n):
            for j in range(m-1): F.append((i*m+j,i*m+j+1,(i+1)*m+j+1,(i+1)*m+j))
        o=mesh('y',V,F,y); o.rotation_euler=(0,R(rot),0); o.location=(0,oy,-.02); s=o.modifiers.new('s','SOLIDIFY'); s.thickness=.03; dm=tube([(0,-.015,.12),(0,-.115*k,.55*k),(0,-.02,.98*k)],[.018,.014,.005],mat('dm','#7cc49a',rough=.5)); dm.rotation_euler=(0,R(rot),0); dm.location=(0,oy,-.02)
    for rot,k,oy in ((-72,.92,.03),(72,.92,.03),(-152,.80,.10),(152,.80,.10),(-20,.62,.12),(26,.60,.14)): yaprak(rot,k,oy)
    for x,yy,z,q in ((-.15,-.20,-.02,.17),(.16,-.20,.0,.17),(0,-.24,-.24,.17),(.01,-.16,.20,.155),(-.02,-.36,.0,.15)): sphere((x,yy,z),q,r,seg=40); sphere((x-.02,yy-q*.97,z-.02),.022,mat('n','#3a0a10',rough=.6),seg=10)
    for x,z,q in ((-.55,.22,.10),(.58,.22,.11),(-.30,-.52,.09),(.36,-.50,.08)): sphere((x,-.03,z),q,sn,scale=(1.7,.8,.5),seg=20)
    kurdele((0,-.14,.46),1.25,mat('kur','#f2b53a',rough=.35,metal=.4,coat=.4)); loop(.66,'#f2b53a')
def y2027():
    m=mat('alt','#f7bd42',rough=.26,metal=.5,coat=.6,emit='#ff9a1e',emit_s=.14); kr=mat('kur','#c8213c',rough=.55,sheen=.6); 
    fn=bpy.data.fonts.load(os.path.join(os.path.dirname(os.path.abspath(sys.argv[0])),'capL.ttf'))
    for t,x,z,q in (('2',-.29,.14,-5),('0',.30,.12,4),('2',-.29,-.55,3),('7',.32,-.53,-4)):
        c=bpy.data.curves.new('tx','FONT'); c.font=fn; c.body=t; c.size=1.08; c.extrude=.10; c.bevel_depth=.050; c.bevel_resolution=5; c.align_x='CENTER'; c.align_y='CENTER'; c.materials.append(m); o=bpy.data.objects.new('tx',c); bpy.context.scene.collection.objects.link(o); o.location=(x,0,z); o.rotation_euler=(R(90),R(q),0)
    ip=mat('ip','#c8213c',rough=.6); tube([(-.30,0,.46),(-.18,0,.68),(0,0,.80)],.030,ip); tube([(.30,0,.46),(.18,0,.68),(0,0,.80)],.030,ip); kurdele((0,-.12,.74),1.35,kr)
    loop(.86,'#f2b53a')
def lolipop():
    w=mat('w','#ffffff',rough=.18,coat=1); r=mat('r','#e0244a',rough=.18,coat=1); V=[];F=[];Mi=[]; nr,na=40,180
    for sd in (-1,1):
        b=len(V)
        for i in range(nr+1):
            q=i/nr; y=.17*math.sqrt(max(0,1-q**4))*sd
            for j in range(na): a=j/na*6.283; V.append((.66*q*math.cos(a),y,.66*q*math.sin(a)))
        for i in range(nr):
            for j in range(na): f=(b+i*na+j,b+(i+1)*na+j,b+(i+1)*na+(j+1)%na,b+i*na+(j+1)%na); F.append(f if sd<0 else f[::-1]); Mi.append(0 if ((j/na*3+(i/nr)*1.25)%1)<.5 else 1)
    o=mesh('l',V,F); o.data.materials.append(r); o.data.materials.append(w); o.location=(0,0,.20)
    for p,k in zip(o.data.polygons,Mi): p.material_index=k
    tube([(0,0,-.40),(0,0,-1.08)],.052,w); kurdele((0,-.10,-.52),1.35,mat('kur','#1f8058',rough=.55,sheen=.6)); loop(.86,'#f2b53a')
def mum():
    k=mat('mum','#c8172f',rough=.4,sss=.35,coat=.3); er=mat('er','#e8485c',rough=.35,sss=.4,coat=.4); al=mat('al','#ffc861',emit='#ffae3a',emit_s=2.6); ic=mat('ic2','#fff2c8',emit='#fff0c0',emit_s=2.4); g=gold(); y=mat('yp','#136b45',rough=.3,coat=.6); r=mat('b','#d3142c',rough=.1,coat=1)
    lathe('m',[(0,-.72),(.255,-.72),(.255,.24),(.22,.28),(.14,.25),(0,.24)],k)
    for a,h in ((-100,.22),(-60,.38),(-140,.30),(-20,.18),(-170,.26),(-80,.12)): a=R(a); tube([(.245*math.cos(a),.245*math.sin(a),.26),(.268*math.cos(a),.268*math.sin(a),.26-h*.6),(.266*math.cos(a),.266*math.sin(a),.26-h)],[.040,.034,.046],er)
    tube([(0,0,.22),(0,0,.36)],.014,mat('ft','#2a1a14',rough=.9)); lathe('alv',[(0,.32),(.075,.42),(.088,.52),(.05,.68),(.012,.82),(0,.84)],al,sub=1); lathe('alv2',[(0,.36),(.042,.43),(.045,.50),(.015,.60),(0,.61)],ic,loc=(0,-.055,0),sub=1)
    lathe('tb',[(0,-.90),(.44,-.90),(.62,-.80),(.66,-.70),(.62,-.70),(.40,-.80),(0,-.80)],g,sub=1); torus((.70,0,-.76),.11,.026,g,rot=(R(90),0,0))
    for i in range(7):
        a=R(-175)+i*R(28); sphere((.40*math.cos(a),.40*math.sin(a),-.68),.17,y,scale=(1.25,.42,.45),rot=(0,R(-22),a),seg=24)
    for x,yy in ((-.13,-.42),(.10,-.44),(-.01,-.47)): sphere((x,yy,-.60),.085,r)
    ip=mat('ip3','#f2b53a',rough=.5,metal=.6)
    for s in (-1,1): tube([(s*.60,0,-.74),(s*.56,0,.30),(0,0,1.04)],.017,ip)
    loop(1.02,'#f2b53a')
def bonbon():
    r=mat('r','#d3183a',rough=.2,coat=1); w=mat('w','#ffffff',rough=.2,coat=1); V=[];F=[];Mi=[]; n,m=40,72; prof=[]
    for i in range(n+1): t=i/n*2-1; prof.append((.50*math.sqrt(max(0,1-abs(t)**2.5))+.05,t*.56))
    for q,x in prof:
        for j in range(m): a=j/m*6.283; V.append((x,q*math.cos(a),q*math.sin(a)))
    for i in range(n):
        for j in range(m): F.append((i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m,(i+1)*m+j)); Mi.append(0 if ((j/m*6+i/n*2.2)%1)<.5 else 1)
    def f():
        o=mesh('b',V,F); o.data.materials.append(r); o.data.materials.append(w)
        for p,k in zip(o.data.polygons,Mi): p.material_index=k
        for s in (-1,1):
            VV=[];FF=[];na,nr=60,8
            for i in range(nr+1):
                t=i/nr
                for j in range(na): a=j/na*6.283; q=.07+.34*t+.035*math.cos(9*a)*t; VV.append((s*(.55+.34*t+.05*math.cos(9*a+1.5)*t),q*math.cos(a)*.55,q*math.sin(a)))
            for i in range(nr):
                for j in range(na): FF.append((i*na+j,i*na+(j+1)%na,(i+1)*na+(j+1)%na,(i+1)*na+j))
            k=mesh('kg',VV,FF,(r if s<0 else r)); d=k.modifiers.new('s','SOLIDIFY'); d.thickness=.02; torus((s*.56,0,0),.085,.034,gold(),rot=(0,R(90),0),seg=30,seg2=10)
    grp(f,rot=(0,R(-14),0),loc=(0,0,-.06)); loop(.52,'#f2b53a')
def yildiz():
    g=mat('yl','#ffbf3a',rough=.35,metal=.55,coat=.5,emit='#ffa928',emit_s=.35)
    V=[];N=10
    for i in range(N):
        a=math.pi/2+i/N*6.283; r=1.0 if i%2==0 else .47; V.append((r*math.cos(a),0,r*math.sin(a)))
    V+= [(0,-.34,0),(0,.34,0)]; F=[]
    for i in range(N): F+=[(i,10,(i+1)%N)[::-1],(i,(i+1)%N,11)[::-1]]
    o=mesh('y',V,F,g,smooth=False); m=o.modifiers.new('b','BEVEL'); m.width=.07; m.segments=4; m.limit_method='NONE'
ALL=dict(kartanesi=kartanesi,noelbaba=noelbaba,geyik=geyik,kurabiyeadam=kurabiyeadam,top=top,can=can,kardanadam=kardanadam,penguen=penguen,corap=corap,baston=baston,hediye=hediye,celenk=celenk,kutupayisi=kutupayisi,melek=melek,mavitop=mavitop,yildizcik=yildizcik,minicam=minicam,kedi=kedi,kalp=kalp,kurabiyeev=kurabiyeev,altintop=altintop,cuce=cuce,kure=kure,kopek=kopek,eldiven=eldiven,kozalak=kozalak,findikkiran=findikkiran,tilki=tilki,pembetop=pembetop,mum=mum,baykus=baykus,kokina=kokina,lolipop=lolipop,kus=kus,paten=paten,mantar=mantar,fenersus=fenersus,ay=ay,davul=davul,kizak=kizak,bonbon=bonbon,y2027=y2027,yildiz=yildiz)
if __name__=='__main__':
    for nm,fn in ALL.items():
        if only and nm not in only: continue
        t=time.time(); reset(S); lights(.42,(0,0,0)); camera((0,0,.14 if nm!='yildiz' else 0),2.84 if nm!='yildiz' else 2.6,2.84 if nm!='yildiz' else 2.6,PX,pitch=9 if nm!='yildiz' else 0); fn(); render('orn_'+nm); print(nm,round(time.time()-t,1),flush=True)
