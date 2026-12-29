"""oyuncak tren (16 yon), ray, Noel Baba kizagi (4 kare)"""
import sys,time; from lib import *
R=math.radians
src=open('orn.py').read().split("ALL=dict")[0].replace("S=int(sys.argv[1]); PX=int(sys.argv[2]); only=sys.argv[3].split(',') if len(sys.argv)>3 else None",""); exec(src)
import bg; from bg import isik
S=int(sys.argv[1]); only=sys.argv[2].split(',') if len(sys.argv)>2 else None
def teker(x,y,r,m,g): lathe('t',[(0,-.05),(r,-.05),(r*1.06,-.03),(r*1.06,.03),(r,.05),(0,.05)],m,loc=(x,y,r),rot=(R(90),0,0),seg=28); lathe('t2',[(0,-.06),(r*.45,-.06),(r*.45,.06),(0,.06)],g,loc=(x,y,r),rot=(R(90),0,0),seg=20)
def loko():
    red=mat('kr','#d3142f',rough=.28,coat=.7); gr=mat('ys','#118a55',rough=.3,coat=.6); g=gold(); dk=mat('dk','#1a1c38',rough=.35,coat=.4); win=mat('w','#ffb648',emit='#ffa030',emit_s=1.0)
    box((0,0,.26),(1.30,.50,.12),dk,bevel=.03); lathe('kz',[(0,-.42),(.235,-.42),(.25,-.38),(.25,.36),(.20,.42),(0,.43)],gr,loc=(.20,0,.54),rot=(0,R(90),0),sub=0)
    for x in (-.06,.20,.46): torus((x,0,.54),.252,.022,g,rot=(0,R(90),0))
    lathe('bc',[(0,0),(.075,0),(.075,.20),(.13,.30),(.13,.34),(.09,.34),(0,.30)],dk,loc=(.44,0,.76)); torus((.44,0,1.085),.118,.018,g); sphere((.10,0,.80),.095,g); 
    box((-.42,0,.66),(.46,.56,.70),red,bevel=.05); box((-.42,0,1.05),(.60,.68,.08),gr,bevel=.03); box((-.42,0,1.10),(.52,.60,.05),mat('kar','#ffffff',rough=.8,sss=.3),bevel=.025)
    for s in (-1,1): box((-.42,s*.285,.80),(.28,.02,.24),win,bevel=.01)
    box((-.185,0,.84),(.02,.36,.20),win,bevel=.008)
    for s in (-1,1):
        for x,r in ((-.42,.17),(.02,.15),(.42,.15)): teker(x,s*.27,r,red,g)
        tube([(-.42,s*.345,.17),(.02,s*.345,.13),(.42,s*.345,.15)],.022,g)
    lathe('fn',[(0,0),(.07,0),(.08,.05),(0,.06)],mat('f','#fff3c8',emit='#ffe9a8',emit_s=1.6),loc=(.62,0,.62),rot=(0,R(90),0)); tube([(.66,-.24,.20),(.78,0,.10),(.66,.24,.20)],.035,red)
    c=torus((.60,0,.54),.17,.045,mat('cl','#1d6a4c',rough=.9),rot=(0,R(90),0),seg=40,seg2=12); furry(c,'#0a4d3b','#2a9060',3500,.05,tip='#4fb884',seed=3)
def vagon(c,yuk_):
    m=mat('v',c,rough=.3,coat=.6); g=gold(); dk=mat('dk','#1a1c38',rough=.35,coat=.4)
    box((0,0,.26),(1.0,.48,.10),dk,bevel=.03); box((0,0,.46),(.96,.54,.34),m,bevel=.05); box((0,0,.63),(1.02,.60,.06),g,bevel=.02)
    for s in (-1,1):
        for x in (-.28,.28): teker(x,s*.26,.145,m,g)
    if yuk_==0:
        for x,y,c2,k in ((-.24,.04,'#1f6fe0',.34),(.14,-.06,'#ffb81f',.30),(.34,.10,'#e0244a',.24)):
            kk=mat('h'+c2,c2,rough=.45,coat=.3); box((x,y,.64+k/2),(k,k,k),kk,bevel=.02); b=mat('b'+c2,'#ffffff',rough=.4); box((x,y,.64+k/2),(k*.2,k*1.05,k*1.03),b,bevel=.005); box((x,y,.64+k/2),(k*1.05,k*.2,k*1.03),b,bevel=.005); sphere((x,y,.66+k),k*.16,b,seg=16)
    else:
        for x,y,z,c2 in ((-.28,-.05,.72,'#d3142f'),(0,.05,.74,'#1f6fe0'),(.28,-.04,.72,'#ffb81f'),(-.14,-.12,.86,'#1fb36a'),(.15,-.08,.88,'#e85aa0'),(.0,.10,.92,'#d3142f')): sphere((x,y,z),.15,mat('t'+c2,c2,rough=.12,coat=1),seg=28)
