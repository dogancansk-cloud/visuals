import numpy as np,math
class Geo:
    """üçgen toplayıcı: yerel çerçeve (u boyunca giriş->mihrap, v yana), y yukarı"""
    def __init__(s): s.V=[];s.I=[];s.C=[];s.n=0;s.f=(0,0,0,1,0);s.src=0
    def frame(s,x,z,y,a): s.f=(x,z,y,math.cos(a),math.sin(a))
    def w(s,P): P=np.asarray(P,float);x,z,y,c,q=s.f;return np.c_[x+P[:,0]*c-P[:,2]*q,y+P[:,1],z+P[:,0]*q+P[:,2]*c]
    def add(s,P,T,col): 
        W=s.w(P);s.V.append(W);s.I.append(np.asarray(T,int)+s.n);s.C.append(np.repeat([list(col)+[s.src]],len(W),0));s.n+=len(W)
    def box(s,u0,u1,y0,y1,v0,v1,col,top=None):
        P=[(u,y,v) for y in(y0,y1) for u,v in((u0,v0),(u1,v0),(u1,v1),(u0,v1))]
        s.add(P,[(0,4,1),(1,4,5),(1,5,2),(2,5,6),(2,6,3),(3,6,7),(3,7,0),(0,7,4)],col);s.add(P[4:],[(0,2,1),(0,3,2)],top or col)
    def ring(s,u,v,prof,seg,col,a0=0,a1=2*math.pi,off=0):
        """dönel yüzey: prof=[(r,y)...]"""
        full=abs(a1-a0-2*math.pi)<1e-6;m=seg if full else seg+1;P=[];T=[]
        for r,y in prof:
            for i in range(m): a=a0+(a1-a0)*i/seg+off;P.append((u+r*math.cos(a),y,v+r*math.sin(a)))
        for j in range(len(prof)-1):
            for i in range(seg):
                a,b=j*m+i,j*m+(i+1)%m;c,d=a+m,b+m
                if prof[j][0]>1e-6: T.append((a,c,b))
                if prof[j+1][0]>1e-6: T.append((b,c,d))
        s.add(P,T,col)
    def dome(s,u,v,y,r,col,seg=None,sy=1.,a0=0,a1=2*math.pi):
        seg=seg or (18 if r>7 else 12 if r>3 else 8);k=5 if r>7 else 4 if r>3 else 3
        s.ring(u,v,[(r*math.cos(t),y+r*sy*math.sin(t)) for t in np.linspace(0,math.pi/2,k+1)],max(3,round(seg*(a1-a0)/(2*math.pi))),col,a0,a1)
    def cyl(s,u,v,r,y0,y1,col,seg=12,cap=None):
        s.ring(u,v,[(r,y0),(r,y1)],seg,col)
        if cap: s.ring(u,v,[(r,y1),(0,y1)],seg,cap)
    def hip(s,u0,u1,v0,v1,y,rise,col,e=.7):
        u0-=e;u1+=e;v0-=e;v1+=e;w=min(u1-u0,v1-v0)/2
        if u1-u0>v1-v0: A,B=(u0+w,y+rise,(v0+v1)/2),(u1-w,y+rise,(v0+v1)/2)
        else: A,B=((u0+u1)/2,y+rise,v0+w),((u0+u1)/2,y+rise,v1-w)
        P=[(u0,y,v0),(u1,y,v0),(u1,y,v1),(u0,y,v1),A,B]
        T=[(0,4,1),(1,4,5),(1,5,2),(2,5,3),(3,5,4),(3,4,0)] if u1-u0>v1-v0 else [(0,4,1),(1,5,2),(1,4,5),(2,5,3),(3,5,4),(3,4,0)]
        s.add(P,T+[(0,1,2),(0,2,3)],col)
    def gable(s,u0,u1,v0,v1,y,rise,col,wall):
        m=(v0+v1)/2;e=.6;s.add([(u0-e,y,v0-e),(u1+e,y,v0-e),(u1+e,y+rise,m),(u0-e,y+rise,m),(u1+e,y,v1+e),(u0-e,y,v1+e)],[(0,3,1),(1,3,2),(2,3,4),(4,3,5)],col)
        for u in(u0,u1): s.add([(u,y,v0),(u,y,v1),(u,y+rise,m)],[(0,1,2),(0,2,1)],wall)
    def bands(s,u0,u1,v0,v1,rows,col,sp=3.6,ww=1.2,out=.05):
        """pencere sıraları: duvardan 5 cm dışarıda koyu dörtgenler"""
        for (y0,y1) in rows:
            for ax in range(4):
                L=(u1-u0) if ax<2 else (v1-v0);n=max(1,int(L/sp))
                for i in range(n):
                    t=(i+.5)*L/n
                    if ax<2: v=v0-out if ax==0 else v1+out;P=[(u0+t-ww/2,y0,v),(u0+t+ww/2,y0,v),(u0+t+ww/2,y1,v),(u0+t-ww/2,y1,v)];T=[(0,2,1),(0,3,2)] if ax==0 else [(0,1,2),(0,2,3)]
                    else: u=u0-out if ax==2 else u1+out;P=[(u,y0,v0+t-ww/2),(u,y0,v0+t+ww/2),(u,y1,v0+t+ww/2),(u,y1,v0+t-ww/2)];T=[(0,1,2),(0,2,3)] if ax==2 else [(0,2,1),(0,3,2)]
                    s.add(P,T,col)
