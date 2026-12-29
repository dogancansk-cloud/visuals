"""kardan adam sapli muhur"""
import sys; from lib import *
R=math.radians
src=open('orn.py').read().split("ALL=dict")[0].replace("S=int(sys.argv[1]); PX=int(sys.argv[2]); only=sys.argv[3].split(',') if len(sys.argv)>3 else None",""); exec(src)
S=int(sys.argv[1]); PX=int(sys.argv[2]); reset(S); lights(.5,(0,0,.3)); camera((0,0,.42),3.0,3.6,PX,pitch=24)
loop=lambda *a,**k:None
red=mat('kr','#d3142f',rough=.22,coat=.9); g=gold(); wd=mat('wd','#8a4a22',rough=.35,coat=.6,color2='#b06a34',noise=1,noise_scale=3); w=mat('w','#ffffff',rough=.8,sss=.3)
lathe('lastik',[(0,-.98),(.70,-.98),(.72,-.94),(.70,-.86),(0,-.86)],mat('ls','#7a0a1c',rough=.7)); lathe('tb',[(0,-.88),(.74,-.88),(.78,-.82),(.78,-.62),(.70,-.52),(.44,-.44),(.30,-.36),(0,-.34)],red,sub=1,seg=72); torus((0,0,-.62),.775,.028,g); torus((0,0,-.82),.785,.028,g)
a=sphere((0,0,.02),.50,w,scale=(1,1,.92)); furry(a,'#eaf1ff','#ffffff',22000,.03,seed=2); b=sphere((0,-.02,.66),.38,w); furry(b,'#eaf1ff','#ffffff',15000,.026,seed=4,mask=lambda P:~((P[:,1]<-.28)&(np.abs(np.abs(P[:,0])-.14)<.07)&(np.abs(P[:,2]-.73)<.09)))
eyes(.14,-.365,.73,.052); cheeks(.235,-.33,.59,.058); lathe('h',[(.058,0),(.045,.10),(.018,.26),(0,.28)],mat('hv','#f07a12',rough=.6),loc=(0,-.37,.63),rot=(R(96),0,0)); k=mat('dg','#1a1420',rough=.4)
for z in (.12,-.08): sphere((0,-.49+.02*(z<0),z),.045,k,scale=(1,.6,1))
grp(lambda:scarf(.38,.31,'#1f8058','#ffffff',h=.085)); grp(lambda:santa(.0,.33),loc=(0,.02,.98))
for s in (-1,1): tube([(s*.44,-.05,.12),(s*.66,-.10,.30),(s*.80,-.12,.44)],[.030,.024,.018],wd); tube([(s*.70,-.11,.34),(s*.84,-.14,.34)],[.018,.012],wd)
render('tr_muhur')
