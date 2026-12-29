import bpy, math, numpy as np, os, random
from mathutils import Vector
OUT=os.environ.get('CIKTI') or os.path.join(os.path.dirname(os.path.abspath(__file__)),'out')

def hexc(h,a=1.0):
    h=h.lstrip('#'); c=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    c=[x/12.92 if x<=0.04045 else ((x+0.055)/1.055)**2.4 for x in c]
    return (*c,a)

def reset(samples=48):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s=bpy.context.scene
    s.render.engine='CYCLES'
    s.cycles.device='CPU'; s.cycles.samples=samples
    s.cycles.use_denoising=True
    try: s.cycles.denoiser='OPENIMAGEDENOISE'
    except Exception as e: print('no oidn',e)
    s.cycles.use_adaptive_sampling=True; s.cycles.adaptive_threshold=0.03
    s.cycles.max_bounces=6; s.cycles.transparent_max_bounces=8
    s.render.film_transparent=True
    s.cycles.film_transparent_glass=True; s.cycles.film_transparent_roughness=0.1
    s.view_settings.view_transform='Standard'
    s.render.image_settings.file_format='PNG'
    s.render.image_settings.color_mode='RGBA'
    s.render.threads_mode='AUTO'
    w=bpy.data.worlds.new('w'); s.world=w
    try: w.use_nodes=True
    except: pass
    bg=w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    if not w.node_tree.nodes.get('World Output'):
        o=w.node_tree.nodes.new('ShaderNodeOutputWorld'); w.node_tree.links.new(bg.outputs[0],o.inputs[0])
    bg.inputs[0].default_value=hexc('#8fa6d8'); bg.inputs[1].default_value=0.42
    return s

def area(loc,target,size,power,color):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=hexc(color)[:3]
    o=bpy.data.objects.new('a',l); bpy.context.scene.collection.objects.link(o)
    o.location=loc; d=Vector(target)-Vector(loc); o.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
    return o

def lights(scale=1.0,center=(0,0,0)):
    c=Vector(center); k=scale*scale
    # sicak anahtar isik (sol on), soguk ay isigi (sag ust arka), yumusak on dolgu
    area(c+Vector((-4.5,-6,4.5))*scale,c,3.2*scale,900*k,'#ffcf9c')
    area(c+Vector((5,3.5,5))*scale,c,3*scale,820*k,'#8fb0ff')
    area(c+Vector((3.5,-7,0.5))*scale,c,6*scale,110*k,'#e9b9d8')

def camera(center,width,height,px,pitch=8):
    s=bpy.context.scene
    cam=bpy.data.cameras.new('c'); cam.type='ORTHO'; o=bpy.data.objects.new('c',cam)
    s.collection.objects.link(o); s.camera=o
    p=math.radians(pitch); d=40
    o.location=Vector(center)+Vector((0,-d*math.cos(p),d*math.sin(p)))
    o.rotation_euler=(math.radians(90)-p,0,0)
    cam.ortho_scale=max(width,height); cam.clip_end=200
    s.render.resolution_x=int(px*width/max(width,height)); s.render.resolution_y=int(px*height/max(width,height))
    s.render.resolution_percentage=100
    return o

def mat(name,color,rough=0.8,sheen=0.0,sss=0.0,metal=0.0,noise=0.0,noise_scale=6,color2=None,bump=0.0,bump_scale=60,emit=None,emit_s=0,coat=0,trans=0,ior=1.45,alpha=1):
    m=bpy.data.materials.new(name)
    try: m.use_nodes=True
    except: pass
    n=m.node_tree.nodes; L=m.node_tree.links
    b=n.get('Principled BSDF')
    if b is None:
        b=n.new('ShaderNodeBsdfPrincipled'); o=n.new('ShaderNodeOutputMaterial'); L.new(b.outputs[0],o.inputs[0])
    b.inputs['Base Color'].default_value=hexc(color); b.inputs['Roughness'].default_value=rough
    b.inputs['Metallic'].default_value=metal
    b.inputs['Sheen Weight'].default_value=sheen; b.inputs['Sheen Roughness'].default_value=0.5
    b.inputs['Subsurface Weight'].default_value=sss
    b.inputs['Subsurface Radius'].default_value=(0.12,0.1,0.12)
    b.inputs['Coat Weight'].default_value=coat
    b.inputs['Transmission Weight'].default_value=trans; b.inputs['IOR'].default_value=ior
    if emit: b.inputs['Emission Color'].default_value=hexc(emit); b.inputs['Emission Strength'].default_value=emit_s
    if noise>0 or color2:
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=noise_scale; t.inputs['Detail'].default_value=4
        r=n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].position=0.35; r.color_ramp.elements[1].position=0.68
        r.color_ramp.elements[0].color=hexc(color); r.color_ramp.elements[1].color=hexc(color2 or color)
        L.new(t.outputs[0],r.inputs[0]); L.new(r.outputs[0],b.inputs['Base Color'])
    if bump>0:
        t=n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bump_scale; t.inputs['Detail'].default_value=3
        bp=n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump; bp.inputs['Distance'].default_value=0.03
        L.new(t.outputs[0],bp.inputs['Height']); L.new(bp.outputs[0],b.inputs['Normal'])
    return m

