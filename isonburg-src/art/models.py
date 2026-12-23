from iso import *
G=lambda: M('glass',m_flat,.3,em='#ffd267')
DOOR=lambda: M('timber',planksV(1.5),.2)
TIM=lambda b=0: M('timber',m_soft,b)
def win(face,x,y,z,w=.12,h=3.2):
    """duvara pencere: çerçeve + cam. face 'L' (+y duvarı) ya da 'R' (+x duvarı)"""
    if face=='L': return [Box(x-w/2-.03,y,x+w/2+.03,y+.02,z-.8,z+h+.8,TIM()),Box(x-w/2,y,x+w/2,y+.035,z,z+h,G())]
    return [Box(x,y-w/2-.03,x+.02,y+w/2+.03,z-.8,z+h+.8,TIM()),Box(x,y-w/2,x+.035,y+w/2,z,z+h,G())]
def door(face,x,y,w=.16,h=7,z=0):
    if face=='L': return [Box(x-w/2-.03,y,x+w/2+.03,y+.02,z,z+h+1,TIM(-.3)),Box(x-w/2,y,x+w/2,y+.035,z,z+h,DOOR())]
    return [Box(x,y-w/2-.03,x+.02,y+w/2+.03,z,z+h+1,TIM(-.3)),Box(x,y-w/2,x+.035,y+w/2,z,z+h,DOOR())]
def frame(x0,y0,x1,y1,z0,z1,braces=True):
    t=.045; o=.015; T_=TIM(.2); P=[]
    for x in (x0,x1-t): P.append(Box(x,y1-.01,x+t,y1+o,z0,z1,T_))
    for y in (y0,y1-t): P.append(Box(x1-.01,y,x1+o,y+t,z0,z1,T_))
    for z in (z0,z1-1.3): P+= [Box(x0,y1-.01,x1,y1+o,z,z+1.3,T_),Box(x1-.01,y0,x1+o,y1,z,z+1.3,T_)]
    return P
def barrel(x,y,r=.07,h=5): return [Cyl(x,y,r,0,h,M('wood',planksV(1.2),0),M('wood',m_flat,-1)),Cyl(x,y,r+.008,1,1.8,M('iron')),Cyl(x,y,r+.008,h-1.8,h-1,M('iron'))]
def crate(x,y,s=.13,h=4.5): return [Box(x,y,x+s,y+s,0,h,M('wood',planksH(1.5),.2),M('wood',planksV(1.5),.4))]
def sack(x,y,r=.065,h=4.5): return [Ball(x,y,h*.45,r,h*.6,M('thatch2',m_soft,.6)),Ball(x,y,h*.95,r*.45,1.0,M('thatch2',m_soft,-.3))]
def logpile(x,y,n=3,l=.3,ax='y'):
    P=[]; r=.045; k=0
    for row in range(n):
        for i in range(n-row):
            o=(i+row*.5)*r*2.05; z=row*1.65
            if ax=='y': P.append(Box(x+o,y,x+o+r*1.7,y+l,z,z+1.7,M('birch' if 0 else 'thatch2',m_soft,-.2),M('bark',planksV(5),.4),M('bark',planksV(5),.2)))
            else: P.append(Box(x,y+o,x+l,y+o+r*1.7,z,z+1.7,M('bark',planksV(5),.4),M('bark',planksV(5),.5),M('thatch2',m_soft,-.2)))
    return P
def smokeless(): return []

S={}   # ad -> (parçalar, sınırlar, ayarlar)
def add(name,prims,b=(-24,34,-40,20),**k): S[name]=(prims,b,k)

# ---------- EVLER ----------
def house(axis,th,side):
    x0,y0,x1,y1=.13,.13,.87,.87; h=10
    P=[Box(x0-.02,y0-.02,x1+.02,y1+.02,0,1.6,M('stone',rubble,-.3)),Box(x0,y0,x1,y1,1,h,M('plaster',m_plaster,.1))]
    P+=frame(x0,y0,x1,y1,1.6,h)
    roof=M(th,thatchm,.3); end=M('plaster',m_plaster,-.2)
    if axis=='x':
        P+=[Gable(x0-.07,y0-.10,x1+.07,y1+.10,h-1.6,15,'x',roof,end,3)]
        P+=door('R',x1,.5)+win('L',.33,y1,4)+win('L',.67,y1,4)
        P+=[Box(x1-.01,.47,x1+.02,.53,h,h+10,TIM(.2))]
    else:
        P+=[Gable(x0-.10,y0-.07,x1+.10,y1+.07,h-1.6,15,'y',roof,end,3)]
        P+=door('L',.5,y1)+win('R',x1,.33,4)+win('R',x1,.67,4)
        P+=[Box(.47,y1-.01,.53,y1+.02,h,h+10,TIM(.2))]
    cx,cy=(.3,.32) if side else (.68,.3)
    P+=[Box(cx-.06,cy-.06,cx+.06,cy+.06,8,h+16,M('stone',rubble,.2),M('dark'))]
    return P
add('house0',house('x','thatch',0)+barrel(.95,.25,.05,4))
add('house1',house('y','thatch',1)+sack(.22,.95,.05,3.5))
add('house2',house('x','thatch2',1)+crate(.2,.89,.1,3.5))
def house2(axis,roofr,side):
    """büyümüş ev: taş alt kat, ahşap üst kat, kiremit çatı"""
    x0,y0,x1,y1=.12,.12,.88,.88; h1=9; h=18
    P=[Box(x0,y0,x1,y1,0,h1,M('stone',brick(4.5,3),.3))]
    e=.05
    P+=[Box(x0-e,y0-e,x1+e,y1+e,h1,h1+1.5,TIM(.3)),Box(x0-e,y0-e,x1+e,y1+e,h1+1.5,h,M('plaster',m_plaster,.2))]
    P+=frame(x0-e,y0-e,x1+e,y1+e,h1+1.5,h)
    X1=x1+e; Y1=y1+e
    for k in (.33,.67): P+=[Box(k-.02,Y1-.01,k+.02,Y1+.015,h1,h,TIM(.2)),Box(X1-.01,k-.02,X1+.015,k+.02,h1,h,TIM(.2))]
    roof=M(roofr,shingle(),.2); end=M('plaster',m_plaster,0)
    if axis=='x':
        P+=[Gable(x0-.12,y0-.14,x1+.12,y1+.14,h-1.4,16,'x',roof,end,2.6)]+door('R',x1,.5,.18,7)+win('L',.5,y1,3,.16)+win('L',.5,Y1,h1+3.6,.12)+win('R',X1,.5,h1+3.6,.12)+win('R',X1+.0,.5,h+4,.09,3)
        P+=win('L',.2,Y1,h1+3.6,.1)+win('L',.8,Y1,h1+3.6,.1)
    else:
        P+=[Gable(x0-.14,y0-.12,x1+.14,y1+.12,h-1.4,16,'y',roof,end,2.6)]+door('L',.5,y1,.18,7)+win('R',x1,.5,3,.16)+win('R',X1,.5,h1+3.6,.12)+win('L',.5,Y1,h1+3.6,.12)+win('L',.5,Y1,h+4,.09,3)
        P+=win('R',X1,.2,h1+3.6,.1)+win('R',X1,.8,h1+3.6,.1)
    cx,cy=(.28,.3) if side else (.7,.28)
    P+=[Box(cx-.07,cy-.07,cx+.07,cy+.07,h,h+18,M('red',brick(3,2),-.1),M('dark'))]
    return P