def yon(nm,fn,n=16):
    for i in range(n):
        reset(max(12,S//2)); isik(); camera((0,0,.52),1.9,1.5,230,pitch=11); grp(fn,rot=(0,0,i/n*2*math.pi)); render(f'tr_{nm}_{i:02d}')
def ray():
    reset(S); isik(); camera((0,0,0),7.2,2.0,1000,pitch=11); rx=2.95; m=mat('ry','#8fa3d8',rough=.25,metal=.7); ah=mat('ah','#7a4a2c',rough=.8)
    for r in (rx-.13,rx+.13): torus((0,0,.045),r,.022,m,seg=160,seg2=8)
    for i in range(64): a=i/64*6.283; box((rx*math.cos(a),rx*math.sin(a),.015),(.44,.09,.03),ah,bevel=.008,rot=(0,0,a))
    render('tr_ray')
def rengeyik(x,ph,burun):
    c1,c2,tp='#8a5228','#b9794a','#dba877'; body=mat('k','#a2663a',rough=.9); K=KB(); K.cap([(x-.30,0,.0),(x+.26,0,.04)],[.20,.19]); K.cap([(x+.28,0,.10),(x+.42,0,.36)],[.13,.10]); K.s((x+.50,0,.44),.135,(1.25,.95,.95)); K.s((x+.62,0,.40),.085)
    b1,b2=math.sin(ph)*.9,math.sin(ph+2.4)*.9
    for s in (-1,1):
        for hx,a in ((.24,b1+s*.18),(-.30,b2-s*.18)):
            p=(x+hx,s*.09,-.10); q=(p[0]+.20*math.sin(a),p[1],p[2]-.20*math.cos(a)); r=(q[0]+.20*math.sin(a-.55*(1 if hx>0 else -1)*(1+math.sin(ph))*.6),q[1],q[2]-.20*abs(math.cos(a-.4))); K.cap([p,q,r],[.080,.056,.046])
    o=K.bitir(body,.022,3); furry(o,c1,c2,12000,.016,tip=tp,seed=3,radius=.005); sphere((x+.70,0,.42),.055,mat('br','#ff1836' if burun else '#2a1410',rough=.12,coat=1,emit='#ff2038' if burun else None,emit_s=1.2 if burun else 0)); sphere((x+.555,-.115,.485),.024,mat('gz','#140c10',rough=.1,coat=1),seg=12)
    an=mat('boy','#ecc994',rough=.6)
    for s in (-1,1): w=.06*s; tube([(x+.42,s*.05,.55),(x+.34+w,s*.16,.72),(x+.36+w*2.2,s*.26,.92)],[.030,.026,.016],an); tube([(x+.35+w,s*.15,.70),(x+.47+w*1.6,s*.18,.82)],[.024,.014],an); tube([(x+.35+w*1.6,s*.21,.80),(x+.24+w*1.6,s*.24,.90)],[.022,.012],an)
    red=mat('kz','#d3142f',rough=.5,sheen=.4); torus((x+.22,0,.04),.205,.028,red,rot=(0,R(90),0)); torus((x+.34,0,.22),.135,.024,gold(),rot=(0,R(62),0)); sphere((x-.50,0,.08),.055,mat('ky','#fff0da',rough=.9),seg=16)
def kizak2():
    for f in range(4):
        reset(S); isik(); camera((0,0,.30),5.6,2.2,760,pitch=6); ph=f/4*6.283; red=mat('kr','#d3142f',rough=.3,coat=.7); g=gold()
        for i,x in enumerate((1.95,.85)): 
            z=.06*math.sin(ph+i*1.6); e=grp(lambda x=x,i=i:rengeyik(x,ph+i*1.6,i==0),loc=(0,0,.20+z))
        # kizak
        K=KB(); K.cap([(-2.25,0,.42),(-2.05,0,.08),(-1.25,0,.02),(-.95,0,.28)],[.17,.26,.24,.13],scale=(1,1.25,1)); K.bitir(red,.035,5)
        for s in (-1,1): tube([(-2.35,s*.30,-.10),(-1.9,s*.30,-.28),(-1.0,s*.30,-.28),(-.62,s*.30,-.10),(-.62,s*.30,.12),(-.78,s*.30,.14)],.038,g); tube([(-1.95,s*.28,-.05),(-1.95,s*.30,-.27)],.026,g); tube([(-1.15,s*.28,-.05),(-1.15,s*.30,-.27)],.026,g); tube([(-2.30,s*.27,.46),(-2.05,s*.33,.30),(-1.25,s*.31,.24),(-.92,s*.17,.40)],.030,g)
        # cuval
        cv=mat('cv','#1c8a57',rough=.9,sheen=.4,bump=.3,bump_scale=20); sphere((-1.98,.02,.62),.36,cv,scale=(1,.95,1.05)); sphere((-1.94,.02,.98),.13,cv); torus((-1.95,.02,.90),.12,.030,g)
        for x,y,z,c in ((-2.22,-.12,.92,'#ffb81f'),(-1.76,-.20,.88,'#2f7bff')): b=mat('h'+c,c,rough=.4,coat=.4); box((x,y,z),(.20,.20,.20),b,bevel=.02,rot=(.2,.3,.4)); 
        globals()['loop']=lambda *a,**k:None; e=grp(noelbaba,rot=(0,0,R(38)),loc=(-1.40,.05,.72+.02*math.sin(ph)),k=.50)
        for s in (-1,1): tube([(-1.05,s*.16,.42),(-.2,s*.22,.30+.05*math.sin(ph)),(1.0,s*.21,.28),(2.1,s*.20,.26+.06*math.sin(ph))],.014,mat('dz','#7a3a1a',rough=.6))
        render('tr_kizak_%d'%f)
t=time.time()
for nm,fn in (('ray',ray),('loko',lambda:yon('loko',loko)),('vag0',lambda:yon('vag0',lambda:vagon('#1f6fe0',0))),('vag1',lambda:yon('vag1',lambda:vagon('#ffab1f',1))),('kizak',kizak2)):
    if only and nm not in only: continue
    fn(); print(nm,round(time.time()-t,1),flush=True)