def mesh(name,verts,faces,material=None,smooth=True):
    me=bpy.data.meshes.new(name); me.from_pydata([tuple(map(float,v)) for v in verts],[],[tuple(map(int,f)) for f in faces]); me.update()
    if smooth: me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    if material: me.materials.append(material)
    return o

def lathe(name,profile,material,seg=64,loc=(0,0,0),rot=(0,0,0),scale=(1,1,1),sub=0):
    """profile: [(r,z),...]"""
    V=[];F=[];n=len(profile)
    for i,(r,z) in enumerate(profile):
        for j in range(seg):
            a=2*math.pi*j/seg; V.append((max(r,1e-4)*math.cos(a),max(r,1e-4)*math.sin(a),z))
    for i in range(n-1):
        for j in range(seg):
            F.append((i*seg+j,i*seg+(j+1)%seg,(i+1)*seg+(j+1)%seg,(i+1)*seg+j))
    o=mesh(name,V,F,material); o.location=loc; o.rotation_euler=rot; o.scale=scale
    if sub: 
        md=o.modifiers.new('s','SUBSURF'); md.levels=sub; md.render_levels=sub
    return o

def sphere(loc,r,material,scale=(1,1,1),rot=(0,0,0),seg=48):
    n=seg//2
    prof=[(r*math.sin(math.pi*i/n),-r*math.cos(math.pi*i/n)) for i in range(n+1)]
    return lathe('sph',prof,material,seg,loc,rot,scale)

def torus(loc,R,r,material,rot=(0,0,0),seg=72,seg2=24,scale=(1,1,1)):
    V=[];F=[]
    for i in range(seg):
        a=2*math.pi*i/seg
        for j in range(seg2):
            b=2*math.pi*j/seg2; V.append(((R+r*math.cos(b))*math.cos(a),(R+r*math.cos(b))*math.sin(a),r*math.sin(b)))
    for i in range(seg):
        for j in range(seg2):
            F.append((i*seg2+j,((i+1)%seg)*seg2+j,((i+1)%seg)*seg2+(j+1)%seg2,i*seg2+(j+1)%seg2))
    o=mesh('tor',V,F,material); o.location=loc; o.rotation_euler=rot; o.scale=scale; return o