B2=(-26,52,-50,21)
add('big0',house2('x','red',0),B2); add('big1',house2('y','slate',1),B2); add('big2',house2('y','red',1)+barrel(.95,.93,.05,4),B2)

# ---------- ÜRETİM ----------
add('well',[Cyl(.5,.5,.27,0,5,M('stone',brick(3.5,2.5),.2),M('stone',m_soft,.8)),Cyl(.5,.5,.19,4.4,5.05,M('water',m_soft,0),M('water',m_soft,.4)),
  Box(.2,.47,.25,.53,0,18,TIM(.6)),Box(.75,.47,.80,.53,0,18,TIM(.6)),Box(.22,.485,.78,.515,13.5,14.8,TIM(1)),
  Box(.49,.49,.51,.51,8,14,M('thatch2',m_flat,0)),Cyl(.5,.5,.06,6,9,M('wood',planksV(1.2),.3),M('water',m_flat,1)),
  Gable(.1,.24,.9,.76,17,8,'x',M('red',shingle(2.6,2.2),.1),M('wood',planksV(2),0),2)])
def hut(x0,y0,x1,y1,h,wall,roof,axis,rh=11,ov=.07):
    return [Box(x0,y0,x1,y1,0,h,wall),Gable(x0-ov,y0-ov,x1+ov,y1+ov,h-1.3,rh,axis,roof,wall,2.4)]
add('wood',hut(.08,.08,.66,.66,9,M('wood',logs,.2),M('darkroof',shingle(3,2.6),.1),'x')+door('R',.66,.37,.15,6.5)+win('L',.36,.66,3.6,.12)
  +logpile(.1,.74,3,.22,'y')+[Cyl(.82,.78,.075,0,3,M('bark',m_soft,.2),M('thatch2',m_soft,.6)),Box(.815,.77,.835,.79,3,8.5,TIM(1)),Box(.79,.765,.86,.795,6.3,8.4,M('iron',m_flat,1.2))]
  +logpile(.76,.2,2,.3,'y'))
def rowsfield(ramp,h,bias=0,soil='soil',gap=True,tex=strawm):
    P=[Box(0.03,0.03,1.97,1.97,-1,.5,M(soil,m_soft,.3),M(soil,lambda u,v,s:(vnoise(u*.3,v*.3,s)-.5)*1.2-((v%3.2)<.6)*.8,.2))]
    if h>0:
        for i in range(8):
            y=.12+i*.235; P.append(Box(.1,y,1.9,y+.13,0,h,M(ramp,tex,bias),M(ramp,lambda u,v,s:(hsh(u*D,v*D,s)-.5)*2.4+.4,bias)))
    for x,y in ((.03,.03),(1.93,.03),(.03,1.93),(1.93,1.93)): P.append(Box(x,y,x+.05,y+.05,0,5,TIM(1)))
    return P
FB=(-34,40,-14,36)
FK=dict(zmin=-3)
add('field0',rowsfield('sprout',0),FB,**FK); add('field1',rowsfield('sprout',1.6,-.3),FB,**FK); add('field2',rowsfield('sprout',3.6,.2),FB,**FK); add('field3',rowsfield('wheat',5.2,.1),FB,**FK)
add('field_dry',rowsfield('dry',2.4,-.4,'dry'),FB,**FK)
def crop_top(u,v,s):
    x=u/16-1; y=v/16-1; r=np.hypot(x,y); a=np.arctan2(y,x)
    ring=(np.abs(r-.72)<.09)|(np.abs(r-.4)<.07)|(r<.13)|((np.abs(np.sin(a*3))<.16)&(r>.4)&(r<.72))
    return np.where(ring,-1.9,.5)+(hsh(u*D,v*D,s)-.5)*1.4
add('field_circle',[Box(.05,.05,1.95,1.95,-1,3.4,M('wheat',strawm,-.4),M('wheat',crop_top,.1))]+[Box(x,y,x+.05,y+.05,0,5,TIM(1)) for x,y in ((.03,.03),(1.93,.03),(.03,1.93),(1.93,1.93))],FB,**FK)
ST=lambda b=0:M('sandstone',brick(6,4,.9,1.0),b)
add('quarry',[Ball(.3,.34,1,.34,8,M('stone',rocky,-.2)),Ball(.62,.24,0,.24,6,M('stone',rocky,0)),
  Box(.46,.5,.68,.72,0,5,ST(.4)),Box(.70,.52,.88,.70,0,4.5,ST(.2)),Box(.52,.56,.70,.72,5,9.5,ST(.5)),Box(.2,.72,.36,.88,0,4.5,ST(.3)),Box(.40,.80,.54,.92,0,3.5,ST(.5)),
  Box(.84,.20,.89,.25,0,24,TIM(.8)),Box(.46,.205,.98,.245,22,23.6,TIM(1)),Box(.52,.22,.53,.235,13,22,M('thatch2')),Box(.46,.16,.59,.29,9,13,ST(.7)),
  Box(.72,.21,.88,.24,15,16.4,TIM(.6)),Box(.12,.62,.14,.64,0,9,TIM(1.2)),Box(.06,.615,.20,.645,8,9.3,M('iron',m_flat,1))])
add('fisher',hut(.08,.08,.62,.60,8,M('oldwood',planksV(2.4),.1),M('slate',shingle(3,2.4),.2),'x',10)+door('R',.62,.34,.14,6.3)+win('L',.34,.60,3.2,.11)
  +[Box(.74,.12,.77,.15,0,12,TIM(1)),Box(.74,.70,.77,.73,0,12,TIM(1)),Box(.745,.12,.765,.73,11,12,TIM(1.2))]
  +[p for i in range(5) for p in [Box(.745,.22+i*.1,.765,.265+i*.1,6.2,11,M('slate',m_soft,1.3)),Box(.742,.23+i*.1,.768,.255+i*.1,5.2,6.2,M('slate',m_soft,.2))]]
  +barrel(.2,.76,.07,5)+[Ball(.46,.82,.4,.15,2.4,M('thatch2',lambda u,v,s:-1.0*(((u+v)%2.0<.6)|((u-v)%2.0<.6))*1.6,.2)),Ball(.4,.84,2.2,.05,2,M('cloth_r',m_soft,.6))])
# ---------- TİCARET ----------
def stall(x,y,ra,good):
    P=[Box(x,y,x+.5,y+.34,0,5,M('wood',planksV(2.4),.2),M('wood',planksH(2.4),.5))]
    for px,py in ((x-.02,y-.06),(x+.49,y-.06),(x-.02,y+.36),(x+.49,y+.36)): P.append(Box(px,py,px+.035,py+.035,0,14 if py<y+.1 else 11.5,TIM(.8)))
    P.append(Gable(x-.07,y-.16,x+.57,y+.46,11.2,6.5,'x',M(ra,stripes(),.4,alt='cloth_w',altw=3.2),M(ra,m_flat,.2),2))
    for i,c in enumerate(good): P.append(Ball(x+.08+i*.115,y+.27,5.6,.05,2,M(c,m_soft,.9)))
    return P