STONE=(224,212,186);STONE2=(206,192,164);LEAD=(122,140,160);LEAD2=(136,153,171);TILE=(176,108,80);TILE2=(162,98,74);WHITE=(238,230,212);BRICK=(186,110,80);WIN=(74,78,88);WOOD=(136,94,62);GOLD=(214,170,70);ROCK=(150,142,128)
def minaret(g,u,v,H,r,col=STONE,balc=1,cap=LEAD):
    g.box(u-r*1.45,u+r*1.45,-3,H*.2,v-r*1.45,v+r*1.45,col);g.ring(u,v,[(r*1.4,H*.2),(r,H*.27),(r*.92,H*.74)],10,col)
    ys=[H*.74-i*H*.17 for i in range(balc)]
    for y in ys: g.ring(u,v,[(r*.95,y-1.4),(r*1.75,y),(r*1.75,y+1.0),(r*.9,y+1.0)],10,col)
    g.ring(u,v,[(r*.74,H*.74+.5),(r*.72,H*.83)],10,col);g.ring(u,v,[(r*1.0,H*.83),(0,H)],10,cap)
def portico(g,u,w,h,n,sgn=-1,dep=4.6):
    """son cemaat yeri: n kubbecik"""
    b=w/n;g.box(u-dep,u,h-1.1,h,-w/2,w/2,STONE,LEAD2)
    for i in range(n+1): v=-w/2+b*i;g.cyl(u-dep+.4,min(w/2-.4,max(-w/2+.4,v)),.32,-2,h-1.1,WHITE,6)
    for i in range(n): g.dome(u-dep/2,-w/2+b*(i+.5),h,min(b,dep)*.43,LEAD,8,.8)
def court(g,u1,w,L,h):
    u0=u1-L;t=4.8;P=WHITE
    for a in ((u0,u0+t,-w/2,w/2),(u0+t,u1,-w/2,-w/2+t),(u0+t,u1,w/2-t,w/2)): 
        g.box(a[0],a[1],h-1,h,a[2],a[3],STONE,LEAD2)
    g.box(u0-.5,u0,-3,h,-w/2,w/2,STONE);g.box(u0,u1,-3,h,-w/2-.5,-w/2,STONE);g.box(u0,u1,-3,h,w/2,w/2+.5,STONE);g.bands(u0-.5,u1,-w/2-.5,w/2+.5,[(1,3)],WIN,4.8,1.3)
    g.box(u0-1,u0+.6,-3,h+2.2,-2.6,2.6,WHITE,LEAD)
    n=max(3,round(w/t));b=w/n
    for i in range(n): g.dome(u0+t/2,-w/2+b*(i+.5),h,2.0,LEAD,8,.8)
    m=max(2,round((L-t)/t));bb=(L-t)/m
    for i in range(m):
        for v in(-w/2+t/2,w/2-t/2): g.dome(u0+t+bb*(i+.5),v,h,2.0,LEAD,8,.8)
    for i in range(1,n): g.cyl(u0+t,-w/2+b*i,.3,-1,h-1,WHITE,6)
    for i in range(m+1):
        for v in(-w/2+t,w/2-t): g.cyl(u0+t+bb*i-.3,v,.3,-1,h-1,WHITE,6)
    g.cyl((u0+t+u1)/2,0,2.4,-1,3.2,WHITE,8,LEAD);g.ring((u0+t+u1)/2,0,[(3.3,3.2),(0,5.2)],8,LEAD)
