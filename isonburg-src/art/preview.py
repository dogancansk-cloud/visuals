import sys; sys.path.insert(0,'/home/claude/visuals/isonburg-src/art')
from models import *
import time
names=sys.argv[2:] or list(S)
t=time.time(); ims=[]
for n in names:
    P,b,k=S[n]; im,sh,lit,o=render(P,*b,**k)
    c=Image.new('RGBA',im.size,(106,164,76,255))
    if sh: c.alpha_composite(sh)
    c.alpha_composite(im)
    if lit and '--lit' in sys.argv[1]: 
        c2=Image.new('RGBA',im.size,(40,60,60,255)); c2.alpha_composite(lit); ims.append((n+'*',c2))
    ims.append((n,c))
K=3; W=1500; x=y=rowh=0; out=Image.new('RGB',(W,4000),(60,70,60))
for n,c in ims:
    c=c.resize((c.width*K,c.height*K),0).convert('RGB')
    if x+c.width>W: x=0; y+=rowh+6; rowh=0
    out.paste(c,(x,y)); x+=c.width+6; rowh=max(rowh,c.height)
out.crop((0,0,W,min(4000,y+rowh))).save(sys.argv[1].split(',')[0]); print(len(ims),round(time.time()-t,1),'s',y+rowh)