cob=M('sandstone',lambda u,v,s: rubble(u,v,s)*.7,-.9); 
add('market',[Box(.02,.02,1.98,1.98,-1.5,.4,M('sandstone',m_soft,-1),M('sandstone',lambda u,v,s: rubble(u,v,s)*.62,-.55))]
  +stall(.22,.30,'cloth_r',['cap','cloth_y','green','cap'])+stall(1.15,.30,'cloth_b',['wheat','wheat','thatch','wheat'])+stall(.30,1.22,'cloth_y',['slate','slate','water','slate'])
  +crate(1.28,1.18,.16,5)+crate(1.46,1.22,.14,4)+crate(1.33,1.38,.13,3.5)+barrel(1.6,1.5,.08,6)+sack(1.18,1.55)+sack(1.3,1.62)
  +[Cyl(1.02,1.02,.035,0,17,TIM(1)),Ball(1.02,1.02,18.6,.055,2,M('fire',m_flat,1,em='#ffe08a')),Box(.99,.99,1.05,1.05,16.6,17.2,M('iron'))],(-36,46,-30,37),zmin=-3)
add('store',[Box(.08,.08,.92,.92,0,1.6,M('stone',rubble,-.2))]+[Box(.1,.1,.9,.9,1,12,M('wood',planksV(3),.1))]+frame(.1,.1,.9,.9,1.6,12)
  +[Gable(.02,.0,.98,1.0,10.6,13,'x',M('darkroof',shingle(3.6,3),.2),M('wood',planksV(3),0),2.6),Box(.89,.32,.915,.68,1.6,10,DOOR()),Box(.9,.48,.93,.52,1.6,10,TIM(.8)),Box(.9,.3,.93,.70,5.4,6.4,TIM(1)),
    Box(.9,.42,.93,.58,14,18.5,M('dark'))]+win('L',.3,.9,5,.13)+win('L',.7,.9,5,.13)+sack(1.0,.2,.06,4)+crate(.42,.93,.12,4),(-26,38,-34,21))
# ---------- SAVUNMA ----------
def merlons(x0,y0,x1,y1,z,h,w,mat,n):
    P=[]; 
    for i in range(n):
        t=i/(n-1)
        for (x,y) in ((x0+(x1-w-x0)*t,y1-w),(x1-w,y0+(y1-w-y0)*t),(x0+(x1-w-x0)*t,y0),(x0,y0+(y1-w-y0)*t)): P.append(Box(x,y,x+w,y+w,z,z+h,mat))
    return P
SB=lambda b=0:M('stone',brick(5,3.2),b)
add('tower',[Box(.12,.12,.88,.88,0,3.5,SB(-.1)),Box(.17,.17,.83,.83,3,32,SB(.25)),Box(.09,.09,.91,.91,31,33.5,M('stone',m_soft,.6)),Box(.09,.09,.91,.91,33.5,37,SB(.4),M('wood',planksH(2.4),-.4))]
  +merlons(.09,.09,.91,.91,37,3.6,.16,SB(.6),3)+door('L',.5,.83,.17,8)+[Box(.45,.82,.5,.85,17,23,M('dark',m_flat,0,em='#ffb347')),Box(.82,.5,.85,.55,13,19,M('dark',m_flat,0,em='#ffb347')),Box(.82,.48,.85,.53,24,28,M('dark',m_flat,0,em='#ffb347')),
    Cyl(.5,.5,.02,37,56,TIM(1)),Box(.52,.49,.80,.51,49,55,M('cloth_r',m_soft,-.6)),Ball(.5,.5,56.5,.03,1,M('gold',m_flat,1))],(-24,46,-64,20))
def wallseg(mask):
    c0,c1=.30,.70; h=11.5; P=[]; w=SB(.25); t=M('stone',planksV(4),.5); mm=SB(.55)
    X=mask&5; Y=mask&10
    if mask==0: X=0; Y=0
    def segx(a,b): P.append(Box(a,c0,b,c1,0,h,w,t))
    def segy(a,b): P.append(Box(c0,a,c1,b,0,h,w,t))
    ctr=not((X and not Y) or (Y and not X))
    if X: segx(0 if mask&4 else c0-.02,1 if mask&1 else c1+.02)
    if Y: segy(0 if mask&8 else c0-.02,1 if mask&2 else c1+.02)
    ml,mw,mh=.185,.10,3.6
    for i in range(3):
        q=.075+i/3.
        if X and (q>=c0-.06 or mask&4) and (q+ml<=c1+.06 or mask&1) and not(ctr and i==1): P.extend([Box(q,c0,q+ml,c0+mw,h,h+mh,mm),Box(q,c1-mw,q+ml,c1,h,h+mh,mm)])
        if Y and (q>=c0-.06 or mask&8) and (q+ml<=c1+.06 or mask&2) and not(ctr and i==1): P.extend([Box(c0,q,c0+mw,q+ml,h,h+mh,mm),Box(c1-mw,q,c1,q+ml,h,h+mh,mm)])
    if ctr:
        a,b=.22,.78; H=h+3.5; P.append(Box(a,a,b,b,0,H,SB(.35),M('stone',planksH(4),.5)))
        for x in (a,b-.17):
            for y in (a,b-.17): P.append(Box(x,y,x+.17,y+.17,H,H+3.4,mm))
    return P
for k in range(16): add('wall%d'%k,wallseg(k),(-20,30,-24,19))
# ---------- YOL: 16 bağlantı biçimi, yerde düz taş döşeme ----------
def cobble(u,v,s):
    r=np.floor(v/2.6); bw=3.0+hsh(r,5,s)*1.6; uu=u+hsh(r,1,s)*5; c=np.floor(uu/bw)
    jit=(vnoise(u*.7,v*.7,s)-.5)*1.1
    m=(((v+jit)%2.6)<.55)|(((uu+jit)%bw)<.55)
    return np.where(m,-1.9,(hsh(c,r,s)-.5)*2.3+(vnoise(u,v,s+2)-.5)*.5)
def roadseg(mask):
    c0,c1=.2,.8; g=.045; e=M('soil',m_soft,-.2); t=M('oldwood',cobble,.75); P=[]
    def part(x0,y0,x1,y1,gx,gy):
        P.append(Box(x0-gx,y0-gy,x1+gx,y1+gy,-1,.12,e,e)); P.append(Box(x0,y0,x1,y1,-1,.3,e,t))
    part(c0,c0,c1,c1,g,g)
    if mask&1: part(c1-.02,c0,1.0,c1,0,g)
    if mask&4: part(0.0,c0,c0+.02,c1,0,g)
    if mask&2: part(c0,c1-.02,c1,1.0,g,0)
    if mask&8: part(c0,0.0,c1,c0+.02,g,0)
    return P
for k in range(16): add('road%d'%k,roadseg(k),(-18,18,-2,19),shadow=False,selfshadow=False,edge=False,outline=None)
def gate(ax):
    P=[]; h=13
    if ax=='x':
        for x in (0,.76): P+=[Box(x,.22,x+.24,.78,0,h+5,SB(.3),M('stone',m_soft,.7))]+[Box(a,b,a+.09,b+.12,h+5,h+7.6,SB(.6)) for a in (x,x+.15) for b in (.22,.66)]
        P+=[Box(.2,.27,.8,.73,h-2,h+3,SB(.2),M('stone',m_soft,.6)),Box(.24,.44,.76,.52,0,h-2,M('wood',planksV(2.6),.1)),Box(.24,.52,.76,.53,3,4.2,M('iron')),Box(.24,.52,.76,.53,7.5,8.7,M('iron')),Box(.36,.735,.64,.75,h-1.5,h+2,M('cloth_r',m_soft,-.4))]
    else:
        for y in (0,.76): P+=[Box(.22,y,.78,y+.24,0,h+5,SB(.3),M('stone',m_soft,.7))]+[Box(a,b,a+.12,b+.09,h+5,h+7.6,SB(.6)) for b in (y,y+.15) for a in (.22,.66)]
        P+=[Box(.27,.2,.73,.8,h-2,h+3,SB(.2),M('stone',m_soft,.6)),Box(.44,.24,.52,.76,0,h-2,M('wood',planksV(2.6),.1)),Box(.52,.24,.53,.76,3,4.2,M('iron')),Box(.52,.24,.53,.76,7.5,8.7,M('iron')),Box(.735,.36,.75,.64,h-1.5,h+2,M('cloth_r',m_soft,-.4))]
    return P
