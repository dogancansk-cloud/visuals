"""Karakterler ve simgeler (elle piksel). 2 görsel pikseli = 1 dünya pikseli."""
from iso import *
from PIL import Image
def H(c): return tuple(int(c[i:i+2],16) for i in (1,3,5))+(255,)
SKIN=['#b9835c','#e2ad80','#f3cba3']; OUT=(34,22,18,255)
def rp(n,i): return tuple(int(v) for v in RAMP[n][i])+(255,)
class C:
    def __init__(s,w,h): s.im=Image.new('RGBA',(w,h)); s.p=s.im.load(); s.w=w; s.h=h
    def r(s,x,y,w,h,c):
        if isinstance(c,str): c=H(c)
        for j in range(y,y+h):
            for i in range(x,x+w):
                if 0<=i<s.w and 0<=j<s.h: s.p[i,j]=c
    def outline(s,c=OUT):
        src=s.im.copy().load()
        for y in range(s.h):
            for x in range(s.w):
                if src[x,y][3]==0 and any(0<=x+a<s.w and 0<=y+b<s.h and src[x+a,y+b][3]>0 for a,b in ((1,0),(-1,0),(0,1),(0,-1))): s.p[x,y]=c
HAIR={'k':['#1b1310','#33241c'],'b':['#3d2415','#6a4428'],'y':['#9a6a2c','#d0a050'],'r':['#6e2a14','#a84c24'],'g':['#8a8680','#c9c5bc']}
def person(cloth,hair='b',hat=None,hatc='wood',legs='timber',dress=False,tool=None,frame=0,back=False,cape=None,beard=False,shield=False,quiver=False,big=0,mask=False):
    c=C(42,38); X=10; Y=9
    f=frame; bob=-1 if f in (1,2) else 0
    y=Y+bob
    L0,L1,L2,L3=[rp(cloth,k) for k in (1,2,3,4)]
    # bacaklar
    lg=[rp(legs,1),rp(legs,3)]; boot=H('#2a1a12')
    def leg(x,dy,col): c.r(x,Y+16,3,6-dy,col); c.r(x,Y+21-dy,3,1,boot)
    if f==1: leg(X+1,0,lg[1]); leg(X+5,2,lg[0])
    elif f==2: leg(X+1,2,lg[1]); leg(X+5,0,lg[0])
    else: leg(X+1,0,lg[1]); leg(X+5,0,lg[0])
    if cape and not back: c.r(X-1,y+8,11,10,rp(cape,1))
    # gövde
    bw=9+big; bx=X-(big//2); hh=12 if dress else 9
    c.r(bx,y+8,bw,hh,L2); c.r(bx,y+8,2,hh,L3); c.r(bx+bw-3,y+8,3,hh,L1); c.r(bx+1,y+8,bw-3,1,L3)
    if dress: c.r(bx-1,y+16,bw+2,3,L2); c.r(bx-1,y+16,2,3,L3); c.r(bx+bw-2,y+16,3,3,L1)
    c.r(bx,y+14,bw,1,H('#3a2416')); 
    if not back: c.r(bx+bw//2,y+14,1,1,H('#e0ae3e'))
    # kollar
    def arm(x,dy,h,col,hand=True): 
        c.r(x,y+8+dy,2,h,col)
        if hand: c.r(x,y+8+dy+h,2,1,H(SKIN[1]))
    rx=bx+bw; lx=bx-2
    if f==3:   # alet yukarıda
        arm(lx,0,5,L3); c.r(rx,y+4,2,5,L1); c.r(rx,y+3,2,1,H(SKIN[1]))
    elif f==4: # alet önde
        arm(lx,0,5,L3); c.r(rx,y+9,4,2,L1); c.r(rx+4,y+9,1,2,H(SKIN[1]))
    else:
        d={0:(0,0),1:(1,-1),2:(-1,1)}[f]; arm(lx,d[0],5,L3); arm(rx,d[1],5,L1)
    # baş
    hx=X+1; hy=y
    hr=[H(q) for q in HAIR[hair]]
    if back:
        c.r(hx,hy+1,7,7,hr[1]); c.r(hx+5,hy+1,2,7,hr[0]); c.r(hx+2,hy+7,3,1,H(SKIN[0]))
        if dress: c.r(hx+1,hy+7,5,3,hr[1])
    else:
        c.r(hx,hy+1,7,7,H(SKIN[1])); c.r(hx+1,hy+2,2,5,H(SKIN[2])); c.r(hx+6,hy+2,1,6,H(SKIN[0]))
        c.r(hx,hy+1,7,2,hr[1]); c.r(hx,hy+2,1,4,hr[0]); c.r(hx+5,hy+1,2,1,hr[0])
        c.r(hx+3,hy+4,1,2,OUT); c.r(hx+5,hy+4,1,2,OUT)
        if beard: c.r(hx+2,hy+6,5,3,hr[1]); c.r(hx+3,hy+9,3,2,hr[1]); 
        if mask: c.r(hx,hy+6,7,2,rp('cloth_r',1)); c.r(hx+5,hy+6,2,2,rp('cloth_r',0))
        if dress and hat is None: c.r(hx-1,hy+3,1,5,hr[0])
    h1,h2,h3=rp(hatc,1),rp(hatc,3),rp(hatc,4)
    if hat=='straw': c.r(hx-2,hy+1,11,2,h2); c.r(hx-2,hy+2,11,1,h1); c.r(hx+1,hy-1,5,2,h3); c.r(hx+5,hy-1,1,2,h1)
    elif hat=='cap': c.r(hx,hy,7,2,h2); c.r(hx,hy+2,8,1,h1); c.r(hx+1,hy-1,4,1,h3)
    elif hat=='hood': c.r(hx-1,hy,9,3,h2); c.r(hx-1,hy+2,2,7,h2); c.r(hx+1,hy-1,5,1,h3); c.r(hx+6,hy,2,3,h1); c.r(hx-1,hy+8,9,1,h1); (c.r(hx,hy+1,8,8,h2),c.r(hx+5,hy+1,3,8,h1)) if back else None
    elif hat=='helm': c.r(hx,hy,7,3,h2); c.r(hx+1,hy-1,5,1,h3); c.r(hx+5,hy,2,3,h1); c.r(hx+4,hy+3,1,2,h2); (c.r(hx,hy+1,7,5,h2),c.r(hx+5,hy+1,2,5,h1)) if back else None
    elif hat=='scarf': c.r(hx-1,hy,9,3,h2); c.r(hx-1,hy+2,2,5,h2); c.r(hx+1,hy-1,5,1,h3); c.r(hx+6,hy,2,2,h1); (c.r(hx,hy+1,7,6,h2),c.r(hx+5,hy+1,2,6,h1)) if back else None
    elif hat=='horn': c.r(hx,hy,7,3,h2); c.r(hx+5,hy,2,3,h1); c.r(hx-2,hy-2,2,4,H('#e9e2ca')); c.r(hx+7,hy-2,2,4,H('#b5ab8e')); c.r(hx+1,hy-1,5,1,h3)
    elif hat=='feather': c.r(hx-1,hy+1,9,2,h2); c.r(hx+1,hy-1,5,2,h3); c.r(hx+6,hy-3,2,4,rp('cloth_w',4)); c.r(hx+6,hy+1,2,2,h1)
    if cape and back: c.r(X-1,y+8,11,11,rp(cape,2)); c.r(X+7,y+8,3,11,rp(cape,1)); c.r(X-1,y+8,2,11,rp(cape,3))
    if quiver: 
        c.r(X+(1 if back else -1),y+6,3,8,H('#5a3a22')) if back else None; c.r(X+(1 if back else 8),y+4,3,3,rp('cloth_w',4))
    if shield and not back: c.r(lx-2,y+9,6,7,rp('cloth_r',2)); c.r(lx-2,y+9,2,7,rp('cloth_r',3)); c.r(lx,y+11,2,3,rp('gold',3)); c.r(lx+3,y+9,1,7,rp('cloth_r',1))
    # aletler
    wd=H('#8a5f3a'); wd2=H('#5a3a22'); ir=H('#c9d0d6'); ir2=H('#8a939c')
    if tool and f==3:
        tx,ty=rx,y+3
        if tool=='axe': c.r(tx,ty-7,1,8,wd); c.r(tx+1,ty-7,3,4,ir); c.r(tx+1,ty-4,3,1,ir2)
        elif tool=='pick': c.r(tx,ty-7,1,8,wd); c.r(tx-3,ty-7,8,1,ir); c.r(tx-4,ty-6,2,1,ir2); c.r(tx+4,ty-6,2,1,ir2)
        elif tool=='hoe': c.r(tx,ty-8,1,9,wd); c.r(tx+1,ty-8,3,1,ir2); c.r(tx+3,ty-7,1,2,ir)
        elif tool=='sword': c.r(tx+1,ty-8,1,8,ir); c.r(tx,ty-8,1,7,H('#eef2f4')); c.r(tx-1,ty-1,4,1,H('#e0ae3e'))
        elif tool=='club': c.r(tx,ty-3,2,4,wd2); c.r(tx-1,ty-8,4,5,wd); c.r(tx+2,ty-8,1,5,wd2)
        elif tool=='bigaxe': c.r(tx,ty-9,2,11,wd2); c.r(tx+2,ty-9,4,6,ir); c.r(tx-3,ty-9,3,6,ir2); c.r(tx+5,ty-8,1,4,H('#eef2f4'))
        elif tool=='rod': [c.r(tx+i,ty-i,1,1,wd) for i in range(9)]; c.r(tx+9,ty-8,1,14,H('#e8e4d8'))
    elif tool and f==4:
        tx,ty=rx+4,y+9
        if tool=='axe': c.r(tx,ty,7,1,wd); c.r(tx+4,ty+1,3,3,ir); c.r(tx+4,ty+3,3,1,ir2)
        elif tool=='pick': c.r(tx,ty+1,6,1,wd); c.r(tx+6,ty-2,1,8,ir); c.r(tx+5,ty+5,1,2,ir2)
        elif tool=='hoe': c.r(tx,ty+1,3,1,wd); c.r(tx+2,ty+2,3,1,wd); c.r(tx+4,ty+3,3,1,wd); c.r(tx+6,ty+4,1,3,ir)
        elif tool=='sword': c.r(tx+1,ty,8,1,ir); c.r(tx+1,ty+1,7,1,ir2); c.r(tx,ty-1,1,4,H('#e0ae3e'))
        elif tool=='club': c.r(tx,ty,3,2,wd2); c.r(tx+3,ty-1,5,4,wd); c.r(tx+3,ty+2,5,1,wd2)
        elif tool=='bigaxe': c.r(tx,ty,8,2,wd2); c.r(tx+5,ty+2,5,4,ir); c.r(tx+5,ty-4,5,4,ir2)
        elif tool=='rod': [c.r(tx+i,ty-i//2,1,1,wd) for i in range(8)]; c.r(tx+7,ty-3,1,14,H('#e8e4d8'))
    elif tool in ('sword','club','bigaxe') and not back:
        d={0:0,1:-1,2:1}[f]
        if tool=='sword': c.r(rx,y+13+d,1,8,ir); c.r(rx-1,y+13+d,3,1,H('#e0ae3e'))
        elif tool=='club': c.r(rx,y+13+d,2,2,wd2); c.r(rx-0,y+15+d,3,5,wd)
        else: c.r(rx,y+4+d,1,15,wd2); c.r(rx+1,y+4+d,4,5,ir); c.r(rx+4,y+5+d,1,3,H('#eef2f4'))
    c.outline(); return c.im
LOOK={
 'v0':dict(cloth='cloth_y',hair='b'),'v1':dict(cloth='moss',hair='y',dress=True,hat='scarf',hatc='cloth_w'),'v2':dict(cloth='cloth_b',hair='k'),'v3':dict(cloth='red',hair='r',dress=True),
 'v4':dict(cloth='sandstone',hair='g',beard=True),'v5':dict(cloth='cloth_p',hair='b',dress=True),
 'wood':dict(cloth='cloth_r',hair='b',hat='cap',hatc='timber',beard=True,tool='axe'),'wheat':dict(cloth='moss',hair='y',hat='straw',hatc='wheat',tool='hoe'),
 'stone':dict(cloth='iron',hair='k',hat='hood',hatc='oldwood',tool='pick'),'fish':dict(cloth='cloth_b',hair='b',hat='cap',hatc='cloth_b',tool='rod'),
 'merchant':dict(cloth='cloth_p',hair='k',hat='feather',hatc='cloth_p',beard=True,big=2,legs='red'),
 'soldier':dict(cloth='cloth_b',hair='b',hat='helm',hatc='iron',tool='sword',shield=True,legs='iron'),
 'bandit':dict(cloth='darkroof',hair='k',hat='hood',hatc='dark',tool='club',mask=True),'axer':dict(cloth='mossy',hair='r',hat='horn',hatc='iron',tool='bigaxe',beard=True,big=2),
 'chief':dict(cloth='dark',hair='k',hat='horn',hatc='gold',tool='bigaxe',beard=True,big=4,cape='cloth_r'),
}
def all_people():
    out={}
    for n,k in LOOK.items():
        for b in (0,1):
            for f in range(5): out['p_%s_%s%d'%(n,'b' if b else 'f',f)]=(person(frame=f,back=bool(b),**k),(14.5,31))
    return out
PAL={'.':None,'k':'#22160f','w':'#fdf7e3','W':'#d9cfb0','y':'#f3cf66','Y':'#c08a28','o':'#f79a30','r':'#d1564a','R':'#8a2727','g':'#86c25c','G':'#3f843d','b':'#76a5da','B':'#3463a4','n':'#93683d','N':'#573820','s':'#abb1ba','S':'#6c7382','p':'#f3cba3','P':'#c08a60','d':'#3a2415','c':'#b2ecf4','C':'#4bacc8','m':'#a97cc6'}
ICON={
'i_bread':['..............','....nnnnnn....','..nnyynnyynn..','.nnyynnnnyynn.','.nnnnyyyynnnn.','.nnyynnnnyynn.','.NnnnnnnnnnnN.','..NNnnnnnnNN..','....NNNNNN....','..............'],
'i_fruit':['.......G......','......GG.n....','....rr.nrr....','...rrrrrrrr...','..rrwrrrrrRr..','..rwrrrrrrRR..','..rrrrrrrrRR..','...rrrrrrRR...','....rrRRRR....','.....RR.RR....'],
'i_plank':['..............','..yyyyyyyyyyy.','..yYYYYYYYYYN.','.yyyyyyyyyyy..','.yYYYYYYYYYN..','..yyyyyyyyyyy.','..yYYYYYYYYYN.','.yyyyyyyyyyy..','.yYYYYYYYYYN..','..............'],
'i_fish':['..............','..............','.....bbb......','...bbbbbbb..B.','..bkbbbbbbb.BB','.bbbbbbbbbbBBB','.wbbbbbbbbBBBB','..wwbbbbbB.BB.','...wwwbbB...B.','.....BB.......','..............'],
'i_wheat':['......yy......','.....yyyy.....','.....yYyY.....','...yy.YY.yy...','...yyy..yyy...','...YyY..YyY...','....YYyyYY....','...yy.yY.yy...','...yyy..yyy...','....YYyyYY....','......YY......','......YY......','.....YY.......'],
'i_gold':['....yyyy......','..yywwyyyy....','.yywyYYyyyY...','.ywyYyyYyyY...','.yyyYyyYyyY...','.yyyyYYyyYY...','..YyyyyyYYyyy.','...YYYYYyywyyY','.......yyyyyYY','.......YYYYYYN','.......yyyyyYY','........YYYYY.'],
'i_happy':['....yyyyy.....','..yywwyyyyy...','.yywyyyyyyyy..','.ywyykyykyyY..','.yyyykyykyyY..','yyyyyyyyyyyyY.','yyykyyyyyykyY.','.yykkyyyykkY..','.yyykkkkkkyY..','..yyyyyyyyY...','....YYYYY.....'],
'i_mid':['....yyyyy.....','..yywwyyyyy...','.yywyyyyyyyy..','.ywyykyykyyY..','.yyyykyykyyY..','yyyyyyyyyyyyY.','yyyyyyyyyyyyY.','.yyykkkkkkyY..','.yyyyyyyyyyY..','..yyyyyyyyY...','....YYYYY.....'],
'i_sad':['....rrrrr.....','..rrwrrrrrr...','.rrrrrrrrrrr..','.rrrrkrrkrrR..','.rrrrkrrkrrR..','rrrrrrrrrrrrR.','rrrrkkkkkkrrR.','.rrkkrrrrkkR..','.rrkrrrrrrkR..','..rrrrrrrrR...','....RRRRR.....'],
'i_sun':['......y.......','..y...y...y...','...y.....y....','.....yyy......','....ywwyy.....','yy.yywyyyo.yy.','....yyyyyo....','....yyyyo.....','.....ooo......','...y.....y....','..y...y...y...','......y.......'],
'i_moon':['.....wwww.....','...wwwW.......','..wwwW........','..wwW.........','.wwwW.........','.wwwW.........','.wwwwW........','..wwwwW...W...','..WwwwwwwwW...','...WWwwwwW....','.....WWWW.....'],
'i_book':['..RRRR.RRRR...','.RrrrrRrrrrR..','.RwwwwRwwwwR..','.RwkkwRwkkwR..','.RwwwwRwwwwR..','.RwkkwRwkwwR..','.RwwwwRwwwwR..','.RwkkkRwkkwR..','.RwwwwRwwwwR..','.RRwwwRwwwRR..','..rRRRRRRRr...'],
'i_menu':['..............','..wwwwwwwwww..','..WWWWWWWWWW..','..............','..............','..wwwwwwwwww..','..WWWWWWWWWW..','..............','..............','..wwwwwwwwww..','..WWWWWWWWWW..','..............'],
'i_pause':['..............','...www..www...','...wwW..wwW...','...wwW..wwW...','...wwW..wwW...','...wwW..wwW...','...wwW..wwW...','...wwW..wwW...','...wwW..wwW...','...WWW..WWW...','..............'],
'i_play':['..............','....ww........','....wwww......','....wwwwww....','....wwwwwwww..','....wwwwwwwW..','....wwwwwW....','....wwwW......','....wW........','..............'],
'i_ff':['..............','..w.....w.....','..www...www...','..wwwww.wwwww.','..wwwwwwwwwwww','..wwwwwWwwwwwW','..wwwW..wwwW..','..wW....wW....','..............'],
'i_fff':['..............','.w...w...w....','.www.www.www..','.wwwwwwwwwwww.','.wwwwwwwwwwwww','.wwwWwwwWwwwW.','.wW..wW..wW...','..............'],
'i_flag':['...nw.........','...nrrr.......','...nrrrrrr....','...nrrrrrrrr..','...nrrrrrrrR..','...nRrrrrRRR..','...nRRRRRR....','...n..........','...n..........','...n..........','...N..........','..NNN.........'],
'i_goal':['.....yyy......','.....yyy......','....yywyy.....','.yyyyywyyyyyy.','..yyywwyyyyY..','...yyyyyyyY...','....yyyyyY....','....yyyyyY....','...yyyYYyyY...','...yyY..YyY...','..yY......YY..'],
'i_water':['......c.......','......cc......','.....ccc......','.....cccC.....','....ccccC.....','...cwcccCC....','...cwccccC....','..ccwccccCC...','..cccccccCC...','..CcccccCCC...','...CCCCCCC....','.....CCC......'],
'i_food':['..............','.....nnnn.....','...nnyynnnn...','..nyynnyynnn..','.nyynnyynnyyn.','.nnnnnnnnnnnn.','.nnnnnnnnnnNN.','.NnnnnnnnNNNN.','..NNNNNNNNNN..','..............'],
'i_trade':['..rrwwrrwwrr..','.rrrwwrrwwrrr.','.rrrwwrrwwrrr.','.RRRWWRRWWRRR.','..n........n..','..n.yy.gg..n..','..nyyyyggg.n..','.nnnnnnnnnnnn.','.nNnnNnnNnnNn.','.nNnnNnnNnnNn.','.NNNNNNNNNNNN.'],
'i_shield':['.sssssssssss..','.sbbbbsBBBBs..','.sbbbbsBBBBs..','.sbbbbsBBBBs..','.sssssssssss..','.sBBBBsbbbbs..','.sBBBBsbbbbs..','..sBBBsbbbs...','...sBBsbbs....','....sBsbs.....','.....sss......'],
'i_sword':['............w.','...........ws.','..........wsS.','.........wsS..','........wsS...','.......wsS....','..y...wsS.....','..yy.wsS......','...yysS.......','....yy........','...nnyy.......','..nn..yy......','.yn...........'],
'i_lock':['....ssss......','...ss..ss.....','...s....s.....','...s....s.....','..yyyyyyyy....','..yyyyyyyY....','..yyykkyyY....','..yyykkyyY....','..yyyykyyY....','..yyyyyyyY....','..YYYYYYYY....'],
'i_bandit':['....kkkkk.....','...kddddkk....','..kddddddkk...','..kdkkkkkdk...','..kkppppppk...','..kkpkppkpk...','..kkpkppkpk...','..kkrrrrrrk...','..kkRrrrrRk...','...kkkkkkk....'],
'qmark':['..yyyy..','.yyyyyy.','.yy..yy.','.....yy.','....yy..','...yy...','...yy...','........','...yy...','...yy...'],
'emark':['.rr.','.rr.','.rr.','.rr.','.rr.','....','.rr.','.rr.'],
'zmark':['wwwww.','...ww.','..ww..','.ww...','.wwwww'],
'sick':['.gg..g','gggg..','gggg.g','.gg...'],
'arrow':['w......','ww.....','.nnnnss','ww.....','w......'],
}
def icons():
    out={}
    for n,rows in ICON.items():
        w=max(len(r) for r in rows); c=C(w+2,len(rows)+2)
        for y,r in enumerate(rows):
            for x,ch in enumerate(r):
                if PAL.get(ch): c.r(x+1,y+1,1,1,PAL[ch])
        if n!='zmark': c.outline()
        out[n]=(c.im,(0,0))
    # köylü başı
    im=person('bark','b').crop((9,7,21,21)); out['i_people']=(im,(0,0))
    return out
if __name__=='__main__':
    import sys
    P=all_people(); K=5; rows=[]
    W=10*42*K; out=Image.new('RGB',(W,len(LOOK)*38*K),(98,150,70))
    for r,n in enumerate(LOOK):
        for b in range(2):
            for f in range(5):
                im=P['p_%s_%s%d'%(n,'fb'[b],f)][0]; q=im.resize((42*K,38*K),0); out.paste(q,((b*5+f)*42*K,r*38*K),q)
    out.save(sys.argv[1]); I=icons(); out=Image.new('RGB',(1200,300),(63,43,28)); x=y=4
    for n,(im,o) in I.items():
        if x+im.width*5>1200: x=4; y+=84
        q=im.resize((im.width*5,im.height*5),0); out.paste(q,(x,y),q); x+=q.width+6
    out.save(sys.argv[2])