def mosque(g,ty,d,mn):
    w=d['w'];h=d['h'];r=d.get('r',5)
    if ty=='M':
        l=d['l'];rub=(210,192,160);g.box(-l/2,l/2,-3,h,-w/2,w/2,rub);g.bands(-l/2,l/2,-w/2,w/2,[(1.2,2.9)]+([(h-1.7,h-.7)] if h>6 else []),WIN,3.3,1.0);g.hip(-l/2,l/2,-w/2,w/2,h,min(w,l)*.28,TILE);g.box(-l/2-3.2,-l/2,-3,h*.62,-w/2,w/2,WOOD);g.hip(-l/2-3.2,-l/2,-w/2,w/2,h*.62,1.1,TILE2,.4)
        for i in range(mn): minaret(g,-l/2+1.2,w/2+1.2,h*2.9+4,1.05,STONE)
        return
    l=w
    if ty=='S':
        half=d['half'];q=w/2;g.box(-q,q,-3,h,-q,q,STONE,LEAD2);g.bands(-q,q,-q,q,[(1.5,3.8),(h*.45,h*.62),(h*.74,h*.88)],WIN,3.7,1.3)
        k=r*1.18;y1=h+r*.62;g.box(-k,k,h,y1,-k,k,STONE,LEAD2)
        ds={0:[],1:[0],2:[0,2],3:[0,1,3],4:[0,1,2,3]}[half]
        for i in ds: a=i*math.pi/2;g.dome(k*.98*math.cos(a),k*.98*math.sin(a),h,min(r*.98,q-k*.55),LEAD,16,.62/.98*1.0,a-math.pi/2,a+math.pi/2)
        for a in range(4): t=math.pi/4+a*math.pi/2;c=(k+q)/2;g.dome(c*(1 if math.cos(t)>0 else -1),c*(1 if math.sin(t)>0 else -1),h,max(1.6,(q-k)*.46),LEAD,10,.8)
        g.ring(0,0,[(r*1.06,y1),(r*1.06,y1+r*.36)],20,STONE2);g.dome(0,0,y1+r*.36,r,LEAD,20,.86);top=y1+r*1.22
    elif ty=='D':
        q=w/2;Q=r*1.13;g.box(-q if not d.get('nave') else -Q-1,q if not d.get('nave') else Q+1,-3,h*.62 if d.get('nave') else h,-q-(8 if d.get('nave') else 0),q+(8 if d.get('nave') else 0),STONE,LEAD2)
        Qk=min(q,Q);g.box(-Qk,Qk,-3,h,-Qk,Qk,STONE,LEAD2);g.bands(-Qk,Qk,-Qk,Qk,[(1.3,3.3),(h*.5,h*.66),(h*.78,h*.9)],WIN,3.6,1.2)
        g.ring(0,0,[(r*1.07,h),(r*1.05,h+r*.34)],8 if r<7 else 16,STONE2);g.dome(0,0,h+r*.34,r,LEAD,18 if r>7 else 14,.88);q=max(q,Qk);l=2*q;top=h+r*1.22
    elif ty in('X','X1','X2','X6'):
        l=d['l'];q=l/2;br=(204,150,118);g.box(-q,q,-3,h*.72,-w/2,w/2,br,TILE2);g.box(-q*.62,q*.62,0,h,-w*.3,w*.3,br,TILE2);g.bands(-q,q,-w/2,w/2,[(1.5,3.6),(h*.45,h*.6)],WIN,3.4,1.1)
        C={'X':[(0,0,r),(-q*.62,-w*.26,r*.5),(-q*.62,w*.26,r*.5)],'X1':[(0,0,r)],'X2':[(0,-w*.25,r*.98),(0,w*.25,r*.98)] if w>l else [(-l*.25,0,r*.98),(l*.25,0,r*.98)],'X6':[(u,v,r) for u in(-l*.24,l*.24) for v in(-w*.32,0,w*.32)]}[ty]
        for u,v,R in C: y=h if abs(u)<q*.6 and abs(v)<w*.29+.1 or ty in('X2','X6') else h*.72;(g.box(u-R*1.1,u+R*1.1,h*.7,h,v-R*1.1,v+R*1.1,br,LEAD2) if ty in('X2','X6') else None);g.ring(u,v,[(R*1.05,y),(R*1.05,y+R*.62)],8 if R<5 else 12,br);g.dome(u,v,y+R*.62,R*1.04,LEAD if ty!='X' else (150,110,90) if False else LEAD,12,.75)
        if ty=='X': [g.ring(q,v,[(a,-3),(a,h*.66),(0,h*.66+a*.5)],6,br,-math.pi/2,math.pi/2) for v,a in((0,w*.14),(-w*.32,w*.09),(w*.32,w*.09))]
        top=h+r*1.5
    q=l/2;n=5 if w>19 else 3
    if ty in('S','D','X2','X6'): portico(g,-q,w if ty!='D' or not d.get('nave') else 2*(r*1.13),h*.52,n)
    if d.get('court')==1: court(g,-q-4.6,max(w,18),w*.95+4,h*.46)
    H=max(top*1.75,h*2.4);H=min(H,62)
    for i in range(mn): minaret(g,-q+1.6,(w/2+1.9)*(1 if i==0 else -1),H,1.45 if H>38 else 1.2,STONE,2 if H>48 else 1)