add('gate0',gate('x'),(-20,34,-30,19)); add('gate1',gate('y'),(-20,34,-30,19))
add('barracks',[Box(.08,.08,1.12,.92,0,2,M('stone',rubble,-.1)),Box(.1,.1,1.1,.9,1,12,M('stone',brick(5,3),.1))]+frame(.1,.1,1.1,.9,8,12)
  +[Gable(.02,.0,1.18,1.0,10.6,13,'x',M('slate',shingle(3.4,2.8),.1),M('wood',planksV(3),0),2.6)]+door('L',.6,.9,.2,8)+win('L',.28,.9,4.4,.12)+win('L',.92,.9,4.4,.12)+win('R',1.1,.5,4.4,.14)
  +[Box(1.14,.46,1.16,.54,15,21,M('cloth_r',m_soft,0)),
    Cyl(1.55,.45,.025,0,11,TIM(.8)),Box(1.42,.44,1.68,.46,7.5,8.7,TIM(.8)),Ball(1.55,.45,6.5,.085,3.6,M('thatch',strawm,.3)),Ball(1.55,.45,12,.055,2.2,M('thatch2',m_soft,.4)),
    Cyl(1.62,1.5,.026,0,26,TIM(1)),Box(1.645,1.49,1.95,1.51,17,25,M('cloth_r',m_soft,-.6)),Ball(1.62,1.5,26.8,.04,1.2,M('gold',m_flat,1)),
    Box(.3,1.42,.9,1.46,0,7,TIM(.6)),Box(.28,1.40,.92,1.48,6,7,TIM(1)),Box(.38,1.47,.4,1.5,0,14,TIM(1.2)),Box(.375,1.465,.405,1.505,14,17,M('iron',m_flat,1.5)),Box(.55,1.47,.57,1.5,0,14,TIM(1.2)),Box(.545,1.465,.575,1.505,14,17,M('iron',m_flat,1.5)),
    Box(.68,1.465,.86,1.485,1.2,6.4,M('cloth_b',m_soft,.6)),Box(.75,1.48,.79,1.49,1.6,6,M('gold')),
    Cyl(1.12,1.55,.11,0,2,M('stone',rocky,0)),Cone(1.12,1.55,.075,1.5,7,M('fire',m_soft,1,em='#ffc24a'),.3,3)],(-36,48,-34,37))
# ---------- İNŞAAT / YIKINTI ----------
add('rubble',[Box(.2,.3,.42,.44,0,3,SB(0)),Box(.55,.58,.75,.7,0,2.4,SB(.2)),Ball(.45,.55,0,.2,4,M('stone',rocky,-.3)),Box(.3,.62,.8,.66,0,1.8,TIM(.4)),Box(.6,.2,.65,.62,0,2,TIM(.2)),Ball(.7,.36,0,.12,3,M('stone',rocky,0)),Box(.14,.7,.24,.8,0,2,SB(.3))],(-22,28,-12,19))

# ---------- AĞAÇLAR ----------
def pine(h,r,seed,ramp='pine',b=0):
    P=[Cyl(.5,.5,.045,0,5,M('bark',m_soft,0))]
    n=4
    for i in range(n):
        t=i/n; P.append(Cone(.5,.5,r*(1-t*.72),4+h*t*.78,h*.44*(1-t*.25),M(ramp,leafy,b+.15*i),.34,seed+i,.01))
    return P
TB=(-22,34,-46,18)
add('pine0',pine(34,.40,3),TB); add('pine1',pine(27,.36,9,b=.2),TB); add('pine2',pine(20,.30,17,b=-.1),TB)
def oak(blobs,ramp,b=0,th=.06):
    return [Cyl(.5,.5,th,0,11,M('bark',m_soft,0))]+[Ball(.5+x,.5+y,z,r,r*21,M(ramp,leafy,b+bb)) for x,y,z,r,bb in blobs]
add('oak0',oak([(0,0,19,.33,0),(.17,.1,15,.24,-.2),(-.18,.06,15.5,.24,.1),(.02,.22,14,.22,.1),(-.05,-.05,25,.22,.4)],'green'),TB)
add('oak1',oak([(0,0,16,.30,0),(.14,.14,13,.22,0),(-.14,.12,13,.21,.2),(0,.02,21,.2,.4)],'green',.2),TB)
add('oak2',oak([(0,0,18,.31,0),(.16,.08,14,.23,-.2),(-.16,.1,15,.23,.1),(0,.05,24,.2,.4)],'autumn',-.1),TB)
add('birch0',[Cyl(.5,.5,.035,0,16,M('white',lambda u,v,s:-1.0*(hsh(np.floor(u/3),np.floor(v/1.5),s)>.72)*3.0,-.4))]+[Ball(.5+x,.5+y,z,r,r*26,M('birch',leafy,b)) for x,y,z,r,b in ((0,0,20,.22,0),(.1,.08,16,.17,-.2),(-.1,.06,17,.17,.1),(0,0,27,.15,.4))],TB)
SBb=(-16,22,-16,16)
add('bush',[Ball(.45,.5,2,.18,5.5,M('green',leafy,.1)),Ball(.62,.55,1.6,.13,4.2,M('green',leafy,.3)),Ball(.5,.62,3.6,.025,.8,M('cap',m_flat,1)),Ball(.4,.63,2.5,.025,.8,M('cap',m_flat,1)),Ball(.63,.65,2.6,.025,.8,M('cap',m_flat,1))],SBb)
add('stump',[Cyl(.5,.5,.1,0,3.4,M('bark',m_soft,.2),M('thatch2',lambda u,v,s:-1.0*((np.hypot(u-8,v-8)%1.0)<.45)*1.0,.5)),Ball(.64,.62,.2,.05,1,M('wood',m_soft,1))],SBb)