def tube(points,r,material,seg=14,closed=False):
    """nokta listesi boyunca boru; r sayi ya da liste"""
    cu=bpy.data.curves.new('t','CURVE'); cu.dimensions='3D'; cu.bevel_depth=1.0; cu.bevel_resolution=4; cu.use_fill_caps=True
    sp=cu.splines.new('NURBS'); sp.points.add(len(points)-1); sp.use_endpoint_u=True; sp.order_u=min(4,len(points)); sp.use_cyclic_u=closed
    for i,p in enumerate(points):
        sp.points[i].co=(*p,1); sp.points[i].radius=r[i] if isinstance(r,(list,tuple)) else r
    o=bpy.data.objects.new('t',cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(material); return o

def box(loc,size,material,bevel=0.05,rot=(0,0,0),seg=4):
    x,y,z=[s/2 for s in size]
    V=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    F=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    o=mesh('box',V,F,material,smooth=True); o.location=loc; o.rotation_euler=rot
    if bevel:
        m=o.modifiers.new('b','BEVEL'); m.width=bevel; m.segments=seg; m.limit_method='NONE'
    return o

def fur(verts,normals_fn,material,length,radius,strands,seed=0,droop=0.5,jitter=0.35,k=5):
    pass

def fur_on(obj_verts,obj_faces,material,count,length,radius,droop=0.6,jitter=0.4,seed=1,k=5,mask=None,flow=None,curl=0.0):
    """ucgenlerden ornekle, kil egrileri uret"""
    rng=np.random.default_rng(seed)
    V=np.asarray(obj_verts,float); T=[]
    for f in obj_faces:
        for i in range(1,len(f)-1): T.append((f[0],f[i],f[i+1]))
    T=np.asarray(T); a,b,c=V[T[:,0]],V[T[:,1]],V[T[:,2]]
    N=np.cross(b-a,c-a); A=np.linalg.norm(N,axis=1); ok=A>1e-9; T=T[ok];a=a[ok];b=b[ok];c=c[ok];N=N[ok];A=A[ok]
    # yumusak normal
    vn=np.zeros_like(V); 
    for i in range(3): np.add.at(vn,T[:,i],N)
    vn/=np.linalg.norm(vn,axis=1,keepdims=True)+1e-9
    idx=rng.choice(len(T),size=count,p=A/A.sum())
    u=rng.random(count); v=rng.random(count); sw=u+v>1; u[sw]=1-u[sw]; v[sw]=1-v[sw]
    P=a[idx]+(b[idx]-a[idx])*u[:,None]+(c[idx]-a[idx])*v[:,None]
    n=vn[T[idx,0]]*(1-u-v)[:,None]+vn[T[idx,1]]*u[:,None]+vn[T[idx,2]]*v[:,None]
    n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    if mask is not None:
        keep=mask(P); P=P[keep]; n=n[keep]
    m=len(P); L=length*(0.6+0.7*rng.random(m))
    d=n+jitter*rng.normal(size=(m,3)); d/=np.linalg.norm(d,axis=1,keepdims=True)
    g=np.array([0,0,-1.0])
    ph=rng.random(m)*6.28
    t1=np.cross(d,g); t1/=np.linalg.norm(t1,axis=1,keepdims=True)+1e-9; t2=np.cross(d,t1)
    pts=np.zeros((m,k,3)); 
    for i in range(k):
        s=i/(k-1)
        pts[:,i]=P+d*(L*s)[:,None]+g*(droop*L*s*s)[:,None]
        if curl: pts[:,i]+=(t1*np.cos(ph+s*5)[:,None]+t2*np.sin(ph+s*5)[:,None])*(curl*L*s)[:,None]
    hc=bpy.data.hair_curves.new('fur'); hc.add_curves([k]*m)
    hc.attributes['position'].data.foreach_set('vector',pts.reshape(-1).astype(np.float32)) if 'position' in hc.attributes else None
    ra=hc.attributes.get('radius') or hc.attributes.new('radius','FLOAT','POINT')
    rr=np.tile(radius*np.linspace(1,0.35,k),m).astype(np.float32); ra.data.foreach_set('value',rr)
    hc.materials.append(material)
    o=bpy.data.objects.new('fur',hc); bpy.context.scene.collection.objects.link(o); return o

def hair_mat(name,c1,c2,rough=0.7,tip=None):
    m=mat(name,c1,rough=rough,sheen=0.3)
    n=m.node_tree.nodes; L=m.node_tree.links; b=n['Principled BSDF']
    h=n.new('ShaderNodeHairInfo'); r=n.new('ShaderNodeValToRGB')
    r.color_ramp.elements[0].color=hexc(c1); r.color_ramp.elements[1].color=hexc(c2)
    L.new(h.outputs['Random'],r.inputs[0])
    if tip:
        mx=n.new('ShaderNodeMix'); mx.data_type='RGBA'
        L.new(h.outputs['Intercept'],mx.inputs[0]); L.new(r.outputs[0],mx.inputs[6]); mx.inputs[7].default_value=hexc(tip)
        L.new(mx.outputs[2],b.inputs['Base Color'])
    else: L.new(r.outputs[0],b.inputs['Base Color'])
    return m

def render(name):
    s=bpy.context.scene; s.render.filepath=os.path.join(OUT,name+'.png'); bpy.ops.render.render(write_still=True); return s.render.filepath