# ---------- HARİTA TEMALARI: karlı, sonbahar, paslı ----------
add('spine0',pine(34,.40,3,'frostpine'),TB); add('spine1',pine(27,.36,9,'frostpine',.2),TB); add('spine2',pine(20,.30,17,'frostpine',-.1),TB)
add('dpine0',pine(36,.40,5,'darkpine'),TB); add('dpine1',pine(28,.35,11,'darkpine',.2),TB)
add('aoak0',oak([(0,0,19,.33,0),(.17,.1,15,.24,-.2),(-.18,.06,15.5,.24,.1),(.02,.22,14,.22,.1),(-.05,-.05,25,.22,.4)],'redleaf'),TB)
add('aoak1',oak([(0,0,16,.30,0),(.14,.14,13,.22,0),(-.14,.12,13,.21,.2),(0,.02,21,.2,.4)],'goldleaf',.1),TB)
def rock(blobs,ramp='stone',b=0): return [Ball(x,y,z,r,rz,M(ramp,rocky,b+bb)) for x,y,z,r,rz,bb in blobs]
RB=(-20,28,-18,18)
add('rock0',rock([(.45,.45,2,.30,11,0),(.68,.62,0,.18,6,.2),(.3,.68,0,.15,5,.1)])+[Ball(.4,.4,10.4,.13,2.6,M('moss',leafy,.1))],RB)
add('rock1',rock([(.42,.5,1,.24,8,.1),(.68,.46,0,.18,6,0),(.55,.72,0,.12,3.5,.3)]),RB)
add('rock2',[Box(.28,.3,.5,.52,0,14,M('stone',rocky,.1)),Box(.46,.4,.72,.64,0,9,M('stone',rocky,.2)),Box(.3,.56,.5,.74,0,5,M('stone',rocky,0))]+rock([(.74,.74,0,.12,3.6,.2)]),RB)
add('srock0',rock([(.45,.45,2,.30,11,0),(.68,.62,0,.18,6,.2),(.3,.68,0,.15,5,.1)],'snowrock'),RB)
add('srock1',rock([(.42,.5,1,.24,8,.1),(.68,.46,0,.18,6,0),(.55,.72,0,.12,3.5,.3)],'snowrock'),RB)
add('srock2',[Box(.28,.3,.5,.52,0,14,M('snowrock',rocky,.1)),Box(.46,.4,.72,.64,0,9,M('snowrock',rocky,.2)),Box(.3,.56,.5,.74,0,5,M('snowrock',rocky,0))]+rock([(.74,.74,0,.12,3.6,.2)],'snowrock'),RB)
add('irock0',rock([(.45,.45,2,.30,11,0),(.68,.62,0,.18,6,.2),(.3,.68,0,.15,5,.1)],'rust'),RB)
add('irock1',rock([(.42,.5,1,.24,8,.1),(.68,.46,0,.18,6,0),(.55,.72,0,.12,3.5,.3)],'rust'),RB)
add('irock2',[Box(.28,.3,.5,.52,0,16,M('rust',rocky,.1)),Box(.46,.4,.72,.64,0,11,M('rust',rocky,.2)),Box(.3,.56,.5,.74,0,6,M('rust',rocky,0))]+rock([(.74,.74,0,.12,3.6,.2)],'rust'),RB)
add('sbush',[Ball(.45,.5,2,.18,5.5,M('frostpine',leafy,.1)),Ball(.62,.55,1.6,.13,4.2,M('frostpine',leafy,.3))],SBb)
add('reeds',[Box(.3+.055*i+.02*(i%2),.42+.09*(i%3),.312+.055*i+.02*(i%2),.435+.09*(i%3),0,7+((i*37)%5),M('green',m_flat,.6)) for i in range(8)]+[Box(.352+.11*i,.505,.385+.11*i,.535,7.5+i%2,11+i%2,M('bark',m_flat,.8)) for i in range(4)],SBb,shadow=False,outline=None)
add('flowers',[p for i,(x,y,c) in enumerate(((.35,.4,'cap'),(.5,.35,'cloth_w'),(.62,.5,'gold'),(.42,.62,'cloth_w'),(.58,.68,'cap'),(.72,.62,'cloth_p'))) for p in (Box(x,y,x+.012,y+.012,0,2.4,M('green',m_flat,1)),Ball(x,y,3,.045,1.1,M(c,m_flat,1.2)))],SBb,shadow=False,outline=None)
add('shrooms',[p for x,y,h,r in ((.42,.5,3,.06),(.56,.58,4,.075),(.64,.44,2.4,.045)) for p in (Cyl(x,y,r*.4,0,h,M('white',m_flat,0)),Ball(x,y,h-.4,r*1.5,2.4,M('cap',lambda u,v,s:(hsh(np.floor(u/1.5),np.floor(v/1.5),s)>.8)*3.0,0),True))],SBb,shadow=False)

# ---------- KEŞİF NOKTALARI ----------
MS=lambda b=0:M('mossy',brick(5,3.2),b)
PB=(-24,34,-40,20)
IVY=lambda b=0:M('moss',leafy,b)
add('ruins',[Box(.1,.12,.66,.26,0,13,MS(.1)),Box(.1,.12,.24,.72,0,9,MS(.1)),Box(.1,.12,.3,.26,12,20,MS(.1)),Box(.52,.12,.66,.26,12,16,MS(.2)),Cyl(.72,.6,.075,0,11,M('sandstone',planksV(1.3),.1),M('sandstone',m_soft,.7)),Box(.62,.5,.82,.70,0,1.6,M('sandstone',m_soft,.2)),
  Cyl(.42,.84,.06,0,3.6,M('sandstone',planksV(1.3),.1),M('sandstone',m_soft,.7)),Box(.5,.76,.72,.88,0,3.2,M('sandstone',planksH(1.4),0)),Ball(.17,.5,8,.09,3.4,IVY(.2)),Ball(.4,.27,3,.1,5,IVY(0)),Ball(.2,.24,18,.08,3,IVY(.3))],PB)
def menhir(x,y,h,w=.09,b=0): return [Box(x-w/2,y-w*.4,x+w/2,y+w*.4,0,h,M('stone',rocky,b)),Box(x-w*.35,y-w*.3,x+w*.35,y+w*.3,h,h+1.2,M('moss',leafy,0))]
add('circle',sum([menhir(.5+.41*np.cos(a),.5+.41*np.sin(a),h,.15,.15) for a,h in ((.35,8),(1.4,7),(2.45,8.5),(3.5,11),(4.55,12),(5.6,10))],[])+[Cyl(.5,.5,.16,0,1.8,M('stone',m_soft,.2),M('stone',lambda u,v,s:-1.0*((np.hypot(u-8,v-8)%1.4)<.5)*1.3,.7))],PB)
add('otower',[Box(.2,.2,.8,.8,0,28,MS(0)),Box(.2,.2,.42,.8,28,35,MS(0)),Box(.42,.2,.8,.36,28,32,MS(0)),Box(.44,.4,.76,.76,27.5,28.2,M('dark')),Box(.42,.79,.58,.82,0,8,M('dark')),Box(.79,.44,.82,.54,14,20,M('dark')),Box(.3,.79,.36,.82,16,21,M('dark',m_flat,0,em='#9be8a8')),
  Ball(.26,.8,6,.09,9,IVY(0)),Ball(.34,.82,16,.05,6,IVY(.3)),Ball(.8,.72,4,.08,7,IVY(-.1)),Ball(.9,.9,0,.09,3,M('stone',rocky,0)),Ball(.12,.92,0,.07,2.4,M('stone',rocky,.2))],(-24,42,-50,20))
add('wreck',[Ball(.5,.52,5,(.47,.24),6.5,M('wood',planksH(1.5),-.1)),Ball(.5,.52,8.2,(.37,.155),3.0,M('dark',m_soft,.8)),Box(.30,.34,.35,.70,8,9.4,TIM(1)),Box(.62,.34,.67,.70,8,9.4,TIM(1)),
  Box(.48,.5,.52,.54,4,24,TIM(.8)),Box(.52,.505,.80,.53,11,21,M('cloth_w',lambda u,v,s:(vnoise(u*.6,v*.6,s)-.5)*2-(hsh(np.floor(u/2),np.floor(v/2),s)>.86)*2.5,-.4)),Box(.30,.745,.66,.76,4.4,7.4,M('cloth_y',m_soft,.2)),Ball(.85,.8,0,.1,2.4,M('sandstone',rocky,.6))],PB)
add('cave',[Ball(.42,.42,0,.46,20,M('stone',rocky,-.1)),Ball(.72,.3,0,.28,12,M('stone',rocky,.1)),Ball(.2,.72,0,.22,8,M('stone',rocky,.1)),Ball(.52,.66,0,.23,10.5,M('dark',m_flat,0)),Ball(.36,.36,17,.2,4.5,M('moss',leafy,0)),Box(.74,.8,.76,.82,0,7,TIM(1)),Ball(.75,.81,8,.035,1.6,M('fire',m_flat,1,em='#ffc24a'))],PB)
add('hermit',[Box(.2,.2,.74,.74,0,8,M('oldwood',logs,-.1)),Gable(.1,.1,.84,.84,6.4,13,'x',M('moss',thatchm,.1),M('oldwood',planksV(2),0),2.6)]+door('R',.74,.5,.15,6)+win('L',.46,.74,3,.14)
  +[Box(.88,.72,.905,.745,0,10,TIM(1)),Box(.86,.70,.925,.765,9.5,12.5,M('fire',m_flat,1,em='#ffd267')),Box(.28,.24,.38,.34,8,22,M('stone',rubble,0),M('dark')),Box(.2,.82,.32,.92,0,1.3,M('cloth_r',m_flat,.5)),Box(.21,.83,.31,.92,1.3,2.4,M('cloth_b',m_flat,.5)),Box(.2,.83,.31,.91,2.4,3.4,M('cloth_y',m_flat,.5))],PB)
def fairy():
    P=[]
    for i in range(11):
        a=i/11*2*np.pi; x=.5+.35*np.cos(a); y=.5+.35*np.sin(a); h=3+(i*7%3)
        P+=[Cyl(x,y,.024,0,h,M('white',m_flat,0)),Ball(x,y,h-.3,.082,2.0,M('blueglow',m_soft,.4,em='#9ff2ff'),True)]
    return P
add('mring',fairy(),PB)
def ribs():
    P=[Ball(.74,.62,4,.17,6.5,M('bone',m_soft,.1)),Ball(.86,.70,2.4,.11,3.6,M('bone',m_soft,.3)),Ball(.80,.76,5.6,.045,1.9,M('dark')),Ball(.89,.62,5.4,.04,1.7,M('dark')),Ball(.90,.77,1.8,.03,1,M('dark'))]
    for i in range(4):
        x=.14+i*.13
        for t in np.linspace(0,1,14):
            y=.36+.36*(1-np.cos(t*np.pi*.62))*.75; z=np.sin(t*np.pi*.75)*17
            P.append(Ball(x,y-.12,z,.026,1.7,M('bone',m_flat,.6)))
    P.append(Box(.08,.24,.62,.29,0,2,M('bone',planksV(2),.3)))
    return P
add('bones',ribs(),PB,selfshadow=False)
RN=lambda u,v,s:(vnoise(u*.3,v*.3,s)-.5)*1.4
add('rune',[Box(.36,.38,.64,.60,0,24,M('stone',RN,0)),Box(.40,.42,.60,.56,24,27,M('stone',RN,.2)),Ball(.36,.64,0,.12,3,IVY(0)),Ball(.66,.6,0,.09,2.6,IVY(.2))]
  +[Box(x0,.595,x1,.612,z0,z1,M('blueglow',m_flat,1.2,em='#8ff6ff')) for x0,x1,z0,z1 in ((.46,.48,17,22),(.48,.54,20.5,21.5),(.52,.54,17,21),(.44,.46,10,15),(.46,.52,12,13),(.52,.54,10,15),(.47,.49,4,8.5),(.49,.55,6,7))],PB)
add('cart',[Box(.2,.3,.74,.66,4.5,5.6,M('wood',planksH(2),0)),Box(.2,.62,.74,.66,5,9,M('wood',planksH(2),.2)),Box(.70,.3,.74,.66,5,9,M('wood',planksH(2),0)),Box(.2,.3,.24,.66,5,9,M('wood',planksH(2),0)),
  Cyl(.34,.72,.0,0,1,M('wood')),Box(.24,.67,.42,.70,0,8,M('timber',lambda u,v,s:np.where(np.abs(np.hypot((u/16-.33)*20,v-4)-3.4)<.8,1.0,np.where((np.abs(u/16-.33)<.025)|(np.abs(v-4)<.5),.6,-1.5)),.3)),
  Ball(.44,.46,8,.17,5,M('cloth_w',lambda u,v,s:(vnoise(u*.6,v*.6,s)-.5)*2,-.5)),Box(.74,.46,1.0,.49,3,4,TIM(.8))]+crate(.76,.68,.13,4)+sack(.6,.86,.06,4)+[Ball(.2,.86,.4,.04,1.2,M('cap',m_flat,1)),Ball(.28,.9,.4,.04,1.2,M('cap',m_flat,1))],PB)
def tomb(x,y,h,b=0): return [Box(x-.075,y-.025,x+.075,y+.025,0,h,M('stone',m_soft,b)),Ball(x,y,h,(.075,.027),1.8,M('stone',m_soft,b),True)]
add('graves',tomb(.3,.32,7)+tomb(.62,.28,8,.2)+tomb(.28,.68,6,.1)+[Box(.6,.64,.64,.67,0,11,M('stone',m_soft,.3)),Box(.54,.64,.70,.67,7,8.6,M('stone',m_soft,.3)),Ball(.3,.45,0,.1,1.4,M('soil',m_soft,.4)),Ball(.62,.42,0,.1,1.4,M('soil',m_soft,.4)),
  Cyl(.86,.2,.035,0,12,M('bark',m_soft,-.2)),Box(.84,.2,1.0,.22,11,12,M('bark',m_flat,0)),Box(.72,.18,.86,.2,14,15,M('bark',m_flat,0)),Cyl(.86,.2,.02,12,19,M('bark',m_flat,-.2)),
  Box(.08,.9,.1,.92,0,5,TIM(.6)),Box(.3,.9,.32,.92,0,5,TIM(.6)),Box(.08,.905,.5,.915,3,4,TIM(.6)),Box(.9,.86,.92,.88,0,5,TIM(.6))],PB)
add('gwell',[Cyl(.5,.5,.3,0,6,M('mossy',brick(4,2.8),0),M('mossy',m_soft,.7)),Cyl(.5,.5,.215,5.2,6.05,M('greenglow',m_soft,.4,em='#8dffc2'),M('greenglow',m_soft,.6,em='#a8ffd0')),Ball(.26,.62,4,.08,4,IVY(.2)),Ball(.72,.68,2,.1,3.4,IVY(0)),Ball(.2,.36,0,.1,4,IVY(0))]
  +[Box(.18,.46,.24,.54,0,15,MS(0)),Box(.76,.46,.82,.54,0,10,MS(.1))],PB)
add('statue',[Box(.2,.2,.8,.8,0,3,M('sandstone',m_soft,-.2)),Box(.27,.27,.73,.73,3,9,M('sandstone',brick(8,6,.8,.6),0)),Box(.25,.25,.75,.75,9,10,M('sandstone',m_soft,.4)),
  Cone(.5,.5,.21,10,13,M('mossy',planksV(1.8),.35),0,0,.13),Ball(.5,.5,24,(.19,.13),5.5,M('mossy',m_soft,.4)),Ball(.33,.54,20,.055,5,M('mossy',m_soft,.3)),Ball(.67,.54,20,.055,5,M('mossy',m_soft,.1)),
  Ball(.5,.52,32,.085,3.6,M('mossy',m_soft,.7)),Cyl(.5,.52,.08,34,35.4,M('gold',m_flat,-.4)),Box(.44,.56,.47,.59,35.2,37.2,M('gold')),Box(.5,.58,.53,.61,35.2,36.4,M('gold')),Box(.55,.5,.58,.53,35.2,37.2,M('gold')),
  Box(.46,.68,.50,.71,10,25,M('iron',m_flat,.8)),Box(.40,.675,.56,.715,20.6,21.8,M('gold',m_flat,-.4)),Ball(.30,.72,9,.08,3,IVY(.1)),Ball(.66,.3,14,.06,5,IVY(.2))],(-24,42,-46,20))
add('galata',[Cyl(.5,.5,.29,0,2,M('stone',rubble,0)),Cyl(.5,.5,.25,1.5,24,M('sandstone',brick(4,2.6),0)),Cyl(.5,.5,.28,18,19,M('sandstone',m_soft,.6)),Cyl(.5,.5,.29,24,25.4,M('sandstone',m_soft,.5)),Cyl(.5,.5,.225,25,30,M('sandstone',lambda u,v,s:-1.0*((u%2.6)<1.1)*2.6,.3)),Cyl(.5,.5,.26,30,31,M('sandstone',m_soft,.5)),
  Cone(.5,.5,.255,31,16,M('slate',shingle(2.4,2.4),-.2),0,0,.0),Box(.49,.49,.51,.51,46,50,M('gold',m_flat,1))]+[Box(.46+dx,.745-abs(dx)*.3,.50+dx,.765-abs(dx)*.3,z,z+3,M('dark',m_flat,0,em='#ffd267')) for dx,z in ((0,8),(0,14),(.1,20.4),(-.1,20.4))],(-24,46,-56,20))
add('star',[Cyl(.5,.5,.34,-1,.6,M('soil',m_soft,-.4),M('dark',m_soft,1.5)),Ball(.5,.52,2,.15,6,M('blueglow',rocky,.4,em='#c8f8ff')),Ball(.3,.7,0,.07,2,M('soil',m_soft,.4)),Ball(.72,.7,0,.08,2.2,M('soil',m_soft,.3)),Ball(.74,.34,0,.07,2,M('soil',m_soft,.2))],PB)
def boat(ghost):
    r1,r2,e=('blueglow','greenglow','#f4ffff'); P=[]; import math as _m
    n=16
    for i in range(n):  # sivri burunlu gövde: dilim dilim
        x0=-.12+i*1.24/n; x1=x0+1.24/n; t=(i+.5)/n; w=.25*(_m.sin(_m.pi*min(1,t*1.55+.18))**.7 if t<.32 else max(.10,1-((t-.32)/.68)**2.2)); top=5+4.5*max(0,(t-.55)/.45)**2+1.2*max(0,(.12-t)/.12)
        P.append(Box(x0,.5-w,x1,.5+w,0,top,M(r1,planksH(1.8),-.3),M(r2,m_flat,.2),M(r1,planksH(1.8),-.9)))
        P.append(Box(x0,.5+w-.05,x1,.5+w+.015,top,top+1.4,M(r2,m_flat,.7),M(r2,m_flat,1),M(r2,m_flat,.2)))
        P.append(Box(x0,.5-w-.015,x1,.5-w+.05,top,top+1.4,M(r2,m_flat,.7),M(r2,m_flat,1),M(r2,m_flat,.2)))
    P+=[Box(.16,.36,.58,.64,6,12.5,M(r2,m_flat,.6),M(r2,m_flat,.2),M(r2,m_flat,-.2)),Box(.11,.32,.63,.68,12.5,14,M(r1,m_flat,.9))]
    P+=[Box(.20+.13*i,.635,.29+.13*i,.655,8,11,M('glass',m_flat,.8,em=e)) for i in range(3)]+[Box(.575,.42,.595,.58,8,11,M('glass',m_flat,.8,em=e))]
    P+=[Box(.90,.485,.93,.515,9,19,M(r1,m_flat,-1)),Ball(.915,.5,20,.07,2,M('glass',m_flat,1,em='#ffffff'))]                         # burun feneri
    P+=[Box(-.03,.44,.07,.56,6,12,M(r1,m_flat,-1.4)),Ball(.02,.5,13.6,.075,1.7,M(r2,m_flat,.6)),Box(-.07,.42,.11,.58,14.9,15.8,M(r1,m_flat,-1.6)),Box(.05,.56,.08,.60,10,16,M(r1,m_flat,-1))]   # el sallayan kaptan
    return P
add('ghostboat',boat(True),(-30,34,-20,30),outline=(24,84,112,255))
add('flag',[Box(.49,.49,.515,.515,0,20,TIM(1)),Box(.515,.495,.80,.51,12,19,M('cloth_r',m_soft,-.6)),Ball(.5,.5,20.5,.03,1,M('gold',m_flat,1))],SBb if False else (-14,24,-26,18))
def banner(c): return [Box(.485,.485,.52,.52,0,30,TIM(1)),Box(.47,.495,.83,.51,27,28.2,TIM(.6)),Box(.52,.495,.80,.51,13,27,M(c,m_soft,-.3)),Box(.57,.493,.75,.512,18,23,M('gold',m_flat,.6)),Ball(.5,.5,30.5,.035,1.2,M('gold',m_flat,1))]
add('rban0',banner('cloth_p'),(-14,24,-36,18)); add('rban1',banner('cloth_t'),(-14,24,-36,18))

# ---------- İKİNCİ KADEME: tüccar evi, hızar, değirmen, meyve bahçesi, han ----------
def house3(axis,roofr,side):
    """tüccar evi: taş zemin, üstünde iki ahşap kat (en üstü çıkmalı), kiremit çatı"""
    x0,y0,x1,y1=.12,.12,.88,.88; h1=9; h2=17; h=25; e=.05; f=.1
    P=[Box(x0,y0,x1,y1,0,h1,M('stone',brick(4.5,3),.3))]
    P+=[Box(x0-e,y0-e,x1+e,y1+e,h1,h1+1.5,TIM(.3)),Box(x0-e,y0-e,x1+e,y1+e,h1+1.5,h2,M('plaster',m_plaster,.2))]+frame(x0-e,y0-e,x1+e,y1+e,h1+1.5,h2)
    P+=[Box(x0-f,y0-f,x1+f,y1+f,h2,h2+1.5,TIM(.3)),Box(x0-f,y0-f,x1+f,y1+f,h2+1.5,h,M('plaster',m_plaster,.35))]+frame(x0-f,y0-f,x1+f,y1+f,h2+1.5,h)
    X1=x1+e; Y1=y1+e; X2=x1+f; Y2=y1+f; roof=M(roofr,shingle(),.2); end=M('plaster',m_plaster,0)
    if axis=='x':
        P+=[Gable(x0-.17,y0-.19,x1+.17,y1+.19,h-1.4,17,'x',roof,end,2.6)]+door('R',x1,.5,.2,7.5)+win('L',.5,y1,3,.16)
        P+=win('L',.3,Y1,h1+3.4,.11)+win('L',.7,Y1,h1+3.4,.11)+win('R',X1,.5,h1+3.4,.13)
        P+=win('L',.3,Y2,h2+3.4,.11)+win('L',.7,Y2,h2+3.4,.11)+win('R',X2,.3,h2+3.4,.1)+win('R',X2,.7,h2+3.4,.1)+win('R',X2,.5,h+4.5,.09,3)
        P+=[Box(.2,Y2,.8,Y2+.05,h2+1.6,h2+2.6,M('wood',m_soft,.2)),Box(.22,Y2+.01,.78,Y2+.045,h2+2.6,h2+3.5,M('cap',leafy,.4))]     # çiçeklik
    else:
        P+=[Gable(x0-.19,y0-.17,x1+.19,y1+.17,h-1.4,17,'y',roof,end,2.6)]+door('L',.5,y1,.2,7.5)+win('R',x1,.5,3,.16)
        P+=win('R',X1,.3,h1+3.4,.11)+win('R',X1,.7,h1+3.4,.11)+win('L',.5,Y1,h1+3.4,.13)
        P+=win('R',X2,.3,h2+3.4,.11)+win('R',X2,.7,h2+3.4,.11)+win('L',.3,Y2,h2+3.4,.1)+win('L',.7,Y2,h2+3.4,.1)+win('L',.5,Y2,h+4.5,.09,3)
        P+=[Box(X2,.2,X2+.05,.8,h2+1.6,h2+2.6,M('wood',m_soft,.2)),Box(X2+.01,.22,X2+.045,.78,h2+2.6,h2+3.5,M('cap',leafy,.4))]
    cx,cy=(.28,.3) if side else (.7,.28)
    P+=[Box(cx-.07,cy-.07,cx+.07,cy+.07,h,h+19,M('red',brick(3,2),-.1),M('dark'))]
    return P
B3=(-28,56,-62,21)
add('rich0',house3('x','red',0)+barrel(.97,.25,.05,4),B3); add('rich1',house3('y','slate',1)+crate(.2,.93,.1,3.5),B3)
BRD=lambda i=0: M('thatch2',planksV(4),.4+.2*i)
add('saw',[Box(x,y,x+.06,y+.06,0,10,TIM()) for x,y in ((.08,.08),(.8,.08),(.08,.62),(.8,.62))]
  +[Gable(.02,.02,.92,.74,9.5,8,'x',M('darkroof',shingle(3,2.6),.1),M('wood',planksV(2.4),.1),2.4),
    Box(.24,.2,.28,.42,0,2.6,TIM(.2)),Box(.66,.2,.7,.42,0,2.6,TIM(.2)),
    Box(.18,.26,.76,.36,2.6,5.6,M('bark',planksV(6),.3),M('bark',planksV(6),.6),M('thatch2',m_soft,.3)),
    Box(.45,.29,.47,.33,3.4,9.5,M('iron',m_flat,.7)),Box(.43,.28,.49,.34,9,10,TIM(.6))]
  +[Box(.22,.48,.74,.6,1.1*i,1+1.1*i,BRD(i)) for i in range(3)]
  +[Box(.5,.8,.94,.93,0,1.2,BRD(1)),Box(.53,.78,.92,.91,1.2,2.4,BRD(2)),Ball(.24,.86,0,.1,2.4,M('thatch2',m_soft,.9))],(-24,34,-34,21))
SAIL=lambda: M('cloth_w',m_soft,.1)
add('mill',[Cyl(.5,.5,.33,0,4,M('stone',rubble,0)),Cyl(.5,.5,.29,3.5,12,M('stone',brick(4,2.8),.2)),Cyl(.5,.5,.25,12,22,M('plaster',m_plaster,.2)),Cyl(.5,.5,.27,21.5,23,TIM(.3)),
    Cone(.5,.5,.31,23,9,M('red',shingle(2.6,2.2),.1))]+door('R',.785,.5,.14,6.5)+win('R',.745,.5,14.5,.09,3)
  +[Box(.46,.74,.54,.87,18,20,TIM(.6)),Box(.485,.865,.515,.885,3,35,TIM(.4)),Box(-.22,.865,1.22,.885,18.4,19.6,TIM(.4)),
    Box(.515,.87,.75,.88,21,34,SAIL()),Box(.25,.87,.485,.88,4,17,SAIL()),Box(.72,.87,1.19,.88,14.4,18.4,SAIL()),Box(-.19,.87,.28,.88,19.6,23.6,SAIL())]
  +sack(.95,.3,.06,4)+sack(.98,.45,.05,3.4),(-28,42,-42,21))
def fruit_tree(x,y,h=10,r=.26,b=0):
    P=[Cyl(x,y,.04,0,h-3,M('bark',m_soft,0)),Ball(x,y,h,r,7,M('green',leafy,b))]
    for dx,dy,dz in ((.23,.17,0),(.1,.27,2.4),(.28,.04,-2),(.02,.29,-2.6),(.2,.22,3.6)): P.append(Ball(x+dx,y+dy,h+dz,.037,1.25,M('cap',m_flat,.7)))
    return P
add('orchard',[Box(0.03,0.03,1.97,1.97,-1,.5,M('soil',m_soft,.3),M('sprout',leafy,-.55))]
  +fruit_tree(.5,.5,11,.27,.1)+fruit_tree(1.5,.5,10,.25,.25)+fruit_tree(.5,1.5,10,.25,0)+fruit_tree(1.5,1.5,11,.27,.15)
  +[Box(x,y,x+.05,y+.05,0,5,TIM(1)) for x,y in ((.03,.03),(1.93,.03),(.03,1.93),(1.93,1.93))]+[Box(.9,1.02,1.12,1.2,0,2.6,M('wood',planksV(1.5),.3)),Ball(1.01,1.11,2.6,.08,1.2,M('cap',m_soft,.5))],(-34,40,-22,36),zmin=-3)
add('inn',[Box(.12,.12,1.88,1.3,0,9,M('stone',brick(5,3),.25)),Box(.07,.07,1.93,1.35,9,10.5,TIM(.3)),Box(.07,.07,1.93,1.35,10.5,18,M('plaster',m_plaster,.25))]+frame(.07,.07,1.93,1.35,10.5,18)
  +[Box(k-.025,1.34,k+.025,1.365,9,18,TIM(.2)) for k in (.55,1.0,1.45)]+[Box(1.92,.7,1.945,.75,9,18,TIM(.2))]
  +[Gable(-.05,-.06,2.05,1.48,16.6,15,'x',M('red',shingle(3.2,2.8),.15),M('plaster',m_plaster,0),2.8)]
  +door('L',1.0,1.3,.22,7.5)+win('L',.42,1.3,3.2,.16)+win('L',1.58,1.3,3.2,.16)+win('L',.32,1.35,12.4,.12)+win('L',.78,1.35,12.4,.12)+win('L',1.22,1.35,12.4,.12)+win('L',1.68,1.35,12.4,.12)
  +win('R',1.88,.5,3.2,.15)+win('R',1.93,.36,12.4,.12)+win('R',1.93,1.02,12.4,.12)+win('R',1.93,.7,21,.1,3)
  +[Box(.3,.3,.48,.48,18,34,M('red',brick(3,2),-.1),M('dark')),
    Box(1.74,1.72,1.79,1.77,0,13,TIM(.4)),Box(1.52,1.735,1.79,1.755,11.6,12.6,TIM(.6)),Box(1.54,1.73,1.7,1.76,7,11,M('gold',m_soft,.2)),Box(1.57,1.725,1.67,1.765,8,10,M('cap',m_flat,.3)),   # tabela
    Box(.3,1.6,.9,1.84,2.6,3.4,M('wood',planksH(2),.4)),Box(.34,1.64,.38,1.8,0,2.6,TIM()),Box(.82,1.64,.86,1.8,0,2.6,TIM()),Box(.3,1.48,.9,1.55,0,1.7,M('wood',planksH(2),.1)),Box(.3,1.88,.9,1.95,0,1.7,M('wood',planksH(2),.1)),
    Ball(.5,1.72,3.9,.05,1.1,M('gold',m_flat,.8)),Ball(.72,1.72,3.9,.05,1.1,M('thatch2',m_flat,.9))]
  +barrel(1.2,1.6,.08,5.5)+barrel(1.36,1.72,.07,5)+barrel(1.28,1.88,.07,5),(-36,56,-44,37))
